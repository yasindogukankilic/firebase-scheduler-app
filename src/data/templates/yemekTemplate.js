// Yemek Festivali Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const yemekFestivaliTemplate = [
  {
    name: "Yemek - Header Logo",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffeaa7;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="100" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="1.67">
          <div style="border-top:3px solid #e17055;margin:30px 100px 0"></div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yemek - Ana Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffeaa7;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Üst Başlık -->
          <h4 contenteditable="true" style="color:#e17055;font-size:18px;font-weight:700;margin:0 0 15px;letter-spacing:3px">{{AI_FESTIVAL_HEADER}}</h4>
          <!-- AI TOOL: Ana Festival Başlığı -->
          <h1 contenteditable="true" style="font-size:42px;line-height:1.2;font-weight:900;margin:0 0 20px;color:#2d3436">{{AI_FESTIVAL_TITLE}}</h1>
          <!-- AI TOOL: Festival Açıklaması -->
          <p contenteditable="true" style="font-size:18px;line-height:1.6;color:#636e72;margin:0 0 35px">
            {{AI_FESTIVAL_DESCRIPTION}}
          </p>
          <!-- FIREBASE: Festival Katılım URL -->
          <a href="{{FESTIVAL_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#e17055;color:#fff;font-size:16px;font-weight:700;padding:18px 35px;text-decoration:none;border-radius:25px;box-shadow:0 4px 15px rgba(225,112,85,0.3)">{{AI_REGISTRATION_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yemek - Hero Image",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffeaa7;width:100%">
        <tr><td>
          <!-- AI TOOL: Festival Hero Görseli -->
          <img src="{{AI_FESTIVAL_HERO_IMAGE}}" alt="{{AI_FESTIVAL_HERO_ALT}}" class="editable-img" data-aspect-ratio="1.78" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Yemek - Özellikler",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fab1a0;width:100%">
        <tr><td style="padding:50px 30px">
          <!-- AI TOOL: Özellikler Başlığı -->
          <h2 contenteditable="true" style="text-align:center;font-size:28px;color:#2d3436;margin:0 0 40px;font-weight:700">{{AI_FEATURES_TITLE}}</h2>
          <table style="width:100%">
            <tr>
              <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
                <!-- AI TOOL: Birinci Özellik İkonu -->
                <img src="{{AI_FEATURE_1_ICON}}" width="50" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: Birinci Özellik Başlığı -->
                <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">{{AI_FEATURE_1_TITLE}}</h3>
                <!-- AI TOOL: Birinci Özellik Açıklaması -->
                <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">{{AI_FEATURE_1_DESC}}</p>
              </td>
              <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
                <!-- AI TOOL: İkinci Özellik İkonu -->
                <img src="{{AI_FEATURE_2_ICON}}" width="50" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: İkinci Özellik Başlığı -->
                <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">{{AI_FEATURE_2_TITLE}}</h3>
                <!-- AI TOOL: İkinci Özellik Açıklaması -->
                <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">{{AI_FEATURE_2_DESC}}</p>
              </td>
              <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
                <!-- AI TOOL: Üçüncü Özellik İkonu -->
                <img src="{{AI_FEATURE_3_ICON}}" width="50" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: Üçüncü Özellik Başlığı -->
                <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">{{AI_FEATURE_3_TITLE}}</h3>
                <!-- AI TOOL: Üçüncü Özellik Açıklaması -->
                <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">{{AI_FEATURE_3_DESC}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yemek - CTA ve Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#2d3436;color:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: CTA Başlığı -->
          <h3 contenteditable="true" style="font-size:24px;margin:0 0 20px;color:#ffeaa7">{{AI_CTA_TITLE}}</h3>
          <!-- AI TOOL: CTA Açıklaması -->
          <p contenteditable="true" style="font-size:16px;line-height:1.6;margin:0 0 30px;color:#ddd">{{AI_CTA_DESCRIPTION}}</p>
          <!-- FIREBASE: Bilet Satış URL -->
          <a href="{{TICKET_PURCHASE_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#e17055;color:#fff;font-size:18px;font-weight:700;padding:20px 40px;text-decoration:none;border-radius:25px;margin-bottom:40px">{{AI_TICKET_CTA}}</a>
          
          <div style="border-top:1px solid #555;padding-top:30px">
            <div style="margin-bottom:20px">
              <!-- FIREBASE: Sosyal Medya Hesapları -->
              <a href="{{ORGANIZATION_FACEBOOK}}" style="margin:0 8px">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23e17055'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1">
              </a>
              <a href="{{ORGANIZATION_INSTAGRAM}}" style="margin:0 8px">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23e17055'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1">
              </a>
            </div>
            <!-- FIREBASE: Organizasyon Bilgileri -->
            <h5 contenteditable="true" style="font-size:14px;font-weight:700;margin:0 0 5px;color:#ffeaa7">{{ORGANIZATION_NAME}}</h5>
            <p contenteditable="true" style="font-size:12px;margin:0;color:#999">{{ORGANIZATION_LOCATION}}</p>
            <!-- FIREBASE: Unsubscribe -->
            <p style="font-size:11px;margin:10px 0 0;color:#666">
              <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#e17055;text-decoration:underline">Abonelikten çık</a>
            </p>
          </div>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// YEMEK FESTİVALİ PLACEHOLDER'LARI
// ==========================================

const yemekPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Yemek festivali organizasyonu logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Festival organizasyonu adı",
    "{{ORGANIZATION_LOCATION}}": "Festival lokasyonu",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{FESTIVAL_REGISTRATION_URL}}": "Festival kayıt/katılım sayfası URL'i",
    "{{TICKET_PURCHASE_URL}}": "Bilet satış sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{EVENT_DATE}}": "Festival tarihi",
    "{{EVENT_TIME}}": "Festival saati",
    "{{EVENT_VENUE}}": "Festival mekanı adı",
    "{{EVENT_LOCATION}}": "Festival adresi"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_FESTIVAL_HEADER}}": "Festival üst başlık metni",
    "{{AI_FESTIVAL_TITLE}}": "Ana festival başlığı",
    "{{AI_FESTIVAL_DESCRIPTION}}": "Festival açıklaması ve atmosfer",
    "{{AI_REGISTRATION_CTA}}": "Kayıt/katılım buton metni",
    "{{AI_FESTIVAL_HERO_IMAGE}}": "Festival hero görsel URL'i",
    "{{AI_FESTIVAL_HERO_ALT}}": "Festival hero görsel alt metni",
    "{{AI_FEATURES_TITLE}}": "Özellikler bölümü ana başlığı",
    "{{AI_FEATURE_1_ICON}}": "Birinci özellik ikon URL'i",
    "{{AI_FEATURE_1_TITLE}}": "Birinci özellik başlığı",
    "{{AI_FEATURE_1_DESC}}": "Birinci özellik açıklaması",
    "{{AI_FEATURE_2_ICON}}": "İkinci özellik ikon URL'i",
    "{{AI_FEATURE_2_TITLE}}": "İkinci özellik başlığı",
    "{{AI_FEATURE_2_DESC}}": "İkinci özellik açıklaması",
    "{{AI_FEATURE_3_ICON}}": "Üçüncü özellik ikon URL'i",
    "{{AI_FEATURE_3_TITLE}}": "Üçüncü özellik başlığı",
    "{{AI_FEATURE_3_DESC}}": "Üçüncü özellik açıklaması",
    "{{AI_CTA_TITLE}}": "Son çağrı başlığı",
    "{{AI_CTA_DESCRIPTION}}": "Son çağrı açıklaması",
    "{{AI_TICKET_CTA}}": "Bilet satış buton metni"
  }
};

// ==========================================
// YEMEK FESTİVALİ DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const yemekDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60' viewBox='0 0 100 60'%3E%3Crect width='100' height='60' fill='%23e17055'/%3E%3Ctext x='50' y='38' text-anchor='middle' fill='white' font-size='16' font-weight='bold'%3EFOOD%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Gastronomi Festivali",
  "{{ORGANIZATION_LOCATION}}": "İzmir, Türkiye",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{FESTIVAL_REGISTRATION_URL}}": "#",
  "{{TICKET_PURCHASE_URL}}": "#",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",

  // AI default'ları (Türkçe)
  "{{AI_FESTIVAL_HEADER}}": "LEZZETİN ZİRVESİ",
  "{{AI_FESTIVAL_TITLE}}": "Gastronomi Festivali",
  "{{AI_FESTIVAL_DESCRIPTION}}": "Şehrin en iyi şeflerinden özel tarifler, canlı yemek gösterileri ve unutulmaz tat deneyimleri bir arada!",
  "{{AI_REGISTRATION_CTA}}": "FESTİVALE KATIL",
  "{{AI_FESTIVAL_HERO_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23fab1a0'/%3E%3Ctext x='320' y='180' text-anchor='middle' fill='%23e17055' font-size='26' font-weight='bold'%3EYemek Festivali%3C/text%3E%3C/svg%3E",
  "{{AI_FESTIVAL_HERO_ALT}}": "Yemek festivali",
  "{{AI_FEATURES_TITLE}}": "Festivalde Neler Var?",
  "{{AI_FEATURE_1_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🍳%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_1_TITLE}}": "Canlı Yemek Şovları",
  "{{AI_FEATURE_1_DESC}}": "Ünlü şeflerden canlı yemek hazırlama gösterileri",
  "{{AI_FEATURE_2_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🍽️%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_2_TITLE}}": "Lezzet Turu",
  "{{AI_FEATURE_2_DESC}}": "50+ farklı mutfaktan özel tatlar keşfedin",
  "{{AI_FEATURE_3_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🏆%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_3_TITLE}}": "Yarışmalar",
  "{{AI_FEATURE_3_DESC}}": "Yemek yarışmaları ve ödüllü etkinlikler",
  "{{AI_CTA_TITLE}}": "Lezzet Yolculuğuna Hazır mısın?",
  "{{AI_CTA_DESCRIPTION}}": "Sınırlı sayıda bilet! Hemen yerini ayırt.",
  "{{AI_TICKET_CTA}}": "BİLETİMİ AL"
};

// ==========================================
// YEMEK FESTİVALİ AI DATA ÖRNEKLERİ
// ==========================================

const yemekAiData = {
  "{{AI_FESTIVAL_HEADER}}": "DÜNYA LEZZETLERİ",
  "{{AI_FESTIVAL_TITLE}}": "İnternational Food Fest",
  "{{AI_FESTIVAL_DESCRIPTION}}": "Dünyanın dört bir yanından otantik lezzetler, geleneksel tarifler ve kültürel gastronomi deneyimi. Her damaktan bir şeyler!",
  "{{AI_REGISTRATION_CTA}}": "DÜNYA TURUNA BAŞLA",
  "{{AI_FEATURES_TITLE}}": "Festival Programı Neler İçeriyor?",
  "{{AI_FEATURE_1_TITLE}}": "🌍 Dünya Mutfakları",
  "{{AI_FEATURE_1_DESC}}": "İtalyan, Japon, Meksikan ve daha fazlası",
  "{{AI_FEATURE_2_TITLE}}": "👨‍🍳 Şef Workshopları",
  "{{AI_FEATURE_2_DESC}}": "Profesyonel şeflerle birlikte yemek yapın",
  "{{AI_FEATURE_3_TITLE}}": "🎪 Kültürel Etkinlikler",
  "{{AI_FEATURE_3_DESC}}": "Müzik, dans ve interaktif sunumlar",
  "{{AI_CTA_TITLE}}": "Dünya Lezzetleri Seni Bekliyor!",
  "{{AI_CTA_DESCRIPTION}}": "Erken kayıt indirimi son günlerinde. Kaçırma!",
  "{{AI_TICKET_CTA}}": "HEMEN KAYIT OL"
};

// Alternative examples for different food festival themes
const alternativeYemekAiData = {
  streetFood: {
    "{{AI_FESTIVAL_HEADER}}": "SOKAK LEZZETLERİ",
    "{{AI_FESTIVAL_TITLE}}": "Street Food Festival",
    "{{AI_FESTIVAL_DESCRIPTION}}": "Sokakların en nefis lezzetleri bir arada! Döner, taco, burger, waffle ve daha binlerce lezzet sokağında buluşuyor.",
    "{{AI_REGISTRATION_CTA}}": "SOKAK TURUNA ÇIK",
    "{{AI_FEATURE_1_TITLE}}": "🚚 Food Truck'lar",
    "{{AI_FEATURE_2_TITLE}}": "🌮 Sokak Atıştırmalıkları",
    "{{AI_FEATURE_3_TITLE}}": "🎵 Sokak Müziği",
    "{{AI_CTA_TITLE}}": "Sokakların Kralı Olmaya Hazır mısın?",
    "{{AI_TICKET_CTA}}": "SOKAĞA İN"
  },
  gourmet: {
    "{{AI_FESTIVAL_HEADER}}": "GOURMET EXPERIENCE",
    "{{AI_FESTIVAL_TITLE}}": "Fine Dining Festival",
    "{{AI_FESTIVAL_DESCRIPTION}}": "Michelin yıldızlı şefler, premium malzemeler ve haute cuisine sanatı. Gastronominin zirvesini deneyimleyin.",
    "{{AI_REGISTRATION_CTA}}": "ELİT DENEYIME KATIL",
    "{{AI_FEATURE_1_TITLE}}": "⭐ Michelin Şefleri",
    "{{AI_FEATURE_2_TITLE}}": "🍷 Wine Pairing",
    "{{AI_FEATURE_3_TITLE}}": "🎭 Exclusive Tasting",
    "{{AI_CTA_TITLE}}": "Gastronominin Zirvesine Çık!",
    "{{AI_TICKET_CTA}}": "REZERVASYON YAP"
  },
  vegan: {
    "{{AI_FESTIVAL_HEADER}}": "YEŞİL LEZZETLER",
    "{{AI_FESTIVAL_TITLE}}": "Vegan Food Fest",
    "{{AI_FESTIVAL_DESCRIPTION}}": "Bitki bazlı beslenmenin en lezzetli hali! Sağlıklı, sürdürülebilir ve tadına doyulmaz vegan alternatifler.",
    "{{AI_REGISTRATION_CTA}}": "YEŞİL DÜNYAYA GEÇ",
    "{{AI_FEATURE_1_TITLE}}": "🌱 Plant-Based Menüler",
    "{{AI_FEATURE_2_TITLE}}": "💚 Sağlık Workshopları",
    "{{AI_FEATURE_3_TITLE}}": "♻️ Sürdürülebilirlik",
    "{{AI_CTA_TITLE}}": "Yeşil Devrimin Parçası Ol!",
    "{{AI_TICKET_CTA}}": "EKO-DOSTÇA KATIL"
  }
};

export { 
  yemekFestivaliTemplate, 
  yemekPlaceholderDefinitions, 
  yemekDefaultValues,
  yemekAiData,
  alternativeYemekAiData
};