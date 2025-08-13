import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Mail,
  MessageSquare,
  ChevronDown,
  Sparkles,
  Check,
  Heart,
  Flame,
  HandHeart,
  Megaphone,
  Ban,
  Loader2,
  Eye,
  Save,
  RefreshCw
} from 'lucide-react';

import { getTemplateMeta, compileTemplate } from '../../emailTemplates/templateLoader';
import { getServices } from '../../lib/firebaseHelpers.ts';
import { useOrganization } from '../../contexts/OrganizationContext';

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../../firebase';

import { buildPlaceholderMapFirebase } from '../../utils/placeholderMaps';

/* ---------------------- Cloud Function endpoint ---------------------- */
const BATCH_URL =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    (import.meta.env.VITE_AI_BATCH_URL || import.meta.env.VITE_AI_FN_URL)) ||
  process.env.REACT_APP_AI_BATCH_URL ||
  process.env.REACT_APP_AI_FN_URL ||
  'https://generatecampaignset-7wihb3i25a-ew.a.run.app';

/* --------------------------- Kampanya sözlüğü --------------------------- */
const CAMPAIGN = {
  tesekkurler: { icon: Heart,     color: '#22c55e', name: 'Teşekkürler' },
  sicak:       { icon: Flame,     color: '#f59e0b', name: 'Sıcak'       },
  barisma:     { icon: HandHeart, color: '#3b82f6', name: 'Barışma'     },
  kampanya:    { icon: Megaphone, color: '#ef4444', name: 'Kampanya'    },
  iptal:       { icon: Ban,       color: '#8b5cf6', name: 'İptal'       },
};

/* ------------------------- Yardımcı: HTML birleştir ------------------------- */
function blocksToHtml(blocks) {
  return blocks.map(b => b.html).join('\n');
}

/* -------------------------------------------------------------------------- */
export default function CampaignSettingsModal({
  campaignType = 'tesekkurler',
  organizationId: orgIdProp,
  viewServiceId = null,
  onClose,
}) {
  const { organizationId: orgFromCtx } = useOrganization();
  const organizationId = orgIdProp || orgFromCtx;

  const CURRENT = CAMPAIGN[campaignType] || CAMPAIGN.tesekkurler;
  const IconCmp = CURRENT.icon;

  /* ----------------------------- Şablon listesi ---------------------------- */
  const emailTemplates = getTemplateMeta();

  /* --------------------------- Hizmetler & seçim --------------------------- */
  const [services, setServices] = useState([]);
  const [loadingSrv, setLoadingSrv] = useState(true);

  const [selectedServices, setSelectedServices] = useState([]);
  const [intents, setIntents] = useState({}); // {serviceId: string}
  const [selectedTpl, setSelectedTpl] = useState(null);

  /* ------------------------------ AI üretim durumu ------------------------- */
  const [loadingAi, setLoadingAi] = useState(false);
  const [sharedPatch, setSharedPatch] = useState(null);     // ortak AI alanları
  const [servicePatches, setServicePatches] = useState({}); // {serviceId: {AI_*: value}}
  const [previews, setPreviews] = useState({});             // {serviceId: finalHtml}
  const [activePreview, setActivePreview] = useState(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  /* ------------------------------ Hizmetleri yükle ------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    setLoadingSrv(true);
    getServices(organizationId)
      .then(list => {
        const arr = list.filter(s => s.isActive !== false);
        setServices(arr);
      })
      .catch(err => {
        console.error('Hizmet listesi okunamadı:', err);
        setServices([]);
      })
      .finally(() => setLoadingSrv(false));
  }, [organizationId]);

  /* -------------------- View mode: var olan hizmeti yükle ------------------ */
  useEffect(() => {
    if (!organizationId || !viewServiceId) return;

    (async () => {
      try {
        const ref = doc(
          db,
          'organizations', organizationId,
          'mailTemplates', campaignType,
          'services', viewServiceId
        );
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data() || {};
          if (data.finalHtml) {
            setPreviews(prev => ({ ...prev, [viewServiceId]: data.finalHtml }));
            setActivePreview(viewServiceId);
          }
          if (data.aiSharedPatch) setSharedPatch(data.aiSharedPatch);
          if (data.aiServicePatch) {
            setServicePatches(prev => ({ ...prev, [viewServiceId]: data.aiServicePatch }));
          }
          if (data.templateId) setSelectedTpl(data.templateId);

          setSelectedServices([viewServiceId]);
        }
      } catch (err) {
        console.error('Var olan şablon yüklenemedi:', err);
      }
    })();
  }, [organizationId, campaignType, viewServiceId]);

  /* ------------------------------- Seçim yardımcıları ---------------------- */
  const toggleService = (sid) => {
    setSelectedServices(prev =>
      prev.includes(sid) ? prev.filter(x => x !== sid) : [...prev, sid]
    );
  };

  const setIntent = (sid, val) => {
    if (val.length > 150) val = val.slice(0, 150);
    setIntents(p => ({ ...p, [sid]: val }));
  };

  const chosenServices = useMemo(
    () => services.filter(s => selectedServices.includes(s.id)),
    [services, selectedServices]
  );

  const handleTemplateSelect = (tpl) => setSelectedTpl(tpl.id);

  /* -------------------------- Batch AI Generate ---------------------------- */
  const generateAll = async () => {
    setError('');
    if (!organizationId || !campaignType || !selectedTpl || selectedServices.length === 0) {
      setError('Lütfen bir şablon ve en az bir hizmet seçin.');
      return;
    }

    setLoadingAi(true);
    try {
      const res = await fetch(BATCH_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateCampaignSet',
          campaignType,
          organizationId,
          templateId: selectedTpl,
          services: selectedServices.map(id => ({
            id,
            intent: intents[id] || ''
          }))
        })
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(`${res.status} ${JSON.stringify(errBody)}`);
      }
      const data = await res.json();
      const shared = data.sharedPatch || {};
      const items  = Array.isArray(data.items) ? data.items : [];

      setSharedPatch(shared);

      const sp = {};
      items.forEach(it => { sp[it.serviceId] = it.patch || {}; });
      setServicePatches(sp);

      // compile + preview
      const previewsLocal = {};
      for (const s of chosenServices) {
        const baseMap   = await buildPlaceholderMapFirebase(organizationId, s.id);
        const aiCombined = { ...(shared || {}), ...(sp[s.id] || {}) };
        const blocks    = compileTemplate(selectedTpl, { ...baseMap, ...aiCombined });
        previewsLocal[s.id] = blocksToHtml(blocks);
      }
      setPreviews(previewsLocal);
      setActivePreview(selectedServices[0]);

    } catch (err) {
      console.error('AI batch error:', err);
      setError('İçerik üretilemedi. Lütfen tekrar deneyin.');
    } finally {
      setLoadingAi(false);
    }
  };

  /* -------------------------------- Kaydet --------------------------------- */
  const saveAll = async () => {
    setError('');
    if (!organizationId || !campaignType || !selectedTpl) {
      setError('Eksik bilgi: organizationId / campaignType / template.');
      return;
    }
    if (Object.keys(previews).length === 0) {
      setError('Kaydedilecek önizleme bulunamadı. Önce içerik üretin.');
      return;
    }

    setSaving(true);
    try {
      for (const s of chosenServices) {
        const finalHtml = previews[s.id] || '';
        if (!finalHtml) continue;

        const serviceName = s.name || s.id;

        const ref = doc(
          db,
          'organizations', organizationId,
          'mailTemplates', campaignType,
          'services', s.id
        );

        await setDoc(ref, {
          serviceName,
          templateId: selectedTpl,
          finalHtml,
          aiSharedPatch: sharedPatch || {},
          aiServicePatch: servicePatches[s.id] || {},
          hasShared: true,
          updatedAt: serverTimestamp(),
          status: 'draft',
          lastSentAt: null,
          scheduledAt: null
        }, { merge: true });
      }
    } catch (err) {
      console.error('Kaydetme hatası:', err);
      setError('Kayıt sırasında hata oluştu.');
      setSaving(false);
      return;
    }
    setSaving(false);
    onClose?.();
  };

  /* --------------------------------- UI parçaları -------------------------- */
  const TemplateCard = ({ template }) => {
    const chosen = selectedTpl === template.id;
    const base   = 'relative border-2 rounded-xl p-4 transition cursor-pointer';
    const sel    = chosen
      ? 'border-[#133E87] bg-[#133E87]/5'
      : 'border-[#608BC1]/30 hover:border-[#608BC1]';

    return (
      <div className={`${base} ${sel}`} onClick={() => handleTemplateSelect(template)}>
        <div className="w-full aspect-[3/4] bg-[#608BC1]/10 border border-[#608BC1]/20 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
          {template.thumbnail
            ? <img src={template.thumbnail} alt={template.name} className="object-cover w-full h-full" />
            : <span className="text-[#608BC1] text-sm">Mail Şablonu</span>}
        </div>
        <div className="text-sm font-medium text-center text-[#133E87] truncate">
          {template.name}
        </div>
        {chosen && (
          <div className="absolute top-3 right-3 w-5 h-5 bg-[#133E87] rounded-full flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </div>
        )}
      </div>
    );
  };

  const renderPreviewTabs = () => {
    if (Object.keys(previews).length === 0) {
      return (
        <div className="h-full flex items-center justify-center text-[#608BC1] text-sm">
          Henüz önizleme yok. AI ile üretin.
        </div>
      );
    }

    return (
      <div className="h-full flex flex-col">
        <div className="flex gap-2 overflow-x-auto p-2 border-b border-[#608BC1]/20">
          {chosenServices.map((s) => (
            <button
              key={s.id}
              onClick={() => setActivePreview(s.id)}
              className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                activePreview === s.id
                  ? 'bg-[#133E87] text-white'
                  : 'bg-[#608BC1]/10 text-[#133E87] hover:bg-[#608BC1]/20'
              }`}
            >
              {s.name || s.id}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-auto bg-white">
          <div className="max-w-[680px] mx-auto">
            <div
              className="min-h-[400px]"
              dangerouslySetInnerHTML={{ __html: previews[activePreview] || '' }}
            />
          </div>
        </div>
      </div>
    );
  };

  /* ------------------------------------ Render ----------------------------- */
  return (
    <div className="fixed inset-0 bg-[#133E87]/60 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="w-full h-full flex items-center justify-center p-4">
        <div className="bg-[#F3F3E0] rounded-2xl w-full max-w-7xl max-h-[95vh] overflow-hidden shadow-2xl border-2 border-[#608BC1]/30 animate-[scaleIn_0.3s_ease-in-out]">

          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#608BC1]/20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${CURRENT.color}20` }}>
                <IconCmp className="w-6 h-6" style={{ color: CURRENT.color }} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#133E87]">
                  {CURRENT.name} Kampanyası
                </h2>
                <p className="text-sm text-[#608BC1]">Şablon seç, hizmetleri belirle, AI ile üret ve kaydet</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl text-[#608BC1] hover:text-[#133E87] hover:bg-[#608BC1]/10">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="grid grid-cols-12 h-[calc(95vh-120px)]">
            {/* Sol panel */}
            <div className="col-span-4 border-r border-[#608BC1]/20 flex flex-col min-h-0">
              <div className="p-6 overflow-auto">
                {/* Hizmet seçimi */}
                <h3 className="text-lg font-semibold text-[#133E87] mb-4">Hizmetleri Seç</h3>

                <div className="relative mb-4">
                  <div className="relative">
                    <div className="flex items-center gap-2 text-xs text-[#608BC1] mb-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Her seçilen hizmet için 150 karakterlik niyet girebilirsiniz (opsiyonel).</span>
                    </div>
                  </div>
                </div>

                {loadingSrv ? (
                  <div className="text-[#608BC1] text-sm">Hizmetler yükleniyor…</div>
                ) : services.length === 0 ? (
                  <div className="text-[#608BC1] text-sm">Hizmet bulunamadı.</div>
                ) : (
                  <div className="space-y-3">
                    {services.map((s) => {
                      const checked = selectedServices.includes(s.id);
                      return (
                        <div key={s.id} className="border border-[#608BC1]/30 rounded-xl">
                          <label className="flex items-center gap-3 p-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(s.id)}
                              className="w-4 h-4 accent-[#133E87]"
                            />
                            <span className="text-sm text-[#133E87] font-medium">{s.name}</span>
                          </label>

                          {checked && (
                            <div className="px-3 pb-3">
                              <textarea
                                placeholder="Bu hizmet için vurgulamak istediğiniz kısa niyet (opsiyonel, 150 karakter)…"
                                value={intents[s.id] || ''}
                                onChange={(e) => setIntent(s.id, e.target.value)}
                                maxLength={150}
                                className="w-full text-sm p-3 rounded-lg border-2 border-[#608BC1]/30 bg-white text-[#133E87] focus:border-[#133E87] outline-none"
                                rows={2}
                              />
                              <div className="flex justify-end text-xs text-[#608BC1] mt-1">
                                {(intents[s.id]?.length || 0)}/150
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Şablon seçimi */}
                <h3 className="text-lg font-semibold text-[#133E87] mt-8 mb-4">E‑mail Şablonu</h3>
                <div className="grid grid-cols-1 gap-3">
                  {emailTemplates.map((tpl) => (
                    <TemplateCard key={tpl.id} template={tpl} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sağ panel */}
            <div className="col-span-8 flex flex-col min-h-0">
              {/* Üst aksiyonlar */}
              <div className="p-4 border-b border-[#608BC1]/20 flex items-center gap-3">
                <button
                  onClick={generateAll}
                  disabled={loadingAi || !selectedTpl || selectedServices.length === 0}
                  className="px-4 py-2 bg-[#133E87] text-white rounded-xl flex items-center gap-2 hover:bg-[#608BC1] disabled:opacity-50"
                >
                  {loadingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  AI ile Üret
                </button>

                <button
                  onClick={saveAll}
                  disabled={saving || Object.keys(previews).length === 0}
                  className="px-4 py-2 bg-[#22c55e] text-white rounded-xl flex items-center gap-2 hover:opacity-90 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Kaydet
                </button>

                <button
                  onClick={() => setPreviews({})}
                  className="ml-auto px-3 py-2 rounded-lg border border-[#608BC1]/30 text-[#133E87] hover:bg-[#608BC1]/10"
                  title="Önizlemeleri temizle"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Hata mesajı */}
              {error && (
                <div className="px-4 py-2 text-red-700 bg-red-50 border-b border-red-200 text-sm">
                  {error}
                </div>
              )}

              {/* Önizleme alanı */}
              <div className="flex-1 overflow-hidden">
                {renderPreviewTabs()}
              </div>

              {/* Alt bar: bilgi */}
              <div className="p-3 border-t border-[#608BC1]/20 text-xs text-[#608BC1] flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Üretilen içerikler otomatik olarak “hizmete özel ilk section + ortak diğer hizmetler” yapısıyla oluşturulur.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
