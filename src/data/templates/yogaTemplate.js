// Yoga Etkinliği Template - Placeholder'larla
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const yogaEtkinligiTemplate = [
  {
    name: "Yoga - Logo",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" alt="{{ORGANIZATION_NAME}}" width="120" class="editable-img" data-aspect-ratio="2">
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Hero Image",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td>
          <!-- AI TOOL: Hero Görseli -->
          <img src="{{AI_HERO_IMAGE}}" alt="{{AI_HERO_ALT_TEXT}}" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Başlık ve İçerik",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td style="padding:40px 50px">
          <!-- AI TOOL: Kişiselleştirilmiş Selamlama -->
          <h4 contenteditable="true" style="font-size:16px;line-height:137%;font-weight:bold;margin:0 0 6px;color:#292B29">{{AI_PERSONAL_GREETING}}</h4>
          
          <!-- AI TOOL: Ana Başlık -->
          <h1 contenteditable="true" style="font-size:40px;line-height:150%;margin:10px 0 0;color:#292B29">{{AI_TITLE}}</h1>
          
          <!-- AI TOOL: Ana İçerik -->
          <p contenteditable="true" style="font-size:16px;line-height:165%;margin:20px 0;color:#292B29">{{AI_CONTENT_1}}</p>
          
          <!-- FIREBASE: Kayıt Butonu -->
          <a href="{{EVENT_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#292B29;color:#fff;text-decoration:none;border-radius:3px;padding:16px 25px;font-size:16px;letter-spacing:.025em;margin-top:30px">{{AI_CTA_TEXT}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Özellikler Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FAF6F2;width:100%">
        <tr><td style="padding:40px 50px">
          <!-- AI TOOL: Özellikler Başlığı -->
          <h2 contenteditable="true" style="font-size:32px;line-height:125%;margin:0 0 10px;color:#292B29">{{AI_FEATURES_TITLE}}</h2>
        </td></tr>
        <tr><td><div style="border-top:2px solid #292B29;margin:0 50px"></div></td></tr>
      </table>
    `
  },
  {
    name: "Yoga - 3 Özellik",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FAF6F2;width:100%">
        <tr><td style="padding:40px 20px">
          <table style="width:100%">
            <tr>
              <td style="width:33.33%;padding:0 10px;text-align:center;vertical-align:top">
                <!-- AI TOOL: Feature Icon 1 -->
                <img src="{{AI_FEATURE_ICON_1}}" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: Feature 1 -->
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">{{AI_FEATURE_1_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">{{AI_FEATURE_1_DESC}}</p>
              </td>
              <td style="width:33.33%;padding:0 10px;text-align:center;vertical-align:top">
                <!-- AI TOOL: Feature Icon 2 -->
                <img src="{{AI_FEATURE_ICON_2}}" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: Feature 2 -->
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">{{AI_FEATURE_2_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">{{AI_FEATURE_2_DESC}}</p>
              </td>
              <td style="width:33.33%;padding:0 10px;text-align:center;vertical-align:top">
                <!-- AI TOOL: Feature Icon 3 -->
                <img src="{{AI_FEATURE_ICON_3}}" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: Feature 3 -->
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">{{AI_FEATURE_3_TITLE}}</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">{{AI_FEATURE_3_DESC}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - İkinci CTA",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FAF6F2;width:100%">
        <tr><td style="padding:40px 50px">
          <!-- FIREBASE: İkinci Kayıt Butonu -->
          <a href="{{EVENT_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#292B29;color:#fff;text-decoration:none;border-radius:3px;padding:16px 25px;font-size:16px;letter-spacing:.025em">{{AI_CTA_TEXT_2}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#292B29;color:#fff;text-align:center;padding:50px 0;width:100%">
        <tr><td>
          <div style="margin-bottom:25px">
            <!-- FIREBASE: Sosyal Medya Hesapları -->
            <a href="{{ORGANIZATION_FACEBOOK}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%234267B2'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_TWITTER}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23000'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3EX%3C/text%3E%3C/svg%3E" alt="X/Twitter" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_INSTAGRAM}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23E4405F'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1">
            </a>
          </div>
          
          <!-- FIREBASE: Organizasyon Bilgileri -->
          <p contenteditable="true" style="margin:25px 0 12px;font-size:14px;font-weight:bold">{{ORGANIZATION_NAME}}</p>
          <p contenteditable="true" style="margin:0 0 12px;font-size:12px">{{ORGANIZATION_ADDRESS}}</p>
          
          <!-- AI TOOL: Mail Alma Nedeni -->
          <p contenteditable="true" style="margin:0 0 8px;font-size:12px">{{AI_EMAIL_REASON}}</p>
          
          <!-- FIREBASE: Unsubscribe -->
          <p style="margin:0;font-size:12px">
            <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#fff;text-decoration:underline">Abonelikten çık</a>
          </p>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// YOGA TEMPLATE PLACEHOLDER'LARI
// ==========================================

const yogaPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI (Organizasyon verilerinden gelir)
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Organizasyonun logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Organizasyonun adı",
    "{{ORGANIZATION_ADDRESS}}": "Organizasyonun adresi",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_TWITTER}}": "Twitter/X hesap URL'i",
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{EVENT_REGISTRATION_URL}}": "Etkinlik kayıt sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{INSTRUCTOR_NAME}}": "Yoga eğitmeni adı",
    "{{INSTRUCTOR_CERTIFICATION}}": "Eğitmen sertifikaları"
  },

  // AI TOOL PLACEHOLDER'LARI (AI tarafından üretilir)
  ai: {
    "{{AI_PERSONAL_GREETING}}": "Kişiselleştirilmiş selamlama (örnek: 'Sevgili Eda,')",
    "{{AI_TITLE}}": "Ana başlık (örnek: 'Sadece rahatla.')",
    "{{AI_CONTENT_1}}": "Ana içerik paragrafı (yoga'nın faydaları, etkinlik açıklaması)",
    "{{AI_CTA_TEXT}}": "İlk buton metni (örnek: 'Daha fazla bilgi al')",
    "{{AI_CTA_TEXT_2}}": "İkinci buton metni (örnek: 'Hemen yerini ayırt')",
    "{{AI_HERO_IMAGE}}": "Hero görsel URL'i (yoga temalı)",
    "{{AI_HERO_ALT_TEXT}}": "Hero görsel alt metni",
    "{{AI_FEATURES_TITLE}}": "Özellikler başlığı (örnek: 'Neden bizi seçmelisin?')",
    "{{AI_FEATURE_1_TITLE}}": "1. özellik başlığı (örnek: 'Uzman Eğitmenler')",
    "{{AI_FEATURE_1_DESC}}": "1. özellik açıklaması",
    "{{AI_FEATURE_2_TITLE}}": "2. özellik başlığı (örnek: 'Rahat ve Sakin Ortam')",
    "{{AI_FEATURE_2_DESC}}": "2. özellik açıklaması", 
    "{{AI_FEATURE_3_TITLE}}": "3. özellik başlığı (örnek: 'Sadece Yoga Değil, Deneyim')",
    "{{AI_FEATURE_3_DESC}}": "3. özellik açıklaması",
    "{{AI_FEATURE_ICON_1}}": "1. özellik ikonu URL'i",
    "{{AI_FEATURE_ICON_2}}": "2. özellik ikonu URL'i",
    "{{AI_FEATURE_ICON_3}}": "3. özellik ikonu URL'i",
    "{{AI_EMAIL_REASON}}": "Email alma nedeni"
  }
};

// ==========================================
// YOGA TEMPLATE DEFAULT DEĞERLER
// ==========================================

const yogaDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Crect width='120' height='60' fill='%23292B29'/%3E%3Ctext x='60' y='35' text-anchor='middle' fill='white' font-size='14'%3EYOGA LOGO%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Yasin Doğukan Kılıç",
  "{{ORGANIZATION_ADDRESS}}": "İzmir, Konak",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_TWITTER}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{EVENT_REGISTRATION_URL}}": "#",
  "{{UNSUBSCRIBE_URL}}": "#",

  // AI default'ları (mevcut içerik korunur)
  "{{AI_PERSONAL_GREETING}}": "Sevgili Eda,",
  "{{AI_TITLE}}": "Sadece rahatla.",
  "{{AI_CONTENT_1}}": "Şehir hayatının stresinden uzaklaşmak, bedenini dinlemek ve zihnini dinlendirmek ister misin? Bu özel açık hava yoga etkinliğinde nefes teknikleri, temel duruşlar ve rehberli meditasyonla iç huzura yolculuk yapacağız. Hemen yerini ayırt!",
  "{{AI_CTA_TEXT}}": "Daha fazla bilgi al",
  "{{AI_CTA_TEXT_2}}": "Hemen yerini ayırt",
  "{{AI_HERO_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23FAF6F2'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='%23666' font-size='24'%3EYoga Etkinliği%3C/text%3E%3C/svg%3E",
  "{{AI_HERO_ALT_TEXT}}": "Yoga Etkinliği",
  "{{AI_FEATURES_TITLE}}": "Neden bizi seçmelisin?",
  "{{AI_FEATURE_1_TITLE}}": "Uzman Eğitmenler",
  "{{AI_FEATURE_1_DESC}}": "Yılların deneyimine sahip sertifikalı eğitmen kadromuzla doğru rehberliği alırsın.",
  "{{AI_FEATURE_2_TITLE}}": "Rahat ve Sakin Ortam",
  "{{AI_FEATURE_2_DESC}}": "Doğal ışıkla dolu stüdyomuzda bedenin gevşerken zihnin dinlenir.",
  "{{AI_FEATURE_3_TITLE}}": "Sadece Yoga Değil, Deneyim",
  "{{AI_FEATURE_3_DESC}}": "Nefes, meditasyon, topluluk ve içsel huzur bir arada.",
  "{{AI_FEATURE_ICON_1}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E1%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_ICON_2}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E2%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_ICON_3}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E3%3C/text%3E%3C/svg%3E",
  "{{AI_EMAIL_REASON}}": "Bu maili bu organizasyonun daha önceki bir etkinliğine katıldığınız için alıyorsunuz."
};

// ==========================================
// YOGA KULLANIM ÖRNEĞİ
// ==========================================

// AI Tool'dan gelen yoga-specific veriler
const yogaAiData = {
  "{{AI_PERSONAL_GREETING}}": "Sevgili Melis,",
  "{{AI_TITLE}}": "İç Huzurunu Keşfet",
  "{{AI_CONTENT_1}}": "Zihnini dinginleştir, vücudunu güçlendir. Bu özel yoga seansında nefes çalışmaları, esnek hareketler ve meditasyonla kendine zaman ayır.",
  "{{AI_CTA_TEXT}}": "YOGA YOLCULUĞUNA BAŞLA",
  "{{AI_FEATURES_TITLE}}": "Bu seansda neler var?",
  "{{AI_FEATURE_1_TITLE}}": "Nefes Teknikleri",
  "{{AI_FEATURE_1_DESC}}": "Stres azaltıcı ve enerji artırıcı nefes egzersizleri öğren.",
  "{{AI_FEATURE_2_TITLE}}": "Güç ve Esneklik", 
  "{{AI_FEATURE_2_DESC}}": "Tüm vücut kaslarını güçlendiren ve esneklik artıran pozlar.",
  "{{AI_FEATURE_3_TITLE}}": "Meditasyon",
  "{{AI_FEATURE_3_DESC}}": "Zihinsel netlik ve iç huzur için rehberli meditasyon."
};

export { 
  yogaEtkinligiTemplate, 
  yogaPlaceholderDefinitions, 
  yogaDefaultValues,
  yogaAiData
};