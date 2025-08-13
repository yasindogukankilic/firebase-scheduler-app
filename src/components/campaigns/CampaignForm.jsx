// src/components/CampaignForm.jsx

import { useState, useEffect } from 'react';
import {
  collection,
  query,
  getDocs,
  addDoc,
  Timestamp,
  updateDoc
} from 'firebase/firestore';
import { db } from '../../firebase';
import { useOrganization } from '../../contexts/OrganizationContext';
import { Sparkles, Check, ChevronDown, Plus, Minus, Users } from 'lucide-react';

/* UI */
import InputGroup from '../../components/ui/InputGroup';
import Button     from '../../components/ui/Button';
import Modal      from '../../components/ui/Modal';

/* Builder */
import EditableEmailBuilder from '../../pages/EditableEmailBuilder.jsx';

/* Loader Component */
import Loader from '../../pages/Loader.jsx';

/* ❗️ Yeni template sistemi */
import { getTemplateMeta } from '../../emailTemplates/templateLoader';

const CampaignForm = ({ onNext }) => {
  const { organizationId } = useOrganization();

  /* ---------------- STATE ---------------- */
  const [campaignName,     setCampaignName]     = useState('');
  const [selectedEvent,    setSelectedEvent]    = useState('');
  const [recipientCount,   setRecipientCount]   = useState(100);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const [previewTemplate,  setPreviewTemplate]  = useState(null);
  const [showPreview,      setShowPreview]      = useState(false);

  const [events,           setEvents]           = useState([]);
  const [showEditor,       setShowEditor]       = useState(false);
  const [newCampaignId,    setNewCampaignId]    = useState(null);
  const [useAiContent,     setUseAiContent]     = useState(false);
  const [loadingAi,        setLoadingAi]        = useState(false);
  function stripBraces(value) {
  if (typeof value !== 'string') return value;
  return value
    .replace(/^\{\{\s*/, '')   // Başta "{{"
    .replace(/\s*\}\}$/, '');  // Sonda "}}"
}


  // 🔴 AI içeriğini tutacak state
  const [aiPatch,          setAiPatch]          = useState({});

  /* ----- Tüm şablon meta'sı (build-time JSON) ---- */
  const emailTemplates = getTemplateMeta();   // [{ id, name, category, … }]

  /* --------- Etkinlikleri çek --------- */
  useEffect(() => {
    if (!organizationId) return;
    (async () => {
      try {
        const q  = query(collection(db, 'organizations', organizationId, 'events'));
        const ss = await getDocs(q);
        const fetched = ss.docs.map(d => ({ id: d.id, ...d.data() }));
        console.log("📥 Etkinlikler yüklendi:", fetched);
        setEvents(fetched);
      } catch (fetchErr) {
        console.error("⚠️ Etkinlikleri çekerken hata:", fetchErr);
      }
    })();
  }, [organizationId]);

  /* ---------------- Handlers ---------------- */
  const handleTemplateSelect  = (tpl) => {
    console.log("🎨 Şablon seçildi:", tpl.id);
    setSelectedTemplate(tpl.id);
  };
  const handleTemplatePreview = (tpl) => {
    console.log("🔍 Ön izleme için şablon:", tpl.id);
    setPreviewTemplate(tpl);
    setShowPreview(true);
  };

  const handleCreateCampaign = async () => {
    console.log("🔔 handleCreateCampaign tetiklendi");
    console.log("🔍 organizationId:", organizationId);
    console.log("🔍 selectedEvent:", selectedEvent);
    console.log("🔍 selectedTemplate:", selectedTemplate);
    console.log("🔍 campaignName:", campaignName);
    console.log("🔍 recipientCount:", recipientCount);

    // Eğer temel bilgiler eksikse işlemi durdur
    if (!organizationId || !selectedEvent || !selectedTemplate) {
      console.warn("⚠️ Kampanya oluşturma: organizationId, selectedEvent veya selectedTemplate eksik.");
      return;
    }

    const eventData    = events.find(e => e.id === selectedEvent);
    const templateData = emailTemplates.find(t => t.id === selectedTemplate);

    // Debug: eventData ve templateData'nın varlığını kontrol et
    console.log("🔍 Seçilen Etkinlik Detayı:", eventData);
    console.log("🔍 Seçilen Şablon Detayı:", templateData);

    try {
      // 1) Firestore'a kampanya dokümanı ekle
      const campaignPayload = {
        name: campaignName,
        type: 'standard',
        senderEmail: 'info@ubicraft.org',
        eventId: selectedEvent,
        eventName: eventData?.name || '',
        templateId: templateData.id,
        templateName: templateData.name,
        recipients: Number(recipientCount),
        status: 'not_started',
        deliveredCount: 0,
        createdAt: Timestamp.now(),
        sentDate: null,
        stats: { openRate: 0, clickRate: 0 },
      };
      console.log("📝 Firestore'a eklenecek kampanya verisi:", JSON.stringify(campaignPayload));

      const ref = await addDoc(
        collection(db, 'organizations', organizationId, 'mailCampaigns'),
        campaignPayload
      );
      console.log("✅ Firestore kampanya belgesi oluşturuldu. ID:", ref.id);

      // 2) AI içeriği ekleme seçilmişse fonksiyon çağır
      if (useAiContent) {
        setLoadingAi(true);

        // Gönderilecek payload'u logla
        const functionPayload = {
          templateId: selectedTemplate,
          organizationId,
          eventId: selectedEvent,
        };
        console.log("🚀 HTTP onRequest ile gönderilen payload:", functionPayload);

        try {
          const response = await fetch(
            "https://us-central1-ubilet.cloudfunctions.net/generateAiContent",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(functionPayload),
            }
          );

          if (!response.ok) {
            // 400, 403, 500 gibi bir durumla karşılaşıldı
            const errorBody = await response.json().catch(() => ({}));
            console.error("❌ Fonksiyon hata döndü:", response.status, errorBody);
            setLoadingAi(false);
            return;
          }

          const data = await response.json();
          console.log("🤖 HTTP onRequest'dan dönen aiContent:", data.aiContent);

          // Firestore dokümanını AI içeriğiyle güncelle
          await updateDoc(ref, {
            aiContent: data.aiContent,
          });
          console.log("✅ Firestore kampanya belgesine aiContent eklendi.");

          const cleaned = {};
          Object.entries(data.aiContent).forEach(([k, v]) => {
            // k hâlâ "AI_TITLE" gibi; biz compileTemplate'in ihtiyaç duyduğu
            // formatta key'in süslü halini kullanacağız: "{{AI_TITLE}}"
            // Value'daki varsayılan süslü parantezleri temizleyelim:
            cleaned[`{{${k}}}`] = stripBraces(v);
          });
          setAiPatch(cleaned);
        } catch (httpErr) {
          console.error("❌ fetch onRequest çağrısında hata:", httpErr);
        } finally {
          setLoadingAi(false);
        }
      }

      // 3) Sonraki adıma geçmek için state'i güncelle
      setNewCampaignId(ref.id);
      setShowEditor(true);
    } catch (err) {
      // Hatanın kodunu ve mesajını loglayalım:
      console.error('❌ Kampanya oluşturulamadı ➜', {
        code: err.code,
        message: err.message,
        details: err.details || err, // varsa ek detay
      });
      setLoadingAi(false);
    }
  };

  /* ----------------- UI Bileşenleri ----------------- */
  const TemplateCard = ({ template }) => {
    const [hover, setHover] = useState(false);

    return (
      <div
        className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
          selectedTemplate === template.id
            ? 'border-red-500 bg-red-500/10'
            : 'border-gray-700 hover:border-gray-600'
        }`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="w-full aspect-[3/4] bg-red-900/20 border border-red-800/30 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
          {template.thumbnail ? (
            <img
              src={template.thumbnail}
              alt={template.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <span className="text-red-300/70 text-sm">Mail Şablonu</span>
          )}
        </div>

        <div className="text-white text-sm font-medium text-center truncate">
          {template.name}
        </div>

        {hover && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center gap-2">
            <Button
              variant="primary"
              size="xs"
              onClick={() => handleTemplateSelect(template)}
            >
              Seç
            </Button>
            <Button
              variant="secondary"
              size="xs"
              onClick={() => handleTemplatePreview(template)}
            >
              Önizle
            </Button>
          </div>
        )}

        {selectedTemplate === template.id && (
          <div className="absolute top-3 right-3 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>
    );
  };

  /* -------------- Builder ekranı -------------- */
  if (showEditor && selectedTemplate && newCampaignId && selectedEvent) {
    return (
      <EditableEmailBuilder
        templateId={selectedTemplate}
        campaignId={newCampaignId}
        eventId={selectedEvent}
        aiPatch={aiPatch}    // 🔴 AI içeriğini builder'a prop olarak geçiyoruz
        onSave={onNext}
      />
    );
  }

  /* -------------- LOADER ekranı (AI yüklenirken) -------------- */
  if (loadingAi) {
    return (
      <div className="fixed inset-0 bg-black z-[9999] flex flex-col justify-center items-center">
        <Loader />
      </div>
    );
  }

  /* -------------- FORM ekranı -------------- */
  return (
    <div className="min-h-screen bg-black p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Ana Container - Birleşik Tasarım */}
        <div className="bg-[#1a1a1a] hover:bg-[#222222] transition-colors duration-200 rounded-2xl border border-gray-600 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* -------- Sol Taraf: Kampanya Bilgileri -------- */}
            <div className="p-6 border-r border-gray-600">
              <h2 className="text-xl font-semibold text-white mb-6">
                Kampanya Bilgileri
              </h2>

              <div className="space-y-6">
                <InputGroup
                  id="campaignName"
                  label="Mail Kampanyası İsmi"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="Örn: Yaz Konseri Duyurusu"
                />

                {/* Etkinlik seçimi */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Etkinlik Seçimi
                  </label>
                  <div className="relative">
                    <select
                      className="w-full px-4 py-3 bg-[#111111] border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600/50 focus:border-red-600/50 hover:bg-[#181818] transition-all duration-200 appearance-none cursor-pointer"
                      value={selectedEvent}
                      onChange={(e) => {
                        console.log("📥 Etkinlik seçimi değişti:", e.target.value);
                        setSelectedEvent(e.target.value);
                      }}
                    >
                      <option value="" disabled>
                        Etkinlik seçin…
                      </option>
                      {events.map((ev) => (
                        <option key={ev.id} value={ev.id}>
                          {ev.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Alıcı sayısı */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Users className="inline w-4 h-4 mr-1" />
                    Alıcı Sayısı
                  </label>
                  
                  {/* Manuel Ayarlama */}
                  <div className="bg-[#111111] border border-gray-700 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Manuel Ayarlama</span>
                      <span className="text-sm font-medium text-white">
                        {recipientCount.toLocaleString('tr-TR')} kişi
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {/* -100 Butonu */}
                      <button
                        type="button"
                        onClick={() => setRecipientCount(Math.max(100, recipientCount - 100))}
                        disabled={recipientCount <= 100}
                        className="flex items-center justify-center w-10 h-10 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 text-white rounded-lg transition-all duration-200"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      
                      {/* Input */}
                      <input
                        type="number"
                        min="100"
                        max="1000000"
                        step="100"
                        value={recipientCount}
                        onChange={(e) => {
                          const value = Math.max(100, parseInt(e.target.value) || 100);
                          setRecipientCount(value);
                        }}
                        className="flex-1 px-3 py-2 bg-[#1a1a1a] border border-gray-600 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-red-600/50 focus:border-red-600/50"
                      />
                      
                      {/* +100 Butonu */}
                      <button
                        type="button"
                        onClick={() => setRecipientCount(recipientCount + 100)}
                        className="flex items-center justify-center w-10 h-10 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-200"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Range Slider */}
                    <div className="mt-3">
                      <input
                        type="range"
                        min="100"
                        max="50000"
                        step="100"
                        value={recipientCount}
                        onChange={(e) => setRecipientCount(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #dc2626 0%, #dc2626 ${((recipientCount - 100) / 49900) * 100}%, #374151 ${((recipientCount - 100) / 49900) * 100}%, #374151 100%)`
                        }}
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>100</span>
                        <span>50,000</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gönderici */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Gönderici Mail
                  </label>
                  <div className="w-full px-4 py-3 bg-[#111111] text-gray-400 rounded-xl border border-gray-700">
                    info@ubicraft.org
                  </div>
                </div>

                {/* AI İçerik Seçimi - Özel Container */}
                <div className="relative">
                  <div 
                    className={`relative rounded-xl p-4 border-2 transition-all duration-300 cursor-pointer ${
                      useAiContent 
                        ? 'border-red-500 bg-gradient-to-r from-red-500/10 to-pink-500/10' 
                        : 'border-gray-600 hover:border-red-400'
                    }`}
                    onClick={() => setUseAiContent(!useAiContent)}
                  >
                    {/* Arka plan efekti */}
                    <div className={`absolute inset-0 rounded-xl transition-opacity duration-300 ${
                      useAiContent ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 rounded-xl"></div>
                      <div className="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                    </div>
                    
                    <div className="relative flex items-center space-x-4">
                      {/* Custom Checkbox */}
                      <div className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
                        useAiContent 
                          ? 'border-red-500 bg-red-500' 
                          : 'border-gray-600 hover:border-red-400'
                      }`}>
                        {useAiContent && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      
                      {/* İkon ve Metin */}
                      <div className="flex items-center space-x-3 flex-1">
                        <div className={`p-2 rounded-lg transition-all duration-300 ${
                          useAiContent 
                            ? 'bg-red-500/20' 
                            : 'bg-gray-700 group-hover:bg-red-500/10'
                        }`}>
                          <Sparkles className={`w-5 h-5 transition-colors duration-300 ${
                            useAiContent ? 'text-red-400' : 'text-gray-400'
                          }`} />
                        </div>
                        
                        <div>
                          <p className={`font-medium transition-colors duration-300 ${
                            useAiContent ? 'text-white' : 'text-gray-300'
                          }`}>
                            Yapay Zeka ile Mail Oluştur
                          </p>
                          <p className="text-xs text-gray-500">
                            AI, etkinlik detaylarınıza uygun özel içerik oluşturacak
                          </p>
                        </div>
                      </div>
                      
                      {/* Sağ taraf gösterge */}
                      <div className={`flex-shrink-0 transition-transform duration-300 ${
                        useAiContent ? 'scale-110' : 'scale-100'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          useAiContent ? 'bg-red-400' : 'bg-gray-600'
                        }`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* -------- Sağ Taraf: Şablon Listesi -------- */}
            <div className="p-6">
              <h2 className="text-xl font-semibold text-white mb-3">
                Mail Şablonu Seçin
              </h2>
              
              {/* Bilgilendirme metni */}
              <div className="mb-6 p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400 leading-relaxed">
                  Organizasyonunuz kullanmak istediğiniz şablondan farklı bir alanda faaliyet gösterse de dilediğiniz şablonu kullanabilirsiniz.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto mb-6">
                {emailTemplates.map((tpl) => (
                  <TemplateCard key={tpl.id} template={tpl} />
                ))}
              </div>

              {/* Action Button - Şablon seçimi altına taşındı */}
              <div className="pt-4 border-t border-gray-600">
                <Button
                  variant="primary"
                  onClick={handleCreateCampaign}
                  disabled={
                    !campaignName ||
                    !selectedEvent ||
                    !recipientCount ||
                    !selectedTemplate ||
                    loadingAi
                  }
                  className="w-full"
                >
                  Şablonu Düzenle
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* -------- Ön izleme Modal -------- */}  
      {showPreview && previewTemplate && (
        <Modal
          title={`${previewTemplate.name} - Ön izleme`}
          onClose={() => setShowPreview(false)}
        >
          <div className="text-center p-4 text-sm text-gray-300">
            <p>Bu alanda statik bir mini-preview gösterebilirsiniz 🔍</p>
            <p className="mt-2 italic">(henüz uygulanmadı)</p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CampaignForm;