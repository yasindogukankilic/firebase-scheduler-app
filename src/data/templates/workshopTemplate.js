// Workshop Eğitimi Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const workshopEgitimiTemplate = [
  {
    name: "Workshop - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
        <tr><td style="padding:30px 50px;text-align:center;border-bottom:2px solid #6c5ce7">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="90" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="1.8">
        </td></tr>
      </table>
    `
  },
  {
    name: "Workshop - Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f8f9ff;width:100%">
        <tr><td style="padding:60px 50px;text-align:center">
          <!-- AI TOOL: Workshop Sloganı -->
          <h4 contenteditable="true" style="color:#6c5ce7;font-size:16px;font-weight:600;margin:0 0 15px;letter-spacing:2px">{{AI_WORKSHOP_SLOGAN}}</h4>
          <!-- AI TOOL: Ana Workshop Başlığı -->
          <h1 contenteditable="true" style="font-size:36px;line-height:1.3;font-weight:800;margin:0 0 25px;color:#2d3748">{{AI_WORKSHOP_TITLE}}</h1>
          <!-- AI TOOL: Workshop Açıklaması -->
          <p contenteditable="true" style="font-size:18px;line-height:1.7;color:#4a5568;margin:0 0 40px;max-width:500px;margin-left:auto;margin-right:auto">
            {{AI_WORKSHOP_DESCRIPTION}}
          </p>
          <!-- FIREBASE: Kayıt URL -->
          <a href="{{WORKSHOP_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#6c5ce7;color:#fff;font-size:16px;font-weight:600;padding:16px 32px;text-decoration:none;border-radius:8px;box-shadow:0 4px 12px rgba(108,92,231,0.3)">{{AI_REGISTRATION_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Workshop - Program",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
        <tr><td style="padding:50px 50px">
          <!-- AI TOOL: Program Başlığı -->
          <h2 contenteditable="true" style="text-align:center;font-size:28px;color:#2d3748;margin:0 0 40px;font-weight:700">{{AI_PROGRAM_TITLE}}</h2>
          <table style="width:100%;border-collapse:separate;border-spacing:0 15px">
            <tr>
              <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
                <!-- AI TOOL: Birinci Oturum -->
                <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">{{AI_SESSION_1_TIME}} | {{AI_SESSION_1_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">{{AI_SESSION_1_DESC}}</p>
              </td>
            </tr>
            <tr>
              <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
                <!-- AI TOOL: İkinci Oturum -->
                <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">{{AI_SESSION_2_TIME}} | {{AI_SESSION_2_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">{{AI_SESSION_2_DESC}}</p>
              </td>
            </tr>
            <tr>
              <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
                <!-- AI TOOL: Üçüncü Oturum -->
                <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">{{AI_SESSION_3_TIME}} | {{AI_SESSION_3_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">{{AI_SESSION_3_DESC}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Workshop - Eğitmen",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#6c5ce7;color:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Eğitmen Fotoğrafı -->
          <img src="{{AI_INSTRUCTOR_PHOTO}}" width="80" alt="{{INSTRUCTOR_NAME}}" class="editable-img" data-aspect-ratio="1">
          <!-- FIREBASE: Eğitmen Adı -->
          <h3 contenteditable="true" style="font-size:24px;margin:20px 0 10px;font-weight:700">{{INSTRUCTOR_NAME}}</h3>
          <!-- FIREBASE: Eğitmen Ünvanı -->
          <h4 contenteditable="true" style="font-size:16px;margin:0 0 20px;color:#e2e8f0;font-weight:400">{{INSTRUCTOR_TITLE}}</h4>
          <!-- AI TOOL: Eğitmen Biyografisi -->
          <p contenteditable="true" style="font-size:16px;line-height:1.6;margin:0;color:#e2e8f0;max-width:400px;margin-left:auto;margin-right:auto">
            {{AI_INSTRUCTOR_BIO}}
          </p>
        </td></tr>
      </table>
    `
  },
  {
    name: "Workshop - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#2d3748;color:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <!-- AI TOOL: Son Çağrı Başlığı -->
          <h3 contenteditable="true" style="font-size:22px;margin:0 0 15px;color:#6c5ce7">{{AI_FINAL_CTA_TITLE}}</h3>
          <!-- AI TOOL: Son Çağrı Açıklaması -->
          <p contenteditable="true" style="font-size:14px;margin:0 0 25px;color:#cbd5e0">{{AI_FINAL_CTA_DESC}}</p>
          <!-- FIREBASE: Kayıt URL -->
          <a href="{{WORKSHOP_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#6c5ce7;color:#fff;font-size:16px;font-weight:600;padding:18px 35px;text-decoration:none;border-radius:8px;margin-bottom:30px">{{AI_FINAL_REGISTRATION_CTA}}</a>
          
          <div style="border-top:1px solid #4a5568;padding-top:25px">
            <!-- FIREBASE: Organizasyon Bilgileri -->
            <p contenteditable="true" style="font-size:12px;margin:0 0 10px;color:#718096">{{ORGANIZATION_NAME}}</p>
            <p contenteditable="true" style="font-size:12px;margin:0 0 15px;color:#718096">{{ORGANIZATION_LOCATION}}</p>
            <!-- FIREBASE: Unsubscribe -->
            <p style="font-size:11px;margin:0;color:#4a5568">
              <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#6c5ce7;text-decoration:underline">Abonelikten çık</a>
            </p>
          </div>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// WORKSHOP EĞİTİMİ PLACEHOLDER'LARI
// ==========================================

const workshopPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Eğitim organizasyonu logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Eğitim organizasyonu adı",
    "{{ORGANIZATION_LOCATION}}": "Organizasyon lokasyonu",
    "{{WORKSHOP_REGISTRATION_URL}}": "Workshop kayıt sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{INSTRUCTOR_NAME}}": "Eğitmen adı soyadı",
    "{{INSTRUCTOR_TITLE}}": "Eğitmen ünvanı/pozisyonu",
    "{{INSTRUCTOR_COMPANY}}": "Eğitmenin çalıştığı şirket",
    "{{WORKSHOP_DATE}}": "Workshop tarihi",
    "{{WORKSHOP_TIME}}": "Workshop saati",
    "{{WORKSHOP_VENUE}}": "Workshop mekanı",
    "{{WORKSHOP_PRICE}}": "Workshop ücreti"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_WORKSHOP_SLOGAN}}": "Workshop sloganı/motto",
    "{{AI_WORKSHOP_TITLE}}": "Ana workshop başlığı",
    "{{AI_WORKSHOP_DESCRIPTION}}": "Workshop açıklaması ve faydaları",
    "{{AI_REGISTRATION_CTA}}": "Kayıt buton metni",
    "{{AI_PROGRAM_TITLE}}": "Program bölümü başlığı",
    "{{AI_SESSION_1_TIME}}": "Birinci oturum saati",
    "{{AI_SESSION_1_TITLE}}": "Birinci oturum başlığı",
    "{{AI_SESSION_1_DESC}}": "Birinci oturum açıklaması",
    "{{AI_SESSION_2_TIME}}": "İkinci oturum saati",
    "{{AI_SESSION_2_TITLE}}": "İkinci oturum başlığı",
    "{{AI_SESSION_2_DESC}}": "İkinci oturum açıklaması",
    "{{AI_SESSION_3_TIME}}": "Üçüncü oturum saati",
    "{{AI_SESSION_3_TITLE}}": "Üçüncü oturum başlığı",
    "{{AI_SESSION_3_DESC}}": "Üçüncü oturum açıklaması",
    "{{AI_INSTRUCTOR_PHOTO}}": "Eğitmen fotoğrafı URL'i",
    "{{AI_INSTRUCTOR_BIO}}": "Eğitmen biyografisi ve deneyimi",
    "{{AI_FINAL_CTA_TITLE}}": "Son çağrı başlığı",
    "{{AI_FINAL_CTA_DESC}}": "Son çağrı açıklaması",
    "{{AI_FINAL_REGISTRATION_CTA}}": "Son kayıt buton metni"
  }
};

// ==========================================
// WORKSHOP EĞİTİMİ DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const workshopDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='50' viewBox='0 0 90 50'%3E%3Crect width='90' height='50' fill='%236c5ce7'/%3E%3Ctext x='45' y='32' text-anchor='middle' fill='white' font-size='14' font-weight='bold'%3EWORKSHOP%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Digital Workshop Academy",
  "{{ORGANIZATION_LOCATION}}": "İzmir, Türkiye",
  "{{WORKSHOP_REGISTRATION_URL}}": "#",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",
  "{{INSTRUCTOR_NAME}}": "Ahmet Yılmaz",
  "{{INSTRUCTOR_TITLE}}": "Senior Digital Marketing Manager",

  // AI default'ları (Türkçe)
  "{{AI_WORKSHOP_SLOGAN}}": "ÖĞREN • UYGULA • GELİŞ",
  "{{AI_WORKSHOP_TITLE}}": "Digital Marketing Workshop",
  "{{AI_WORKSHOP_DESCRIPTION}}": "Günümüzün en önemli becerilerinden birini öğrenin. Uzman eğitmenlerle birlikte pratik uygulamalar yapın.",
  "{{AI_REGISTRATION_CTA}}": "KAYIT OL",
  "{{AI_PROGRAM_TITLE}}": "Workshop Programı",
  "{{AI_SESSION_1_TIME}}": "09:00 - 10:30",
  "{{AI_SESSION_1_TITLE}}": "Temel Kavramlar",
  "{{AI_SESSION_1_DESC}}": "Digital marketing'in temelleri, stratejiler ve güncel trendler",
  "{{AI_SESSION_2_TIME}}": "11:00 - 12:30",
  "{{AI_SESSION_2_TITLE}}": "Pratik Uygulama",
  "{{AI_SESSION_2_DESC}}": "Gerçek projeler üzerinde çalışma ve kampanya oluşturma",
  "{{AI_SESSION_3_TIME}}": "14:00 - 15:30",
  "{{AI_SESSION_3_TITLE}}": "İleri Teknikler",
  "{{AI_SESSION_3_DESC}}": "Analytics, optimizasyon ve ROI ölçümleme yöntemleri",
  "{{AI_INSTRUCTOR_PHOTO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23ffffff'/%3E%3Ctext x='40' y='50' text-anchor='middle' fill='%236c5ce7' font-size='20'%3E👨‍🏫%3C/text%3E%3C/svg%3E",
  "{{AI_INSTRUCTOR_BIO}}": "10+ yıllık deneyim, 500+ başarılı proje ve dünyaca ünlü markaların güvendiği uzman.",
  "{{AI_FINAL_CTA_TITLE}}": "Şimdi Kayıt Ol, Geleceğini Şekillendir!",
  "{{AI_FINAL_CTA_DESC}}": "Erken kayıt indiriminden faydalanmak için acele et.",
  "{{AI_FINAL_REGISTRATION_CTA}}": "HEMEN KAYIT OL"
};

// ==========================================
// WORKSHOP EĞİTİMİ AI DATA ÖRNEKLERİ
// ==========================================

const workshopAiData = {
  "{{AI_WORKSHOP_SLOGAN}}": "CODE • BUILD • DEPLOY",
  "{{AI_WORKSHOP_TITLE}}": "React Development Bootcamp",
  "{{AI_WORKSHOP_DESCRIPTION}}": "Modern web geliştirmenin kalbindeki React'i sıfırdan öğrenin. Hands-on projelerle gerçek dünya deneyimi kazanın.",
  "{{AI_REGISTRATION_CTA}}": "HEMEN BAŞLA",
  "{{AI_PROGRAM_TITLE}}": "Bootcamp Müfredatı",
  "{{AI_SESSION_1_TIME}}": "09:00 - 11:00",
  "{{AI_SESSION_1_TITLE}}": "React Temelleri",
  "{{AI_SESSION_1_DESC}}": "JSX, Components, Props ve State management",
  "{{AI_SESSION_2_TIME}}": "11:30 - 13:30",
  "{{AI_SESSION_2_TITLE}}": "Hooks & Advanced Patterns",
  "{{AI_SESSION_2_DESC}}": "Custom hooks, Context API ve performance optimizasyonu",
  "{{AI_SESSION_3_TIME}}": "14:30 - 16:30",
  "{{AI_SESSION_3_TITLE}}": "Real Project Build",
  "{{AI_SESSION_3_DESC}}": "E-commerce uygulaması geliştirme ve deployment",
  "{{AI_INSTRUCTOR_BIO}}": "Google ve Meta'da 8 yıl frontend development deneyimi. 50+ açık kaynak projeye katkıda bulunmuş senior developer.",
  "{{AI_FINAL_CTA_TITLE}}": "React Developer Olmaya Hazır mısın?",
  "{{AI_FINAL_CTA_DESC}}": "Sınırlı kontenjan! Son 5 yer kaldı.",
  "{{AI_FINAL_REGISTRATION_CTA}}": "DEVELOPER OL"
};

// Alternative examples for different workshop themes
const alternativeWorkshopAiData = {
  design: {
    "{{AI_WORKSHOP_SLOGAN}}": "DESIGN • CREATE • INSPIRE",
    "{{AI_WORKSHOP_TITLE}}": "UI/UX Design Masterclass",
    "{{AI_WORKSHOP_DESCRIPTION}}": "Kullanıcı odaklı tasarım düşüncesiyle modern arayüzler oluşturun. Figma'dan prototiplemelere kadar her şeyi öğrenin.",
    "{{AI_REGISTRATION_CTA}}": "TASARIMCI OL",
    "{{AI_SESSION_1_TITLE}}": "Design Thinking",
    "{{AI_SESSION_2_TITLE}}": "Figma Mastery",
    "{{AI_SESSION_3_TITLE}}": "Prototyping & Testing",
    "{{AI_FINAL_CTA_TITLE}}": "Tasarım Dünyasına Adım At!",
    "{{AI_FINAL_REGISTRATION_CTA}}": "YARATICI OL"
  },
  business: {
    "{{AI_WORKSHOP_SLOGAN}}": "PLAN • EXECUTE • SCALE",
    "{{AI_WORKSHOP_TITLE}}": "Startup Business Workshop",
    "{{AI_WORKSHOP_DESCRIPTION}}": "Girişimcilik yolculuğunuzda ihtiyaç duyacağınız tüm bilgileri edinin. İş planından pitch'e kadar her şey burada.",
    "{{AI_REGISTRATION_CTA}}": "GİRİŞİMCİ OL",
    "{{AI_SESSION_1_TITLE}}": "Business Model Canvas",
    "{{AI_SESSION_2_TITLE}}": "MVP Development",
    "{{AI_SESSION_3_TITLE}}": "Funding & Pitch",
    "{{AI_FINAL_CTA_TITLE}}": "Startup Rüyanı Gerçekleştir!",
    "{{AI_FINAL_REGISTRATION_CTA}}": "BAŞLA ŞİMDİ"
  },
  photography: {
    "{{AI_WORKSHOP_SLOGAN}}": "CAPTURE • EDIT • SHARE",
    "{{AI_WORKSHOP_TITLE}}": "Portrait Photography Workshop",
    "{{AI_WORKSHOP_DESCRIPTION}}": "Profesyonel portre fotoğrafçılığının inceliklerini öğrenin. Işık kurulumundan post-prodüksiyona kadar tüm süreç.",
    "{{AI_REGISTRATION_CTA}}": "FOTOĞRAFÇI OL",
    "{{AI_SESSION_1_TITLE}}": "Lighting Techniques",
    "{{AI_SESSION_2_TITLE}}": "Composition & Posing",
    "{{AI_SESSION_3_TITLE}}": "Post-Production",
    "{{AI_FINAL_CTA_TITLE}}": "Fotoğraf Sanatçısı Olmaya Hazır mısın?",
    "{{AI_FINAL_REGISTRATION_CTA}}": "SANATI YAKALA"
  }
};

export { 
  workshopEgitimiTemplate, 
  workshopPlaceholderDefinitions, 
  workshopDefaultValues,
  workshopAiData,
  alternativeWorkshopAiData
};