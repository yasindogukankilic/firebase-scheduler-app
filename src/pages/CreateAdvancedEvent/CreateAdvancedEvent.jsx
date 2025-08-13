import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

import {
  FaImage, FaCalendar, FaCog, FaTicketAlt,
  FaSave, FaTimes, FaCheck
} from 'react-icons/fa';

import EventMediaUploader  from '../../components/CreateAdvancedEvent/EventMediaUploader';
import EventDetailsForm    from '../../components/CreateAdvancedEvent/EventDetailsForm';
import OrganizerSettings   from '../../components/CreateAdvancedEvent/OrganizerSettings';
import EventSeatingForm    from '../../components/CreateAdvancedEvent/EventSeatingForm/EventSeatingForm';

import PageHeader     from '../../components/ui/PageHeader';
import StepIndicator  from '../../components/ui/StepIndicator';
import { useOrganization } from '../../contexts/OrganizationContext';

const CreateAdvancedEvent = () => {
  /* ---------- Router & Context -------------------------------------- */
  const { eventId } = useParams();
  const navigate    = useNavigate();
  const { organizationId: orgId } = useOrganization();

  /* ---------- UI state ---------------------------------------------- */
  const totalSteps = 4;
  const stepIcons = [
    { icon: <FaImage />,     name: 'Medya'        },
    { icon: <FaCalendar />,  name: 'Detaylar'     },
    { icon: <FaCog />,       name: 'Organizatör'  },
    { icon: <FaTicketAlt />, name: 'Bilet'        },
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [saveStatus,  setSaveStatus]  = useState(null);   // null | 'saving' | 'success'
  const [loading,     setLoading]     = useState(true);

  /* ---------- Form state (tek merkez) ------------------------------- */
  const [eventData, setEventData] = useState({
    eventName: '', description: '', category: '',
    location: '', organizerName: '', tags: [],
    buttonType: 'ticket', capacity: '', isPublic: true,
    /* Medya */
    eventIcon:   null,   // {url,type:'image'}
    eventBanner: null,   // {url,type:'image'}
    gallery:     [],     // 🆕 Galeri fotoğrafları
    /* Organizatör */
    branchId: '', branchName: '', instructors: [],
    /* Bilet */
    seatingPlanUrl: '',          // string
    ticketCategories: [],        // [{name,price,capacity,sold,desc}]
    /* Tarih */
    startDate: '', endDate: '',
  });

  /* ---------- Firestore’ dan mevcut veriyi çek ---------------------- */
  useEffect(() => {
    if (!orgId || !eventId) { setLoading(false); return; }

    (async () => {
      try {
        const snap = await getDoc(doc(db, `organizations/${orgId}/events/${eventId}`));
        if (snap.exists()) {
          const d = snap.data();
          setEventData((prev) => ({
            ...prev,
            ...d,
            eventName:   d.eventName || d.name || '',
            eventIcon:   d.icon       ? { url: d.icon,       type: 'image' } : null,
            eventBanner: d.coverPhoto ? { url: d.coverPhoto, type: 'image' } : null,
            seatingPlanUrl: d.seatingPlanUrl || '',
            startDate: d.startDate || '',
            endDate:   d.endDate   || '',
          }));
        }
      } catch (err) {
        console.error('Etkinlik okunamadı:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [orgId, eventId]);

  /* ---------- Alt formlar bu fonksiyon ile günceller ---------------- */
  const updateEventData = (patch) =>
    setEventData((prev) => ({ ...prev, ...patch }));

  /* ---------- Adım bileşenlerini döndür ----------------------------- */
  const commonProps = {
    formData: eventData,
    updateFormData: updateEventData,
    organizationId: orgId,
    eventId,
  };

  const stepComponent = [
    <EventMediaUploader  key="1" {...commonProps} />,
    <EventDetailsForm    key="2" {...commonProps} />,
    <OrganizerSettings   key="3" {...commonProps} />,
    <EventSeatingForm    key="4" {...commonProps} />,
  ][currentStep - 1];

  /* ---------- İptal -------------------------------------------------- */
  const handleCancel = () => {
    if (window.confirm('Etkinlik oluşturmayı iptal etmek istiyor musunuz?'))
      navigate(-1);
  };

/* ---------- Kaydet & Yayınla -------------------------------------- */
const handleSaveAndPublish = async () => {
  setSaveStatus('saving');
const resolveType = (btnType) => {
  switch (btnType) {
    case 'ticket': return 'Ücretli';
    case 'reservation': return 'Rezervasyon';
    case 'online': return 'Online';
    default: return 'Ücretsiz';
  }
};


  try {
    /* 0️⃣  Bilet kategorilerinden özet veriler hazırla ------------- */
    const catList        = eventData.ticketCategories || [];
    const startingPrice  = catList.length
      ? Math.min(...catList.map((c) => Number(c.price) || 0))
      : 0;
    const totalCapacity  = catList.reduce(
      (sum, c) => sum + (Number(c.capacity) || 0),
      0
    );
    const totalSold      = catList.reduce(
      (sum, c) => sum + (Number(c.sold) || 0),
      0
    );

    /* 1️⃣  Organizasyon koleksiyonu için payload -------------------- */
    const payload = {
      /* TEMEL */
      name:        eventData.eventName,
      description: eventData.description,
      category:    eventData.category,
      location:    eventData.location,

      type: resolveType(eventData.buttonType),


      /* ETİKET & MEDYA */
      tags:    eventData.tags,
      icon:    eventData.eventIcon?.url   || '',
      coverPhoto: eventData.eventBanner?.url || '',
      gallery: (eventData.gallery || []).map((g) => ({
        url: g.url,
        type: g.type || 'image',
      })),

      /* ORGANİZATÖR ve ŞUBE */
      branchId:    eventData.branchId,
      branchName:  eventData.branchName,
      instructors: (eventData.instructors || []).map((i) => i.id),

      /* BİLET & OTURMA DÜZENİ */
      seatingPlanUrl:   eventData.seatingPlanUrl,
      ticketCategories: catList,

      /* ÖZET BİLET ALANLARI */
      startingPrice,          // En düşük fiyat
      capacity:      totalCapacity,
      soldTickets:   totalSold,

      /* TAKVİM */
      startDate: eventData.startDate || null,
      endDate:   eventData.endDate   || null,

      /* DURUM */
      status:    'aktif',
      repeatable:false,

      /* ZAMAN DAMGASI */
      updatedAt: new Date().toISOString(),
    };

    /* 2️⃣  Organizasyon verisi al ---------------------------------- */
    const orgRef  = doc(db, `organizations/${orgId}`);
    const orgSnap = await getDoc(orgRef);
    const orgData = orgSnap.exists() ? orgSnap.data() : {};

    /* 3️⃣  Şube verisi al ------------------------------------------ */
    const branchRef  = doc(
      db,
      `organizations/${orgId}/branches/${eventData.branchId}`
    );
    const branchSnap = await getDoc(branchRef);
    const branchData = branchSnap.exists() ? branchSnap.data() : {};

    /* 4️⃣  Eğitmen detaylarını topla ------------------------------- */
    const instructorDocs = await Promise.all(
      (eventData.instructors || []).map((id) =>
        getDoc(doc(db, `organizations/${orgId}/artists/${id}`))
      )
    );
    const instructorData = instructorDocs
      .filter((d) => d.exists())
      .map((d) => {
        const i = d.data();
        return {
          id:           d.id,
          name:         i.name,
          bio:          i.bio          || '',
          profilePhoto: i.profilePhoto?.url || '',
        };
      });

    /* 5️⃣  Sertifika bilgisi (varsa) ------------------------------- */
    const certSnap = await getDoc(
      doc(db, `organizations/${orgId}/certificates/${eventId}`)
    );
    const certificates = certSnap.exists()
      ? [
          {
            title:  certSnap.data().title,
            type:   certSnap.data().type,
            issuer: certSnap.data().issuer,
          },
        ]
      : [];

    /* 6️⃣  Organizasyon alt koleksiyonuna kaydet ------------------- */
    await setDoc(
      doc(db, `organizations/${orgId}/events/${eventId}`),
      payload,
      { merge: true }
    );

    /* 7️⃣  Global events koleksiyonuna kaydet ---------------------- */
    await setDoc(doc(db, `events/${eventId}`), {
      ...payload,                         // ← özet alanlar dâhil
      organizationId:          orgId,
      organizationName:        orgData.name           || '',
      organizationDescription: orgData.description    || '',
      organizationLogo:        orgData.profilePhoto?.url || '',
      organizationCover:       orgData.coverPhoto?.url   || '',
      organizationPhone:       orgData.phone          || '',
      organizationEmail:       orgData.email          || '',
      organizationSocials:     orgData.socials        || {},
      branchAddress:           branchData.address     || '',
      branchLocation:          branchData.location    || null,
      instructorsDetailed:     instructorData,
      certificates,
      createdAt:               new Date().toISOString(),
    });

    setSaveStatus('success');
    setTimeout(() => navigate('/organization/dashboard'), 1500);
  } catch (err) {
    console.error('Yayınlama hatası:', err);
    alert('Yayınlama sırasında bir hata oluştu.');
    setSaveStatus(null);
  }
};

  /* ---------- Yükleniyor ekranı ------------------------------------- */
  if (loading)
    return <div className="text-white text-center py-10">Yükleniyor…</div>;

  /* ---------- UI ---------------------------------------------------- */
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-full mx-auto py-6 px-4">
        <PageHeader title="Etkinlik Oluştur" />

        <div className="bg-black border border-gray-800 rounded-lg flex flex-col min-h-[calc(100vh-120px)]">
          {/* ----- Başlık & Step göstergesi ----------------------------- */}
          <div className="p-5 border-b border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-lg font-semibold">{stepIcons[currentStep - 1].name}</h2>

            <div className="flex items-center gap-4">
              <StepIndicator
                steps={stepIcons}
                currentStep={currentStep}
                onStepClick={setCurrentStep}
              />
              <span className="text-sm text-gray-400 border border-gray-700 px-4 py-1.5 rounded-lg">
                Adım {currentStep}/{totalSteps}
              </span>
            </div>
          </div>

          {/* ----- İçerik ------------------------------------------------ */}
          <div className="flex-1 overflow-auto p-5">
            {stepComponent}
          </div>

          {/* ----- Footer butonları ------------------------------------ */}
          <div className="border-t border-gray-800 p-5 flex justify-between">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 border border-gray-700 hover:border-red-500 rounded-lg"
            >
              <FaTimes /> İptal
            </button>

            <div className="flex gap-3">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep((s) => s - 1)}
                  className="px-4 py-2 border border-gray-700 hover:border-red-500 rounded-lg"
                >
                  Önceki
                </button>
              )}

              {currentStep < totalSteps ? (
                <button
                  onClick={() => setCurrentStep((s) => s + 1)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
                >
                  Sonraki
                </button>
              ) : (
                <button
                  onClick={handleSaveAndPublish}
                  disabled={saveStatus === 'saving'}
                  className={`px-6 py-2 rounded-lg min-w-[180px] flex items-center justify-center ${
                    saveStatus === 'saving'
                      ? 'bg-gray-900 cursor-not-allowed'
                      : saveStatus === 'success'
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {saveStatus === 'saving' && (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"/>
                  )}
                  {saveStatus === 'success' ? <FaCheck className="mr-2" /> : <FaSave className="mr-2" />}
                  {saveStatus === 'success' ? 'Yayınlandı' : 'Kaydet ve Yayınla'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAdvancedEvent;
