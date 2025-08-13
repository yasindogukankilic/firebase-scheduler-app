import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  Plus,
  Mail,
  MessageSquare,
  Heart,
  Flame,
  HandHeart,
  Megaphone,
  Ban,
  Settings,
  Filter,
  Eye,
  Send,
} from 'lucide-react';

import CampaignSettingsModal from './CampaignSettingsModal';
import { useOrganization } from '../../contexts/OrganizationContext';

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  collection,
  getDocs,
} from 'firebase/firestore';
import { db } from '../../firebase';

/* -------------------------------------------------------------------------- */
/*  Kampanya tipleri                                                          */
/* -------------------------------------------------------------------------- */
const CAMPAIGNS = {
  tesekkurler: { id: 'tesekkurler', name: 'Teşekkürler', icon: Heart,     color: '#22c55e' },
  sicak:       { id: 'sicak',       name: 'Sıcak',       icon: Flame,     color: '#f59e0b' },
  barisma:     { id: 'barisma',     name: 'Barışma',     icon: HandHeart, color: '#3b82f6' },
  kampanya:    { id: 'kampanya',    name: 'Kampanya',    icon: Megaphone, color: '#ef4444' },
  iptal:       { id: 'iptal',       name: 'İptal',       icon: Ban,       color: '#8b5cf6' },
};
const CAMPAIGN_ARRAY = Object.values(CAMPAIGNS);

/* -------------------------------------------------------------------------- */
/*  Enqueue endpoint                                                          */
/* -------------------------------------------------------------------------- */
const ENQUEUE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_ENQUEUE_URL) ||
  process.env.REACT_APP_ENQUEUE_URL ||
  'https://europe-west1-ubilet.cloudfunctions.net/enqueueCampaignEmails';

/* -------------------------------------------------------------------------- */
/*  Zaman filtresi helper                                                     */
/* -------------------------------------------------------------------------- */
function isWithin(dateMs, filterKey) {
  if (!dateMs) return false;
  const d = new Date(dateMs);
  const now = new Date();

  switch (filterKey) {
    case 'today':
    case 'today_scheduled':
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      );
    case 'this_month':
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    case 'this_year':
      return d.getFullYear() === now.getFullYear();
    default:
      return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Varsayılan ayarlar                                                        */
/* -------------------------------------------------------------------------- */
const DEFAULT_SETTINGS = {
  emailSmsBalance: 50,
  tesekkurler: { emailActive: true,  smsActive: true  },
  sicak:       { emailActive: true,  smsActive: false },
  barisma:     { emailActive: true,  smsActive: true  },
  kampanya:    { emailActive: true,  smsActive: true  },
  iptal:       { emailActive: false, smsActive: true  },
};

/* -------------------------------------------------------------------------- */
/*  Yardımcılar – Kampanya placeholders                                       */
/* -------------------------------------------------------------------------- */

/** Güvenli metin seçimi */
const firstNonEmpty = (...vals) => vals.find((v) => !!v) || '';

/** TRY para biçimi */
const fmtTRY = (val) => {
  const n = Number(val);
  if (!isFinite(n)) return String(val || '');
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(n);
};

/** Hizmet görselleri */
function serviceImages(service) {
  const imgs = (service?.gallery?.images || []).filter(Boolean);
  return {
    '{SERVICE_IMAGE_1}': imgs[0] || service?.coverPhoto || '',
    '{SERVICE_IMAGE_2}': imgs[1] || service?.coverPhoto || '',
    '{SERVICE_IMAGE_3}': imgs[2] || service?.coverPhoto || '',
  };
}

/** Kampanya gönderimi için placeholder map’i (müşteri + org + (opsiyonel) service) */
function buildCampaignPlaceholders({ org, customer, service }) {
  const orgSocials = org?.socials || {};
  const googleLink = firstNonEmpty(org.googleReview, org.googleBusinessLink);

  const images = serviceImages(service);

  return {
    '{{CUSTOMER_NAME}}': firstNonEmpty(customer?.name, 'Değerli Müşterimiz'),

    '{{ORG_LOGO}}':    org?.profilePhoto || '',
    '{{ORG_NAME}}':    org?.name || '',
    '{{ORG_ADDRESS}}': firstNonEmpty(org?.address, org?.orgAddress),
    '{{ORG_WEBSITE}}': org?.website || '',

    '{{ORG_FB}}': orgSocials.facebook || '',
    '{{ORG_IG}}': orgSocials.instagram || '',
    '{{ORG_YOUTUBE}}': orgSocials.youtube || orgSocials.yt || '',
    '{{ORG_YT}}': orgSocials.youtube || orgSocials.yt || '',

    '{{ORG_GOOGLE_LINK}}':  googleLink,
    '{{GOOGLE_REVIEW_LINK}}': googleLink,

    '{{SERVICES_PAGE_LINK}}': firstNonEmpty(org?.website),
    '{{UNSUBSCRIBE_URL}}':    org?.unsubscribeUrl || '#',

    '{{EVENT_LOCATION}}': firstNonEmpty(org?.address),
    '{{EVENT_CTA_URL}}':  firstNonEmpty(org?.website),

    '{{TICKET_PRICE}}': fmtTRY(service?.price),

    // Görseller
    ...images,

    // Eğitmen alanları – org içindeki ilk artist vs.
    '{{INSTRUCTOR_NAME}}':  firstNonEmpty(org?.instructor?.name,  org?.branches?.[0]?.artists?.[0]?.name),
    '{{INSTRUCTOR_TITLE}}': firstNonEmpty(
      org?.instructor?.title,
      org?.branches?.[0]?.artists?.[0]?.title,
      org?.branches?.[0]?.artists?.[0]?.name
    ),

    '{{OTHER_SERVICE_1}}': org?.services?.[0]?.name || '',
    '{{OTHER_SERVICE_2}}': org?.services?.[1]?.name || '',
    '{{OTHER_SERVICE_3}}': org?.services?.[2]?.name || '',
  };
}

/** Konu satırı */
function buildSubject(orgName, serviceName) {
  if (serviceName) return `${orgName} – ${serviceName} için özel teklif`;
  return `${orgName} – Size özel teklif`;
}

/* -------------------------------------------------------------------------- */
/*  Ana bileşen                                                               */
/* -------------------------------------------------------------------------- */
const Workflow = () => {
  const { organizationId } = useOrganization();

  const [mainFilter, setMainFilter] = useState('sent');
  const [timeFilter, setTimeFilter] = useState('today');
  const [settings,   setSettings]   = useState(DEFAULT_SETTINGS);

  const [showModal, setShowModal]               = useState(false);
  const [selectedCampaignType, setSelectedType] = useState(null);
  const [viewServiceId, setViewServiceId]       = useState(null);
  const [forceReloadKey, setForceReloadKey]     = useState(0);

  const [existingTemplates, setExistingTemplates] = useState({
    tesekkurler: [],
    sicak:       [],
    barisma:     [],
    kampanya:    [],
    iptal:       [],
  });

  const [sendingCampaign, setSendingCampaign] = useState(false);

  /* ---------------- Firestore: settings ---------------- */
  useEffect(() => {
    if (!organizationId) return;
    const ref = doc(db, 'organizations', organizationId, 'mailConfigs', 'campaignSettings');
    let unsub;

    (async () => {
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, DEFAULT_SETTINGS, { merge: true });
        setSettings(DEFAULT_SETTINGS);
      } else {
        setSettings({ ...DEFAULT_SETTINGS, ...(snap.data() || {}) });
      }
      unsub = onSnapshot(ref, (s) => {
        if (s.exists()) setSettings((prev) => ({ ...prev, ...(s.data() || {}) }));
      });
    })();

    return () => unsub && unsub();
  }, [organizationId]);

  const saveSettings = useCallback(
    async (patch) => {
      if (!organizationId) return;
      const ref = doc(db, 'organizations', organizationId, 'mailConfigs', 'campaignSettings');
      await updateDoc(ref, patch);
    },
    [organizationId]
  );

  /* ------------ Firestore: mevcut kampanya şablonları ------------- */
  useEffect(() => {
    if (!organizationId) return;

    const unsubs = CAMPAIGN_ARRAY.map((c) => {
      const colRef = collection(db, 'organizations', organizationId, 'mailTemplates', c.id, 'services');
      return onSnapshot(colRef, (qs) => {
        const rows = [];
        qs.forEach((d) => {
          const data = d.data() || {};
          rows.push({
            id: d.id,
            serviceId: d.id,
            serviceName: data.serviceName || '',
            templateId: data.templateId || '',
            finalHtml: data.finalHtml || '',
            updatedAt: data.updatedAt?.toMillis?.() || data.updatedAt || 0,
            lastSentAt: data.lastSentAt?.toMillis?.() || data.lastSentAt || 0,
            scheduledAt: data.scheduledAt?.toMillis?.() || data.scheduledAt || 0,
            status: data.status || 'draft',
            hasShared: !!data.hasShared,
          });
        });
        setExistingTemplates((prev) => ({ ...prev, [c.id]: rows }));
      });
    });

    return () => unsubs.forEach((u) => u && u());
  }, [organizationId]);

  /* ----------------------------- Sayaçlar ---------------------------- */
  const stats = useMemo(() => {
    const out = {
      totals: { email: 0, sms: 0 },
      byCampaignEmail: {},
      byCampaignSms: {},
    };

    CAMPAIGN_ARRAY.forEach((c) => {
      const list = existingTemplates[c.id] || [];
      if (mainFilter === 'sent') {
        const sentCount = list.reduce((sum, row) => (isWithin(row.lastSentAt, timeFilter) ? sum + 1 : sum), 0);
        out.byCampaignEmail[c.id] = sentCount;
        out.byCampaignSms[c.id] = sentCount;
      } else {
        const schCount = list.reduce((sum, row) => (isWithin(row.scheduledAt, 'today_scheduled') ? sum + 1 : sum), 0);
        out.byCampaignEmail[c.id] = schCount;
        out.byCampaignSms[c.id] = schCount;
      }
    });

    out.totals.email = Object.values(out.byCampaignEmail).reduce((a, b) => a + (b || 0), 0);
    out.totals.sms = Object.values(out.byCampaignSms).reduce((a, b) => a + (b || 0), 0);

    return out;
  }, [existingTemplates, mainFilter, timeFilter]);

  /* --------------------------- Kota hesabı -------------------------- */
  const calculateQuotas = (balance) => {
    const totalEmails = Math.round(15000 + (balance - 50) * 100);
    const totalSms = Math.round(2500 - (balance - 50) * 25);
    return { emails: Math.max(0, totalEmails), sms: Math.max(0, totalSms) };
  };
  const { emails, sms } = calculateQuotas(settings.emailSmsBalance || 50);

  const getTimeFilterOptions = () =>
    mainFilter === 'sent'
      ? [
          { value: 'today', label: 'Bugün' },
          { value: 'this_month', label: 'Bu Ay' },
          { value: 'this_year', label: 'Bu Yıl' },
        ]
      : [{ value: 'today_scheduled', label: 'Bugün' }];

  /* ------------------------------- Handlers ------------------------------- */
  const openCampaignSettings = (campaignType, serviceIdToView = null) => {
    setSelectedType(campaignType);
    setViewServiceId(serviceIdToView);
    setShowModal(true);
  };

  const closeCampaignSettings = () => {
    setShowModal(false);
    setSelectedType(null);
    setViewServiceId(null);
    setForceReloadKey((k) => k + 1);
  };

  const toggleEmail = async (campaignId) => {
    const next = !settings[campaignId]?.emailActive;
    setSettings((p) => ({ ...p, [campaignId]: { ...(p[campaignId] || {}), emailActive: next } }));
    await saveSettings({ [campaignId]: { ...(settings[campaignId] || {}), emailActive: next } });
  };

  const toggleSms = async (campaignId) => {
    const next = !settings[campaignId]?.smsActive;
    setSettings((p) => ({ ...p, [campaignId]: { ...(p[campaignId] || {}), smsActive: next } }));
    await saveSettings({ [campaignId]: { ...(settings[campaignId] || {}), smsActive: next } });
  };

  const setBalance = async (val) => {
    setSettings((p) => ({ ...p, emailSmsBalance: val }));
    await saveSettings({ emailSmsBalance: val });
  };

  /* ---------------- Kampanya: Hemen Gönder (TÜM müşteriler) ---------------- */

  async function fetchOrg(orgId) {
    const snap = await getDoc(doc(db, 'organizations', orgId));
    return snap.exists() ? { id: orgId, ...snap.data() } : null;
  }

  async function fetchCustomers(orgId) {
    const qs = await getDocs(collection(db, 'organizations', orgId, 'customers'));
    const out = [];
    qs.forEach((d) => {
      const v = d.data() || {};
      const email = (v.email || '').trim();
      if (!email) return;
      out.push({ id: d.id, email, name: v.name || v.fullName || '', ...v });
    });
    return out;
  }

  async function fetchService(org, serviceId) {
    if (Array.isArray(org?.services)) {
      const f = org.services.find((s) => String(s.id) === String(serviceId));
      if (f) return { id: serviceId, ...f };
    }
    try {
      const sSnap = await getDoc(doc(db, 'organizations', org.id, 'services', serviceId));
      if (sSnap.exists()) return { id: serviceId, ...sSnap.data() };
    } catch (e) {
      // ignore
    }
    return { id: serviceId, name: '', price: '', duration: '', gallery: { images: [] } };
  }

  async function sendCampaignNow() {
    if (!organizationId) return;

    const serviceRows = existingTemplates.kampanya || [];
    if (!serviceRows.length) {
      alert('Kampanya için kayıtlı bir e‑mail şablonu bulunamadı. Önce Kampanya ayarlarından şablon üretip kaydedin.');
      return;
    }

    if (
      !window.confirm(
        `Kampanya e‑postası tüm müşterilere gönderilecek.\n\nHizmet sayısı: ${serviceRows.length}\nOnaylıyor musunuz?`
      )
    ) {
      return;
    }

    setSendingCampaign(true);
    try {
      const org = await fetchOrg(organizationId);
      if (!org) throw new Error('Organizasyon bulunamadı.');

      const customers = await fetchCustomers(organizationId);
      if (!customers.length) throw new Error('Gönderilebilecek müşteri bulunamadı.');

      const BATCH_SIZE = 500;

      for (const row of serviceRows) {
        const finalHtml = row.finalHtml || '';
        if (!finalHtml) {
          console.warn(`Service ${row.serviceId} için finalHtml boş. Atlanıyor.`);
          continue;
        }

        const service = await fetchService(org, row.serviceId);
        const subject = buildSubject(org.name || 'Ekibimiz', service.name || '');

        for (let i = 0; i < customers.length; i += BATCH_SIZE) {
          const slice = customers.slice(i, i + BATCH_SIZE);

          const recipients = slice.map((c) => {
            const ph = buildCampaignPlaceholders({ org, customer: c, service });
            return {
              email: c.email,
              name: c.name || '',
              customerId: c.id,
              subject,          // alıcı bazında subject override
              placeholders: ph, // alıcıya özel placeholders
            };
          });

          const body = {
            organizationId,
            campaignType: 'kampanya',
            templateId: row.templateId || 'tpl_purple',
            serviceIds: [row.serviceId],
            recipients,
            htmlPayload: finalHtml, // worker doğrudan bunu gönderir
            sharedPlaceholders: {
              '{{ORG_NAME}}': org.name || '',
              '{{SERVICES_PAGE_LINK}}': org.website || '',
            },
          };

          const res = await fetch(ENQUEUE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });

          if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            console.error('enqueueCampaignEmails error', res.status, errJson);
            throw new Error(`enqueue hatası (${res.status})`);
          }

          const out = await res.json();
          console.log('Enqueued:', out);
        }
      }

      alert('Kampanya e‑postaları kuyruğa başarıyla eklendi.');
    } catch (err) {
      console.error(err);
      alert('Gönderim kuyruğa eklenemedi: ' + (err?.message || String(err)));
    } finally {
      setSendingCampaign(false);
    }
  }

  /* ----------------------------- UI parçaları ----------------------------- */
  const CircularProgress = ({ percentage, color, size = 120, children }) => {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle cx={size / 2} cy={size / 2} r={radius} stroke="#e5e7eb" strokeWidth="8" fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">{children}</div>
      </div>
    );
  };

  const BalanceSlider = () => {
    const handleSliderClick = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const val = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
      setBalance(val);
    };

    const handleMouseDown = (e) => {
      const track = e.currentTarget;
      const onMove = (ev) => {
        const rect = track.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const val = Math.max(0, Math.min(100, Math.round((x / rect.width) * 100)));
        setBalance(val);
      };
      const onUp = () => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
      };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    };

    return (
      <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-[#133E87]" />
            <span className="font-semibold text-[#133E87]">{emails.toLocaleString()} E-mail</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-[#133E87]">{sms.toLocaleString()} SMS</span>
            <MessageSquare className="w-6 h-6 text-[#133E87]" />
          </div>
        </div>

        <div className="relative">
          <div
            className="slider-track relative h-6 bg-gradient-to-r from-blue-500 via-gray-300 to-green-500 rounded-full cursor-pointer"
            onClick={handleSliderClick}
            onMouseDown={handleMouseDown}
          >
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 to-green-600 rounded-full transition-all duration-300"
              style={{ width: `${settings.emailSmsBalance}%` }}
            />
            <div
              className="absolute top-1/2 transform -translate-y-1/2 w-8 h-8 bg-[#133E87] rounded-full border-4 border-white shadow-lg cursor-grab active:cursor-grabbing transition-all duration-150 hover:scale-110 z-10"
              style={{ left: `calc(${settings.emailSmsBalance}% - 16px)` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full" />
            </div>
          </div>

          <div className="flex justify-between text-sm text-[#608BC1] mt-3">
            <span>Daha Çok SMS</span>
            <span>Dengeli ({settings.emailSmsBalance}%)</span>
            <span>Daha Çok E-mail</span>
          </div>
        </div>
      </div>
    );
  };

  /* -------------------------------- Render -------------------------------- */
  return (
    <div className="flex-1 p-6 space-y-6" key={forceReloadKey}>
      {/* Filtreler */}
      <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex gap-4">
            <button
              onClick={() => {
                setMainFilter('sent');
                setTimeFilter('today');
              }}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                mainFilter === 'sent'
                  ? 'bg-[#133E87] text-white'
                  : 'bg-[#608BC1]/10 text-[#608BC1] hover:bg-[#608BC1]/20'
              }`}
            >
              Gönderildi
            </button>
            <button
              onClick={() => {
                setMainFilter('scheduled');
                setTimeFilter('today_scheduled');
              }}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                mainFilter === 'scheduled'
                  ? 'bg-[#133E87] text-white'
                  : 'bg-[#608BC1]/10 text-[#608BC1] hover:bg-[#608BC1]/20'
              }`}
            >
              Gönderilecek
            </button>
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#608BC1] w-4 h-4" />
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="pl-10 pr-8 py-2 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300 appearance-none"
            >
              {getTimeFilterOptions().map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Denge */}
      <BalanceSlider />

      {/* Daire istatistikleri */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6 text-center">
          <CircularProgress percentage={75} color="#3b82f6" size={120}>
            <div>
              <Mail className="w-8 h-8 text-[#3b82f6] mx-auto mb-1" />
              <div className="text-sm font-semibold text-[#133E87]">
                {stats.totals.email.toLocaleString()}
              </div>
            </div>
          </CircularProgress>
          <h3 className="font-semibold text-[#133E87] mt-3">
            {mainFilter === 'sent' ? 'Toplam Gönderilen E‑mail' : 'Bugün Planlanan E‑mail'}
          </h3>
        </div>

        <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6">
          <h3 className="font-semibold text-[#133E87] mb-4 text-center">E‑mail Kategorileri</h3>
          <div className="space-y-3">
            {CAMPAIGN_ARRAY.map((c) => (
              <div key={`email-${c.id}`} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-sm text-[#133E87]">{c.name}</span>
                </div>
                <span className="text-sm font-medium text-[#608BC1]">
                  {(stats.byCampaignEmail[c.id] || 0).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6">
          <h3 className="font-semibold text-[#133E87] mb-4 text-center">SMS Kategorileri</h3>
          <div className="space-y-3">
            {CAMPAIGN_ARRAY.map((c) => (
              <div key={`sms-${c.id}`} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-sm text-[#133E87]">{c.name}</span>
                </div>
                <span className="text-sm font-medium text-[#608BC1]">
                  {(stats.byCampaignSms[c.id] || 0).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6 text-center">
          <CircularProgress percentage={60} color="#22c55e" size={120}>
            <div>
              <MessageSquare className="w-8 h-8 text-[#22c55e] mx-auto mb-1" />
              <div className="text-sm font-semibold text-[#133E87]">
                {stats.totals.sms.toLocaleString()}
              </div>
            </div>
          </CircularProgress>
          <h3 className="font-semibold text-[#133E87] mt-3">
            {mainFilter === 'sent' ? 'Toplam Gönderilen SMS' : 'Bugün Planlanan SMS'}
          </h3>
        </div>
      </div>

      {/* Kampanya Kartları */}
      <div className="grid xl:grid-cols-2 gap-4">
        {CAMPAIGN_ARRAY.map((c) => {
          const Icon = c.icon;
          const state = settings[c.id] || { emailActive: true, smsActive: true };
          const rows = existingTemplates[c.id] || [];
          const isCampaign = c.id === 'kampanya';

          return (
            <div key={c.id} className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4 gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${c.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: c.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#133E87]">{c.name}</h3>

                    <div className="flex items-center gap-3 mt-2 flex-wrap">
                      {/* Email toggle */}
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4 text-[#608BC1]" />
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!state.emailActive}
                            onChange={() => toggleEmail(c.id)}
                            className="sr-only peer"
                          />
                          <div className="relative w-8 h-4 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#133E87]" />
                        </label>
                      </div>

                      {/* SMS toggle */}
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4 text-[#608BC1]" />
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!state.smsActive}
                            onChange={() => toggleSms(c.id)}
                            className="sr-only peer"
                          />
                          <div className="relative w-8 h-4 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#133E87]" />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    className="p-2 rounded-lg hover:bg-[#608BC1]/10 transition-colors"
                    onClick={() => openCampaignSettings(c.id)}
                    title="Ayarlar ve yeni şablon oluştur"
                  >
                    <Settings className="w-4 h-4 text-[#608BC1]" />
                  </button>

                  {isCampaign && (
                    <button
                      className="px-3 py-2 rounded-lg bg-[#133E87] text-white text-xs hover:bg-[#608BC1] disabled:opacity-50 inline-flex items-center gap-2"
                      onClick={sendCampaignNow}
                      disabled={sendingCampaign || rows.length === 0}
                      title="Mevcut Kampanya şablonlarını tüm müşterilere hemen gönder"
                    >
                      <Send className="w-4 h-4" />
                      {sendingCampaign ? 'Kuyruğa ekleniyor…' : 'Hemen Gönder'}
                    </button>
                  )}
                </div>
              </div>

              {/* Aktif mailler */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-semibold text-[#133E87]">Aktif mailler</h4>
                  <button
                    onClick={() => openCampaignSettings(c.id)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#133E87] text-white text-sm hover:bg-[#608BC1]"
                  >
                    <Plus className="w-4 h-4" />
                    Yeni Şablon Oluştur
                  </button>
                </div>

                {rows.length === 0 ? (
                  <p className="text-sm text-[#608BC1]">Henüz bu kampanya için şablon oluşturulmamış.</p>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-auto pr-1">
                    {rows
                      .slice()
                      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
                      .map((r) => (
                        <div
                          key={r.serviceId}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#608BC1]/20 bg-white px-3 py-2"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#133E87] truncate">
                              {r.serviceName || r.serviceId}
                            </div>
                            <div className="text-xs text-[#608BC1]">
                              {r.templateId ? `Şablon: ${r.templateId}` : 'Şablon ID yok'} •{' '}
                              {r.status === 'published' ? 'Yayında' : 'Taslak'}
                            </div>
                          </div>

                          <button
                            className="inline-flex items-center gap-1 px-2 py-1 text-sm rounded-lg border border-[#608BC1]/30 text-[#133E87] hover:bg-[#608BC1]/10"
                            onClick={() => openCampaignSettings(c.id, r.serviceId)}
                            title="Görüntüle / Düzenle"
                          >
                            <Eye className="w-4 h-4" />
                            Görüntüle
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && selectedCampaignType && (
        <CampaignSettingsModal
          key={`${selectedCampaignType}-${viewServiceId || 'new'}`}
          campaignType={selectedCampaignType}
          organizationId={organizationId}
          viewServiceId={viewServiceId}
          onClose={closeCampaignSettings}
        />
      )}

      <style jsx>{`
        .slider-track:hover .slider-thumb {
          transform: translateY(-50%) scale(1.1);
        }
      `}</style>
    </div>
  );
};

export default Workflow;
