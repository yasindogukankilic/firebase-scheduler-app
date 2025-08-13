/* eslint-disable consistent-return */

/* --------------------------------------------------------------------------
 * Firebase Functions v2 + Admin
 * ------------------------------------------------------------------------ */
const { setGlobalOptions } = require('firebase-functions/v2');
const { onRequest } = require('firebase-functions/v2/https');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');

/* --------------------------------------------------------------------------
 * Other deps
 * ------------------------------------------------------------------------ */
const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { SESv2Client, SendEmailCommand } = require('@aws-sdk/client-sesv2');

/* CORS helpers – kendi modülünüz */
const { setCorsHeaders, handleCorsPreflight } = require('./cors');

/* --------------------------------------------------------------------------
 * Global options & Admin init
 * ------------------------------------------------------------------------ */
setGlobalOptions({
  region: 'europe-west1',
  timeoutSeconds: 120,
  memory: '512MiB',
  secrets: [
    'OPENAI_API_KEY',
    'OPENAI_MODEL',
    'SES_SENDER_EMAIL',
    'SES_REPLYTO_EMAIL',
    'AWS_ACCESS_KEY_ID',       // ✅ eklendi
    'AWS_SECRET_ACCESS_KEY',   // ✅ eklendi
    'AWS_REGION',              // ✅ eklendi
  ],
});

if (admin.apps.length === 0) {
  admin.initializeApp();
}
const db = admin.firestore();

/* --------------------------------------------------------------------------
 * Templates meta & loader
 * ------------------------------------------------------------------------ */
const templatesMeta = require('./emailTemplates/templates.json');

function getTemplateFilename(templateId) {
  const meta = templatesMeta.find((t) => t.id === templateId);
  if (!meta) throw new Error(`templates.json içinde '${templateId}' yok`);
  return meta.file;
}

function loadTemplateHtml(templateId) {
  const filename = getTemplateFilename(templateId);
  const filePath = path.join(__dirname, 'emailTemplates/blocks', filename);
  if (!fs.existsSync(filePath)) throw new Error(`Şablon dosyası yok: ${filePath}`);
  return fs.readFileSync(filePath, 'utf8');
}

function extractAiPlaceholders(html) {
  const regex = /{{(AI_[A-Z0-9_]+)}}/g;
  const set = new Set();
  let m;
  while ((m = regex.exec(html))) set.add(m[1]);
  return Array.from(set);
}

/* Hizmete özel alanları belirleme */
function categorizePlaceholders(keys) {
  const serviceKeys = [];
  const sharedKeys = [];
  keys.forEach((k) => {
    if (/^AI_SERVICE_RELATED_/.test(k)) serviceKeys.push(k);
    else sharedKeys.push(k);
  });
  return { serviceKeys, sharedKeys };
}

/* --------------------------------------------------------------------------
 * OpenAI helpers
 * ------------------------------------------------------------------------ */
function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY yok.');
  return new OpenAI({ apiKey });
}
function getModel() {
  return process.env.OPENAI_MODEL || 'gpt-4.1-mini';
}

function cleanJsonString(s) {
  let txt = (s || '').trim();
  if (txt.startsWith('```')) {
    const parts = txt.split('```').filter(Boolean);
    txt = parts[1] ? parts[1].trim() : parts[0].trim();
  }
  if (!txt.startsWith('{')) {
    const first = txt.indexOf('{');
    const last = txt.lastIndexOf('}');
    if (first !== -1 && last !== -1) {
      txt = txt.slice(first, last + 1);
    }
  }
  return txt;
}

async function callOpenAIJSON(prompt) {
  const client = getOpenAI();
  const completion = await client.chat.completions.create({
    model: getModel(),
    temperature: 0.7,
    messages: [
      { role: 'system', content: 'Sen profesyonel bir e-posta metni yazarı AI’sın.' },
      { role: 'user', content: prompt },
    ],
  });
  const raw = cleanJsonString(completion.choices?.[0]?.message?.content || '');
  try {
    return JSON.parse(raw);
  } catch (e) {
    throw new Error('OpenAI JSON parse hatası: ' + e.message);
  }
}

/* --------------------------------------------------------------------------
 * SES helpers
 * ------------------------------------------------------------------------ */

function getSesClient() {
  return new SESv2Client({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });
}

const ses = getSesClient();

async function testSesConnection() {
  try {
    const response = await ses.send(new GetAccountCommand({}));
    console.log('✅ SES account connected:', response);
  } catch (err) {
    console.error('❌ SES connection failed:', err.message);
  }
}

testSesConnection();

async function sendWithSES({ to, subject, html, fromEmail, replyTo }) {
  const input = {
    FromEmailAddress: fromEmail,
    Destination: { ToAddresses: [to] },
    Content: {
      Simple: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: { Html: { Data: html, Charset: 'UTF-8' } },
      },
    },
    ReplyToAddresses: replyTo ? [replyTo] : undefined,
  };
  const cmd = new SendEmailCommand(input);
  return await ses.send(cmd);
}

/* --------------------------------------------------------------------------
 * Placeholder rendering
 * ------------------------------------------------------------------------ */
function renderHtmlWithPlaceholders(templateHtml, map) {
  let out = templateHtml;

  for (const [k, v] of Object.entries(map || {})) {
    const val = v == null ? '' : String(v);
    out = out.split(k).join(val);
  }
  out = out.replace(/{{\s*AI_[^}]+}}/g, '');
  out = out.replace(/{{\s*[^}]+}}/g, '');
  return out;
}

/* --------------------------------------------------------------------------
 * Utilities
 * ------------------------------------------------------------------------ */
function formatPriceTRY(val) {
  const num = Number(val);
  if (!isFinite(num)) return 'Ücretsiz';
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(num);
}

function toDate(maybe) {
  if (!maybe) return null;
  if (maybe instanceof Date) return maybe;
  if (typeof maybe === 'string') return new Date(maybe);
  if (typeof maybe === 'number') return new Date(maybe);
  if (maybe._seconds != null)
    return new Date(maybe._seconds * 1000 + Math.floor((maybe._nanoseconds || 0) / 1e6));
  return null;
}

function normalizeSendTime(dateInput) {
  const d = new Date(dateInput);
  const hour = d.getHours();
  if (hour >= 21 || hour < 8) {
    if (hour >= 21) d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
  }
  return d;
}

function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

/* --------------------------------------------------------------------------
 * Campaign briefs
 * ------------------------------------------------------------------------ */
function getCampaignBrief(campaignType) {
  switch (campaignType) {
    case 'tesekkurler':
      return {
        title: 'Teşekkürler',
        goals: [
          'Randevu sonrası nazik bir teşekkür ile ilişkiyi güçlendirmek.',
          'Google değerlendirmesi talep etmek (bağlantıya çağrı).',
          'Diğer uygun hizmetleri yumuşak tonda tanıtmak.',
        ],
        style: 'Sıcak, içten, kısa ve net aksiyon çağrılı.',
      };
    case 'sicak':
      return {
        title: 'Sıcak',
        goals: [
          'Alınan hizmeti hatırlatmak ve değerini pekiştirmek.',
          '1. gün / 1. hafta / 1. ay adımlarında genel tonda kullanılabilir metinler.',
          'Google değerlendirme çağrısı ve diğer hizmetlere yönlendirme.',
        ],
        style: 'Dostane, hatırlatıcı ve güven veren; kısa paragraflar.',
      };
    case 'barisma':
      return {
        title: 'Barışma',
        goals: [
          'Randevuya katılamayan müşteriyi suçlamadan, dostça dille tekrar davet etmek.',
          'Esnek saatler ve alternatif hizmet önerileri.',
          'Google değerlendirmesi yerine yeniden buluşma vurgusu.',
        ],
        style: 'Empatik, anlayışlı, yargılayıcı olmayan.',
      };
    case 'kampanya':
      return {
        title: 'Kampanya',
        goals: [
          'Belirli hizmet(ler)i öne çıkarıp cazip bir teklif ile dönüşüm almak.',
          'Diğer hizmetler bölümü daha kısa ve yoğun olsun.',
          'Net ve kuvvetli CTA kullan.',
        ],
        style: 'Net, sonuç odaklı, ama markaya uygun ölçülü.',
      };
    case 'iptal':
      return {
        title: 'İptal',
        goals: [
          'İptal nedeniyle üzüntümüzü iletmek ama kapıyı açık tutmak.',
          'Uygun zamanda yeniden randevuya nazik davet.',
          'Diğer hizmetlere davet.',
        ],
        style: 'Nazik, anlayışlı, baskı yapmayan.',
      };
    default:
      return {
        title: 'Genel',
        goals: ['Hizmete özel ilk bölüm + ortak bölümler üretmek.'],
        style: 'Markaya uygun, net ve samimi.',
      };
  }
}

function buildSharedPrompt({ org, allServices, campaignBrief, sharedKeys }) {
  const serviceList = allServices
    .map((s) => `- ${s.name} (${formatPriceTRY(s.price)} / ${s.duration || '-'} dk)`)
    .join('\n');

  return `
Sen profesyonel bir e-posta metni üreten AI'sın. ${campaignBrief.title} kampanyası için
**ortak** metin alanlarını yazacaksın. Bu ortak alanlar, tüm hizmet şablonlarında aynı kullanılacak.

Kuruluş bilgileri:
- İsim: ${org.name}
- Açıklama: ${org.description || '—'}
- Website: ${org.website || '—'}

Kuruluşun sunduğu hizmetler:
${serviceList || '—'}

Kampanyanın hedefleri:
${campaignBrief.goals.map((g) => `- ${g}`).join('\n')}

Üslup / ton: ${campaignBrief.style}

Sadece aşağıdaki AI anahtarlarını doldur (buton CTA’ları kısa olsun):
${sharedKeys.map((k) => `- ${k}`).join('\n')}

JSON dışında hiçbir şey döndürme.
Cevap:
{
${sharedKeys.map((k) => `  "${k}": ""`).join(',\n')}
}
`.trim();
}

function buildServicePrompt({ org, service, campaignBrief, serviceKeys, intent }) {
  return `
Sen profesyonel bir e-posta metni üreten AI'sın. ${campaignBrief.title} kampanyası için
**hizmete özel ilk bölüm**ü yazacaksın. Aşağıdaki AI anahtarları yalnızca bu hizmet için doldurulacak.

Kuruluş:
- İsim: ${org.name}
- Açıklama: ${org.description || '—'}

Hizmet:
- Ad: ${service.name}
- Açıklama: ${service.description || '—'}
- Fiyat: ${formatPriceTRY(service.price)}
- Süre: ${service.duration || '—'} dk

Kullanıcı niyeti (opsiyonel): ${intent || '—'}

Kampanya hedefleri:
${campaignBrief.goals.map((g) => `- ${g}`).join('\n')}

Üslup / ton: ${campaignBrief.style}

Doldurulacak hizmete özel AI anahtarları:
${serviceKeys.map((k) => `- ${k}`).join('\n')}

JSON dışında hiçbir şey döndürme.
Cevap:
{
${serviceKeys.map((k) => `  "${k}": ""`).join(',\n')}
}
`.trim();
}

/* --------------------------------------------------------------------------
 * Org / service fetch & placeholder helpers
 * ------------------------------------------------------------------------ */
async function fetchOrganizationAndServices(orgId) {
  const orgRef = db.doc(`organizations/${orgId}`);
  const orgSnap = await orgRef.get();
  const org = orgSnap.data() || {};

  const srvCol = await db.collection(`organizations/${orgId}/services`).get();
  let services = srvCol.docs.map((d) => ({ id: d.id, ...d.data() }));

  if (!services.length && Array.isArray(org.services)) {
    services = org.services.map((s) => ({ ...s, id: s.id || s.serviceId || s.name }));
  }

  return { org, services };
}

async function fetchService(orgId, serviceId) {
  const docSnap = await db.doc(`organizations/${orgId}/services/${serviceId}`).get();
  if (docSnap.exists) return { id: serviceId, ...docSnap.data() };

  const orgSnap = await db.doc(`organizations/${orgId}`).get();
  const org = orgSnap.data() || {};
  if (Array.isArray(org.services)) {
    const found = org.services.find((s) => String(s.id) === String(serviceId));
    if (found) return { id: serviceId, ...found };
  }
  return null;
}

function extractServiceImages(service) {
  const images = (service?.gallery?.images || []).filter(Boolean);
  return {
    '{{SERVICE_IMAGE_1}}': images[0] || '',
    '{{SERVICE_IMAGE_2}}': images[1] || '',
    '{{SERVICE_IMAGE_3}}': images[2] || '',
  };
}

function buildBasePlaceholders(org, service) {
  const priceNum = Number(service?.price ?? '');
  const priceStr = Number.isFinite(priceNum)
    ? new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(priceNum)
    : (service?.price || '');

  return {
    '{{ORG_LOGO}}': org.profilePhoto || '',
    '{{ORG_NAME}}': org.name || '',
    '{{ORG_ADDRESS}}': org.address || org.orgAddress || '',
    '{{ORG_WEBSITE}}': org.website || '',
    '{{ORG_FB}}': org.socials?.facebook || '',
    '{{ORG_IG}}': org.socials?.instagram || '',
    '{{ORG_YT}}': org.socials?.youtube || '',
    '{{GOOGLE_REVIEW_LINK}}': org.googleReview || org.googleBusinessLink || '',

    '{{SERVICE_NAME}}': service?.name || '',
    '{{SERVICE_PRICE}}': priceStr,
    '{{SERVICE_DURATION}}': service?.duration || '',
    '{{SERVICE_DESCRIPTION}}': service?.description || '',

    ...extractServiceImages(service),
  };
}

function buildSubject(campaignType, orgName, serviceName) {
  switch (campaignType) {
    case 'tesekkurler':
      return `Teşekkürler – ${orgName}`;
    case 'sicak':
      return `${serviceName || 'Hizmet'} için küçük bir hatırlatma`;
    case 'barisma':
      return `Sizi özledik – yeni bir randevu ayarlayalım mı?`;
    case 'iptal':
      return `Üzüldük! Randevunuz iptal edildi`;
    case 'kampanya':
      return `${orgName} – ${serviceName || 'Hizmet'} için özel teklif`;
    default:
      return `${orgName}`;
  }
}

/* --------------------------------------------------------------------------
 * AI cache
 * ------------------------------------------------------------------------ */
async function generateAiMapShared(org, services, campaignType, templateId, keys) {
  if (!keys.length) return {};
  const prompt = buildSharedPrompt({
    org,
    allServices: services.slice(0, 20),
    campaignBrief: getCampaignBrief(campaignType),
    sharedKeys: keys,
  });
  const obj = await callOpenAIJSON(prompt);
  const wrapped = {};
  for (const k of keys) wrapped[`{{${k}}}`] = obj[k] || '';
  return wrapped;
}

async function generateAiMapService(org, service, campaignType, templateId, keys, intent) {
  if (!keys.length) return {};
  const prompt = buildServicePrompt({
    org,
    service,
    campaignBrief: getCampaignBrief(campaignType),
    serviceKeys: keys,
    intent,
  });
  const obj = await callOpenAIJSON(prompt);
  const wrapped = {};
  for (const k of keys) wrapped[`{{${k}}}`] = obj[k] || '';
  return wrapped;
}

async function ensureSharedAi(orgId, campaignType, templateId, org, services, keys) {
  if (!keys.length) return {};
  const docId = `${campaignType}__${templateId}`;
  const ref = db.doc(`organizations/${orgId}/mailShared/${docId}`);
  const snap = await ref.get();
  if (snap.exists) {
    const data = snap.data();
    if (data?.placeholders) return data.placeholders;
  }
  const placeholders = await generateAiMapShared(org, services, campaignType, templateId, keys);
  await ref.set(
    {
      campaignType,
      templateId,
      placeholders,
      generatedAt: admin.firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
  return placeholders;
}

async function ensureServiceAi(orgId, campaignType, templateId, org, service, keys, intent) {
  if (!keys.length) return {};
  const ref = db.doc(`organizations/${orgId}/mailTemplates/${campaignType}_${templateId}/services/${service.id}`);
  const snap = await ref.get();
  if (snap.exists) {
    const data = snap.data();
    if (data?.placeholders) return data.placeholders;
  }
  const placeholders = await generateAiMapService(org, service, campaignType, templateId, keys, intent);
  await ref.set(
    {
      campaignType,
      templateId,
      serviceId: service.id,
      placeholders,
      generatedAt: admin.firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
  return placeholders;
}

/* --------------------------------------------------------------------------
 * Default template per campaign (otomatik)
 * ------------------------------------------------------------------------ */
const DEFAULT_TPL_BY_CAMPAIGN = {
  tesekkurler: 'tpl_purple',
  sicak: 'tpl_purple',
  barisma: 'tpl_purple',
  kampanya: 'tpl_purple',
  iptal: 'tpl_purple',
};

/* --------------------------------------------------------------------------
 * Steps per appointment status
 * ------------------------------------------------------------------------ */
function stepsForCompleted(endDate) {
  const base = toDate(endDate) || new Date();
  const arr = [];
  arr.push({ campaignType: 'tesekkurler', step: 't1', when: new Date(base.getTime() + 60 * 60 * 1000) });

  const d1 = new Date(base);
  d1.setDate(d1.getDate() + 1);
  d1.setHours(10, 0, 0, 0);
  const w1 = new Date(base);
  w1.setDate(w1.getDate() + 7);
  w1.setHours(10, 0, 0, 0);
  const m1 = new Date(base);
  m1.setMonth(m1.getMonth() + 1);
  m1.setHours(10, 0, 0, 0);

  arr.push({ campaignType: 'sicak', step: 'd1', when: d1 });
  arr.push({ campaignType: 'sicak', step: 'w1', when: w1 });
  arr.push({ campaignType: 'sicak', step: 'm1', when: m1 });

  return arr;
}

function stepsForNotShowed(startDate) {
  const base = toDate(startDate) || new Date();
  const arr = [];
  arr.push({ campaignType: 'barisma', step: 'h1', when: new Date(base.getTime() + 60 * 60 * 1000) });
  const d3 = new Date(base);
  d3.setDate(d3.getDate() + 3);
  d3.setHours(10, 0, 0, 0);
  arr.push({ campaignType: 'barisma', step: 'd3', when: d3 });
  return arr;
}

function stepsForCancelled(now) {
  const arr = [];
  const w = new Date(now.getTime() + 60 * 60 * 1000);
  arr.push({ campaignType: 'iptal', step: 'c1', when: w });
  return arr;
}

/* --------------------------------------------------------------------------
 * Suppression & logs
 * ------------------------------------------------------------------------ */
async function isSuppressed(orgId, email) {
  if (!email) return true;
  const snap = await db.doc(`organizations/${orgId}/mailSuppressions/${email.toLowerCase()}`).get();
  return snap.exists;
}

async function addSuppression(orgId, email, reason) {
  if (!email) return;
  await db.doc(`organizations/${orgId}/mailSuppressions/${email.toLowerCase()}`).set(
    {
      reason: reason || 'unknown',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  );
}

async function writeMailLog(orgId, log) {
  const ref = db.collection(`organizations/${orgId}/mailLogs`).doc();
  await ref.set({
    ...log,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
}

async function logQueued(orgId, qDocId, data) {
  await writeMailLog(orgId, {
    event: 'queued',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
    appointmentId: data.appointmentId || null,
    serviceId: data.serviceId || null,
    subject: data.subject || '',
  });
}

async function logProcessing(orgId, qDocId, data) {
  await writeMailLog(orgId, {
    event: 'processing',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
  });
}

async function logSent(orgId, qDocId, data, meta = {}) {
  await writeMailLog(orgId, {
    event: 'sent',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
    subject: data.subject || '',
    ...meta,
  });
}

async function logFailed(orgId, qDocId, data, error) {
  await writeMailLog(orgId, {
    event: 'failed',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
    error: String(error || ''),
  });
}

async function logRetry(orgId, qDocId, data, nextDate) {
  await writeMailLog(orgId, {
    event: 'retry_scheduled',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
    nextSend: nextDate?.toISOString?.() || null,
  });
}

async function logSuppressed(orgId, qDocId, data) {
  await writeMailLog(orgId, {
    event: 'suppressed',
    queueId: qDocId,
    toEmail: data.to?.email || '',
    campaignType: data.campaignType,
    templateId: data.templateId,
  });
}

/* --------------------------------------------------------------------------
 * Queue helpers
 * ------------------------------------------------------------------------ */
function nextBackoffMs(retryCount) {
  if (retryCount <= 0) return 0;
  if (retryCount === 1) return 5 * 60 * 1000;
  if (retryCount === 2) return 15 * 60 * 1000;
  if (retryCount === 3) return 60 * 60 * 1000;
  return 6 * 60 * 60 * 1000;
}

async function queueExists(orgId, appointmentId, campaignType, step) {
  const snap = await db
    .collection(`organizations/${orgId}/mailQueue`)
    .where('appointmentId', '==', appointmentId)
    .where('campaignType', '==', campaignType)
    .where('metadata.step', '==', step)
    .limit(1)
    .get();
  return !snap.empty;
}

async function enqueueMail(orgId, data) {
  const ref = db.collection(`organizations/${orgId}/mailQueue`).doc();
  const now = admin.firestore.FieldValue.serverTimestamp();
  await ref.set({
    ...data,
    createdAt: now,
    updatedAt: now,
  });
  await logQueued(orgId, ref.id, data);
}

/* --------------------------------------------------------------------------
 * SCHEDULE: Appointment sayaçları
 * ------------------------------------------------------------------------ */
exports.checkAppointmentStatuses = onSchedule(
  {
    schedule: 'every 15 minutes',
    timeZone: 'Europe/Istanbul',
  },
  async () => {
    console.log('🚀 Appointment status checker started...', new Date().toISOString());

    const orgsSnapshot = await db.collection('organizations').get();

    for (const orgDoc of orgsSnapshot.docs) {
      const orgId = orgDoc.id;
      const appointmentsRef = db.collection(`organizations/${orgId}/appointments`);
      const appointmentsSnapshot = await appointmentsRef.get();

      for (const docSnap of appointmentsSnapshot.docs) {
        const appointment = docSnap.data();
        const status = appointment.status || 'not_started';
        const updates = {};

        switch (status) {
          case 'completed':
            if ((appointment.thanksMail || 0) < 1) updates.thanksMail = (appointment.thanksMail || 0) + 1;
            if ((appointment.thanksSms || 0) < 1) updates.thanksSms = (appointment.thanksSms || 0) + 1;
            if ((appointment.hotMail || 0) < 3) updates.hotMail = (appointment.hotMail || 0) + 1;
            if ((appointment.hotSms || 0) < 1) updates.hotSms = (appointment.hotSms || 0) + 1;
            break;
          case 'not_showed':
            if ((appointment.icebreakerMail || 0) < 2) updates.icebreakerMail = (appointment.icebreakerMail || 0) + 1;
            if ((appointment.icebreakerSms || 0) < 1) updates.icebreakerSms = (appointment.icebreakerSms || 0) + 1;
            break;
          case 'cancelled':
            if ((appointment.cancelMail || 0) < 1) updates.cancelMail = (appointment.cancelMail || 0) + 1;
            if ((appointment.cancelSms || 0) < 1) updates.cancelSms = (appointment.cancelSms || 0) + 1;
            break;
          default:
            break;
        }

        if (Object.keys(updates).length > 0) {
          try {
            await docSnap.ref.update(updates);
            console.log(`✅ Updated appointment ${docSnap.id} in ${orgId}`, updates);
          } catch (err) {
            console.error(`❌ Error updating appointment ${docSnap.id} in ${orgId}:`, err);
          }
        }
      }
    }

    console.log('🏁 Appointment status checker finished.');
  }
);

/* --------------------------------------------------------------------------
 * HTTP: Tekli AI içerik (legacy)
 * ------------------------------------------------------------------------ */
exports.generateAiContent = onRequest(async (req, res) => {
  if (handleCorsPreflight(req, res)) return;
  setCorsHeaders(req, res);
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  try {
    const { templateId, organizationId, serviceId } = req.body || {};
    if (!templateId || !organizationId || !serviceId) {
      return res.status(400).json({ error: 'templateId, organizationId, serviceId zorunludur.' });
    }

    const html = loadTemplateHtml(templateId);
    const aiKeys = extractAiPlaceholders(html);
    const { serviceKeys, sharedKeys } = categorizePlaceholders(aiKeys);

    const [orgSnap, srvSnap] = await Promise.all([
      db.doc(`organizations/${organizationId}`).get(),
      db.doc(`organizations/${organizationId}/services/${serviceId}`).get(),
    ]);
    const org = orgSnap.data();
    const service = srvSnap.data();
    if (!org || !service) return res.status(404).json({ error: 'Organizasyon veya hizmet yok.' });

    let sharedPatch = {};
    if (sharedKeys.length) {
      sharedPatch = await generateAiMapShared(org, [service], 'tesekkurler', templateId, sharedKeys);
    }

    let servicePatch = {};
    if (serviceKeys.length) {
      servicePatch = await generateAiMapService(org, service, 'tesekkurler', templateId, serviceKeys, '');
    }

    const aiContent = { ...sharedPatch, ...servicePatch };
    return res.status(200).json({ aiContent });
  } catch (err) {
    console.error('❌ generateAiContent error:', err);
    return res.status(500).json({ error: `Sunucu hatası: ${err.message}` });
  }
});

/* --------------------------------------------------------------------------
 * HTTP: Toplu kampanya üretimi
 * ------------------------------------------------------------------------ */
exports.generateCampaignSet = onRequest(async (req, res) => {
  if (handleCorsPreflight(req, res)) return;
  setCorsHeaders(req, res);
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  try {
    const { action, campaignType, organizationId, templateId, services } = req.body || {};

    if (action !== 'generateCampaignSet') {
      return res.status(400).json({ error: "action 'generateCampaignSet' olmalı." });
    }
    if (!campaignType || !organizationId || !templateId) {
      return res.status(400).json({ error: 'campaignType, organizationId ve templateId zorunludur.' });
    }
    if (!Array.isArray(services) || services.length === 0) {
      return res.status(400).json({ error: 'services (id,intent) listesi zorunludur.' });
    }

    const html = loadTemplateHtml(templateId);
    const allKeys = extractAiPlaceholders(html);
    const { serviceKeys, sharedKeys } = categorizePlaceholders(allKeys);

    const orgSnap = await db.doc(`organizations/${organizationId}`).get();
    const org = orgSnap.data();
    if (!org) return res.status(404).json({ error: 'Organizasyon bulunamadı.' });

    const serviceSnaps = await Promise.all(
      services.map((s) => db.doc(`organizations/${organizationId}/services/${s.id}`).get())
    );
    const serviceDocs = serviceSnaps.map((snap, idx) => {
      const d = snap.data();
      if (!d) throw new Error(`Hizmet bulunamadı: ${services[idx].id}`);
      return { id: services[idx].id, intent: services[idx].intent || '', ...d };
    });

    let sharedPatch = {};
    if (sharedKeys.length) {
      sharedPatch = await generateAiMapShared(org, serviceDocs, campaignType, templateId, sharedKeys);
    }

    const items = [];
    if (serviceKeys.length) {
      for (const svc of serviceDocs) {
        const patch = await generateAiMapService(org, svc, campaignType, templateId, serviceKeys, svc.intent);
        items.push({ serviceId: svc.id, patch });
      }
    } else {
      for (const svc of serviceDocs) items.push({ serviceId: svc.id, patch: {} });
    }

    return res.status(200).json({ sharedPatch, items });
  } catch (err) {
    console.error('❌ generateCampaignSet error:', err);
    return res.status(500).json({ error: `Sunucu hatası: ${err.message}` });
  }
});

/* --------------------------------------------------------------------------
 * HTTP: Kuyruğa toplu e‑posta ekleme (manuel kampanya gönderimi)
 * ------------------------------------------------------------------------ */
exports.enqueueCampaignEmails = onRequest(
  { timeoutSeconds: 60, memory: '256MiB' }, // CORS'u buradan kaldır
  async (req, res) => {
    if (handleCorsPreflight(req, res)) return;

    setCorsHeaders(req, res); // Herkese açık hale getir

    if (req.method !== 'POST') {
      return res.status(405).send('Method Not Allowed');
    }
    try {
      const {
        organizationId,
        campaignType,
        templateId,
        serviceIds = [],
        recipients = [],
        sendAt,
        subject,
        templateDocPath,
        htmlPayload,
        sharedPlaceholders = {},
      } = req.body || {};

      if (!organizationId || !campaignType || !templateId) {
        return res.status(400).json({ error: 'organizationId, campaignType ve templateId zorunludur.' });
      }
      if (!Array.isArray(serviceIds) || serviceIds.length === 0) {
        return res.status(400).json({ error: 'serviceIds boş olamaz.' });
      }
      if (!Array.isArray(recipients) || recipients.length === 0) {
        return res.status(400).json({ error: 'recipients boş olamaz.' });
      }

      const orgRef  = db.doc(`organizations/${organizationId}`);
      const orgSnap = await orgRef.get();
      if (!orgSnap.exists) return res.status(404).json({ error: 'Organizasyon bulunamadı.' });
      const org = orgSnap.data() || {};

      const sendDate = sendAt ? normalizeSendTime(toDate(sendAt)) : new Date();
      const scheduledAt = admin.firestore.Timestamp.fromDate(sendDate);

      const queueCol = orgRef.collection('mailQueue');

      const batchWrites = [];
      let created = 0;

      for (const svcId of serviceIds) {
        for (const r of recipients) {
          const email = (r?.email || '').trim().toLowerCase();
          if (!email) continue;

          const supSnap = await db.doc(`organizations/${organizationId}/mailSuppressions/${email}`).get();
          if (supSnap.exists) continue;

          const subj =
            (r.subject && String(r.subject).trim()) ||
            (subject && String(subject).trim()) ||
            buildSubject(campaignType, org.name || '', r.serviceName || '');

          const dedupeKey = sha256([
            organizationId,
            campaignType,
            templateId,
            svcId,
            email,
            r.step || ''
          ].join('|'));

          const qRef = queueCol.doc();
          const data = {
            status: 'pending',
            priority: 5,
            retryCount: 0,
            maxRetries: 5,
            dedupeKey,

            organizationId,
            campaignType,
            templateId,
            serviceId: svcId,

            templateDocPath: templateDocPath || null,

            to: {
              email,
              name: r.name || '',
              customerId: r.customerId || '',
            },

            subject: subj,
            htmlPayload: htmlPayload || null,

            placeholders: {
              ...sharedPlaceholders,
              ...(r.placeholders || {}),
              '{{CUSTOMER_NAME}}': r.name || '',
              '{{ORG_NAME}}': org.name || '',
            },

            appointmentId: r.appointmentId || null,
            metadata: {
              appointmentId: r.appointmentId || null,
              step: r.step || null,
              serviceId: svcId,
            },

            scheduledAt,
            pickedAt: null,
            sentAt: null,
            lastError: null,

            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          };

          batchWrites.push({ ref: qRef, data });
          created++;
        }
      }

      const CHUNK = 400;
      for (let i = 0; i < batchWrites.length; i += CHUNK) {
        const chunk = batchWrites.slice(i, i + CHUNK);
        const batch = db.batch();
        chunk.forEach(({ ref, data }) => batch.set(ref, data));
        await batch.commit();

        for (const { ref, data } of chunk) {
          await logQueued(organizationId, ref.id, data);
        }
      }

      console.log(`📥 enqueueCampaignEmails created=${created} org=${organizationId} ct=${campaignType}`);
      return res.status(200).json({ ok: true, created });
    } catch (err) {
      console.error('enqueueCampaignEmails error:', err);
      return res.status(500).json({ error: err.message });
    }
  }
);

/* --------------------------------------------------------------------------
 * PLANLAMA: Randevulara göre otomatik mailQueue oluşturma
 * ------------------------------------------------------------------------ */
exports.planAppointmentEmails = onSchedule(
  {
    schedule: 'every 5 minutes',
    timeZone: 'Europe/Istanbul',
  },
  async () => {
    const orgs = await db.collection('organizations').get();

    for (const orgDoc of orgs.docs) {
      const orgId = orgDoc.id;
      const { org, services } = await fetchOrganizationAndServices(orgId);

      const apptsSnap = await db.collection(`organizations/${orgId}/appointments`).get();

      for (const apptDoc of apptsSnap.docs) {
        const appt = { id: apptDoc.id, ...apptDoc.data() };

        const status = appt.status || 'not_started';
        const endDate = appt.endDate || appt.end || appt.endDateTime;
        const startDate = appt.startDate || appt.start || appt.startDateTime;

        let candidateSteps = [];
        if (status === 'completed') {
          candidateSteps = stepsForCompleted(endDate);
        } else if (status === 'not_showed') {
          candidateSteps = stepsForNotShowed(startDate);
        } else if (status === 'cancelled') {
          candidateSteps = stepsForCancelled(new Date());
        } else {
          continue;
        }

        const toEmail = appt.customerEmail || '';
        const toName = appt.customerName || '';
        if (!toEmail) continue;
        if (await isSuppressed(orgId, toEmail)) continue;

        const serviceId = appt.serviceId || appt.serviceID || '';
        const service = serviceId ? await fetchService(orgId, serviceId) : null;

        for (const st of candidateSteps) {
          const exists = await queueExists(orgId, appt.id, st.campaignType, st.step);
          if (exists) continue;

          const templateId = DEFAULT_TPL_BY_CAMPAIGN[st.campaignType] || 'tpl_purple';
          const { serviceKeys, sharedKeys } = categorizePlaceholders(extractAiPlaceholders(loadTemplateHtml(templateId)));

          const sharedMap = await ensureSharedAi(orgId, st.campaignType, templateId, org, services, sharedKeys);
          const serviceMap = await ensureServiceAi(orgId, st.campaignType, templateId, org, service || {}, serviceKeys, '');

          const baseMap = buildBasePlaceholders(org, service || {});
          const placeholders = {
            ...baseMap,
            ...sharedMap,
            ...serviceMap,
            '{{CUSTOMER_NAME}}': toName || '',
          };

          const subject = buildSubject(st.campaignType, org.name || '', service?.name || '');

          const scheduledAt = normalizeSendTime(st.when);
          const dedupeKey = sha256(
            `${orgId}|${st.campaignType}|${templateId}|${appt.id}|${service?.id || ''}|${toEmail}|${st.step}`
          );

          await enqueueMail(orgId, {
            status: 'pending',
            priority: 5,
            retryCount: 0,
            maxRetries: 5,
            dedupeKey,

            organizationId: orgId,
            campaignType: st.campaignType,
            templateId,
            appointmentId: appt.id,
            serviceId: service?.id || null,

            to: {
              email: toEmail,
              name: toName || '',
              customerId: appt.customerId || '',
            },

            subject,
            htmlPayload: null,
            placeholders,

            metadata: {
              step: st.step,
            },

            scheduledAt: admin.firestore.Timestamp.fromDate(scheduledAt),
            pickedAt: null,
            sentAt: null,
            lastError: null,
          });
        }
      }
    }
  }
);

/* --------------------------------------------------------------------------
 * QUEUE WORKER – her dakika çalışır
 * ------------------------------------------------------------------------ */
exports.sendQueuedEmails = onSchedule(
  {
    schedule: 'every 1 minutes',
    timeZone: 'Europe/Istanbul',
  },
  async () => {
    const orgs = await db.collection('organizations').get();
    for (const orgDoc of orgs.docs) {
      await processQueueForOrg(orgDoc.id);
    }
  }
);

/* Manuel tetik */
exports.processQueueOnce = onRequest(
  { cors: true, timeoutSeconds: 120, memory: '512MiB' },
  async (req, res) => {
    if (handleCorsPreflight(req, res)) return;
    setCorsHeaders(req, res);

    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
    const { organizationId } = req.body || {};
    if (!organizationId) return res.status(400).json({ error: 'organizationId gerekli' });

    const result = await processQueueForOrg(organizationId);
    return res.json(result);
  }
);

/* --------------------------------------------------------------------------
 * 🔎 Tanılama yardımcıları
 * ------------------------------------------------------------------------ */
function tsToISO(ts) {
  if (!ts) return null;
  if (ts.toDate) return ts.toDate().toISOString();
  return toDate(ts)?.toISOString?.() || null;
}

async function debugListSamples(orgId) {
  const baseRef = db.collection(`organizations/${orgId}/mailQueue`);

  const q1 = await baseRef.where('status', '==', 'pending').limit(3).get();
  console.log(`🔎 sample pending count=${q1.size}`);
  q1.forEach((d) => {
    const v = d.data();
    console.log(`   • ${d.id} sched=${tsToISO(v.scheduledAt)} subj="${v.subject}" to=${v.to?.email}`);
  });

  const nowTs = admin.firestore.Timestamp.now();
  const q2 = await baseRef.where('scheduledAt', '<=', nowTs).limit(3).get();
  console.log(`🔎 sample <=now count=${q2.size}`);
  q2.forEach((d) => {
    const v = d.data();
    console.log(`   • ${d.id} status=${v.status} sched=${tsToISO(v.scheduledAt)} to=${v.to?.email}`);
  });

  // En eski 5 pending
  const q3 = await baseRef.where('status', '==', 'pending').orderBy('scheduledAt', 'asc').limit(5).get();
  console.log(`🔎 sample pending ordered count=${q3.size}`);
  q3.forEach((d) => {
    const v = d.data();
    console.log(`   • ${d.id} sched=${tsToISO(v.scheduledAt)} to=${v.to?.email}`);
  });
}

/* --------------------------------------------------------------------------
 * İşleyici
 * ------------------------------------------------------------------------ */
async function processQueueForOrg(orgId) { 
  
  const fromEmail = process.env.SES_SENDER_EMAIL;
  const replyTo   = process.env.SES_REPLYTO_EMAIL || undefined;
  

  if (!fromEmail) {
    console.error('SES_SENDER_EMAIL missing');
    return { error: 'SES_SENDER_EMAIL missing' };
  }

  let processed = 0;
  let sent = 0;
  let failed = 0;

  const now   = new Date();
  const nowTs = admin.firestore.Timestamp.now();
  console.log(`⏱️ processQueueForOrg(${orgId}) start @ ${now.toISOString()}`);

  // ---- Teşhis: bazı hızlı kontroller
  try {
    // 1) Sadece pending var mı?
    const diagPending = await db.collectionGroup('mailQueue')
      .where('organizationId', '==', orgId)
      .where('status', '==', 'pending')
      .limit(1).get();
    console.log('🔎 diag: any pending =', !diagPending.empty);

    // 2) scheduledAt <= now var mı? (status filtresi yok – sadece zaman varlığını görmek için)
    try {
      const diagAnySchedLE = await db.collectionGroup('mailQueue')
        .where('organizationId', '==', orgId)
        .where('scheduledAt', '<=', nowTs)
        .orderBy('scheduledAt', 'asc')
        .limit(1).get();
      console.log('🔎 diag: any scheduledAt <= now =', !diagAnySchedLE.empty);
      if (!diagAnySchedLE.empty) {
        const dt = diagAnySchedLE.docs[0].get('scheduledAt')?.toDate?.();
        console.log('   earliest <= now doc scheduledAt =', dt?.toISOString?.());
      }
    } catch (e) {
      console.warn('⚠️ diag query (scheduledAt<=now) failed (index gerekebilir):', e?.message || e);
    }

    // 3) En erken scheduledAt (status filtresi yok)
    try {
      const diagEarliest = await db.collectionGroup('mailQueue')
        .where('organizationId', '==', orgId)
        .orderBy('scheduledAt', 'asc')
        .limit(1).get();
      if (diagEarliest.empty) {
        console.log('🔎 diag: earliest scheduledAt = none');
      } else {
        const dt = diagEarliest.docs[0].get('scheduledAt')?.toDate?.();
        console.log('🔎 diag: earliest scheduledAt =', dt?.toISOString?.());
      }
    } catch (e) {
      console.warn('⚠️ diag query (orderBy scheduledAt) failed (index gerekebilir):', e?.message || e);
    }
  } catch (e) {
    console.warn('⚠️ initial diagnostics failed:', e?.message || e);
  }

  // ---- Ana döngü
  while (true) {
    let qSnap;
    try {
      console.log('🔎 main CG query => orgId==, status==pending, scheduledAt<=now, orderBy scheduledAt asc, limit 25');
      qSnap = await db.collectionGroup('mailQueue')
        .where('organizationId', '==', orgId)
        .where('status', '==', 'pending')
        .where('scheduledAt', '<=', nowTs)
        .orderBy('scheduledAt', 'asc')
        .limit(25)
        .get();
    } catch (err) {
      console.error('❌ collectionGroup main query failed:', err?.code, err?.message);

      // Hangi indexin gerektiğini anlamanız için kısa açıklama:
      console.error(
        '💡 Gerekli composite index (collection group): organizationId ASC, status ASC, scheduledAt ASC'
      );

      return {
        processed,
        sent,
        failed,
        error:
          'Main query failed. Composite index gerekli: collectionGroup(mailQueue) için organizationId ASC + status ASC + scheduledAt ASC.',
      };
    }

    if (qSnap.empty) {
      console.log('ℹ️ No jobs matched main criteria, break loop.');
      break;
    }

    console.log(`📦 fetched ${qSnap.size} jobs`);

    for (const docSnap of qSnap.docs) {
      const ref  = docSnap.ref;
      let data;

      // Claim transaction
      try {
        await db.runTransaction(async (tx) => {
          const snap = await tx.get(ref);
          const d = snap.data();
          if (!d || d.status !== 'pending') throw new Error('already claimed');

          // planlanmış zamanı tekrar kontrol (yarış koşulları için)
          const sch = d.scheduledAt?.toDate?.() || toDate(d.scheduledAt);
          if (!sch || sch.getTime() > Date.now()) throw new Error('not due yet');

          tx.update(ref, {
            status: 'processing',
            pickedAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });
          data = { id: snap.id, ...d };
        });
      } catch (e) {
        // başka worker almış olabilir
        continue;
      }

      await logProcessing(orgId, ref.id, data);

      try {
        // Suppression
        if (await isSuppressed(orgId, data.to?.email)) {
          await ref.update({
            status: 'suppressed',
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            lastError: 'suppressed',
          });
          await logSuppressed(orgId, ref.id, data);
          processed++;
          continue;
        }

        // Nihai HTML
        let html = data.htmlPayload;
        if (!html) {
          const templateHtml = loadTemplateHtml(data.templateId);
          html = renderHtmlWithPlaceholders(templateHtml, data.placeholders || {});
        }

        const subject = data.subject?.trim?.() || 'Bilgilendirme';

        await sendWithSES({
          to: data.to?.email,
          subject,
          html,
          fromEmail,
          replyTo,
        });

        await ref.update({
          status: 'sent',
          sentAt:   admin.firestore.FieldValue.serverTimestamp(),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          lastError: null,
        });
        await logSent(orgId, ref.id, data);
        sent++;
      } catch (err) {
        console.error(`❌ Send failed ${ref.path}:`, err?.message || err);

        const retryCount = (data.retryCount || 0) + 1;
        const maxRetries = data.maxRetries || 5;

        const isHardBounce =
          /BadHeaders|InvalidParameter|MessageRejected|AccountSuppressed|MailboxUnavailable|Hard bounce|Bounce/i
            .test(err?.message || '');

        if (isHardBounce) {
          await addSuppression(orgId, data.to?.email, 'hard_bounce');
        }

        if (retryCount > maxRetries || isHardBounce) {
          await ref.update({
            status: 'failed',
            retryCount,
            lastError: String(err?.message || err),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });
          await logFailed(orgId, ref.id, data, err?.message || err);
          failed++;
        } else {
          const backoff  = nextBackoffMs(retryCount);
          const nextDate = new Date(Date.now() + backoff);
          await ref.update({
            status: 'pending',
            retryCount,
            scheduledAt: admin.firestore.Timestamp.fromDate(nextDate),
            lastError: String(err?.message || err),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            pickedAt: null,
          });
          await logRetry(orgId, ref.id, data, nextDate);
        }
      }

      processed++;
    }

    // küçük bir nefes
    await new Promise((r) => setTimeout(r, 150));
  }

  const summary = { processed, sent, failed };
  console.log('🏷️ org processed summary', orgId, summary);
  return summary;
}
