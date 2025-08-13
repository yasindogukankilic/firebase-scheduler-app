// Spor Sezonu Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const sporSezonuTemplate = [
  {
    name: "Spor Sezonu - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 0;text-align:center">
          <div style="margin-bottom:25px">
            <!-- FIREBASE: Navigasyon Linkleri -->
            <a href="{{ABOUT_URL}}" class="editable-link" style="text-decoration:none;color:inherit;margin:0 20px">{{AI_NAV_ABOUT}}</a>
            <a href="{{EVENTS_URL}}" class="editable-link" style="text-decoration:none;color:inherit;margin:0 20px">{{AI_NAV_EVENTS}}</a>
          </div>
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="45" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="1" style="margin:25px auto">
          <div style="border-top:1px solid #000;margin-top:30px"></div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Intro",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Selamlama -->
          <h2 contenteditable="true" style="font-size:24px;color:#000;margin-bottom:10px">{{AI_GREETING}}</h2>
          <!-- AI TOOL: Ana Açıklama -->
          <p contenteditable="true" style="font-size:14px;line-height:1.65">{{AI_MAIN_DESCRIPTION}}</p>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Countdown",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 0;text-align:center">
          <!-- AI TOOL: Countdown Görseli -->
          <img src="{{AI_COUNTDOWN_IMAGE}}" alt="{{AI_COUNTDOWN_ALT}}" class="editable-img" data-aspect-ratio="2.13" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Watch Party (Sarı)",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FFF9C4;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Etkinlik 1 Başlığı -->
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">{{AI_EVENT_1_TITLE}}</h2>
          <!-- AI TOOL: Etkinlik 1 Görseli -->
          <img src="{{AI_EVENT_1_IMAGE}}" width="540" alt="{{AI_EVENT_1_ALT}}" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <!-- FIREBASE: Etkinlik 1 Kayıt URL -->
            <a href="{{EVENT_1_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">{{AI_EVENT_1_CTA}}</a>
          </div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Concert (Mavi)",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#B3E5FC;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Etkinlik 2 Başlığı -->
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">{{AI_EVENT_2_TITLE}}</h2>
          <!-- AI TOOL: Etkinlik 2 Görseli -->
          <img src="{{AI_EVENT_2_IMAGE}}" width="540" alt="{{AI_EVENT_2_ALT}}" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <!-- FIREBASE: Etkinlik 2 Kayıt URL -->
            <a href="{{EVENT_2_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">{{AI_EVENT_2_CTA}}</a>
          </div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Tournament (Şeftali)",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FFDAB9;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Etkinlik 3 Başlığı -->
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">{{AI_EVENT_3_TITLE}}</h2>
          <!-- AI TOOL: Etkinlik 3 Görseli -->
          <img src="{{AI_EVENT_3_IMAGE}}" width="540" alt="{{AI_EVENT_3_ALT}}" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <!-- FIREBASE: Etkinlik 3 Kayıt URL -->
            <a href="{{EVENT_3_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">{{AI_EVENT_3_CTA}}</a>
          </div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Grand CTA",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#000;color:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Final Başlık -->
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:10px">{{AI_FINAL_TITLE}}</h2>
          <!-- AI TOOL: Final Açıklama -->
          <p contenteditable="true" style="font-size:14px;line-height:1.65;margin-bottom:30px">{{AI_FINAL_DESCRIPTION}}</p>
          <!-- FIREBASE: Ana Kayıt URL -->
          <a href="{{MAIN_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="background:#FF7A21;display:inline-block;border-radius:24px;border:1px solid #FF7A21;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#fff">{{AI_FINAL_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#000;color:#fff;width:100%">
        <tr><td style="padding:50px 50px">
          <div style="border-top:1px solid #3d3d3d;margin-bottom:30px"></div>
          <div style="display:flex;flex-wrap:wrap;gap:40px">
            <div style="flex:1 1 250px;min-width:250px">
              <!-- FIREBASE: Organizasyon Bilgileri -->
              <h5 contenteditable="true" style="font-size:13px;font-weight:700;margin-bottom:6px">{{ORGANIZATION_NAME}}</h5>
              <p contenteditable="true" style="margin:0">{{ORGANIZATION_ADDRESS}}</p>
              <div style="margin:16px 0">
                <!-- FIREBASE: Sosyal Medya -->
                <a href="{{ORGANIZATION_FACEBOOK}}" style="margin-right:10px">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%234267B2'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" width="18" alt="Facebook" class="editable-img" data-aspect-ratio="1">
                </a>
                <a href="{{ORGANIZATION_TWITTER}}" style="margin-right:10px">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23000'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3EX%3C/text%3E%3C/svg%3E" width="18" alt="X" class="editable-img" data-aspect-ratio="1">
                </a>
                <a href="{{ORGANIZATION_INSTAGRAM}}">
                  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23E4405F'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" width="18" alt="Instagram" class="editable-img" data-aspect-ratio="1">
                </a>
              </div>
            </div>
            <div style="flex:1 1 250px;min-width:250px;font-size:12px;line-height:1.5">
              <!-- AI TOOL: Email Alma Nedeni -->
              <p contenteditable="true" style="margin:0">{{AI_EMAIL_REASON}}</p>
              <!-- FIREBASE: Unsubscribe -->
              <p style="margin:10px 0 0">
                <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#fff;text-decoration:underline">Abonelikten çık</a>
              </p>
            </div>
          </div>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// SPOR SEZONU PLACEHOLDER'LARI
// ==========================================

const sporPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Organizasyonun logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Organizasyonun adı",
    "{{ORGANIZATION_ADDRESS}}": "Organizasyonun adresi",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_TWITTER}}": "Twitter/X hesap URL'i", 
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{ABOUT_URL}}": "Hakkımızda sayfası URL'i",
    "{{EVENTS_URL}}": "Etkinlikler sayfası URL'i",
    "{{EVENT_1_URL}}": "1. etkinlik kayıt URL'i",
    "{{EVENT_2_URL}}": "2. etkinlik kayıt URL'i",
    "{{EVENT_3_URL}}": "3. etkinlik kayıt URL'i",
    "{{MAIN_REGISTRATION_URL}}": "Ana kayıt sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_NAV_ABOUT}}": "Navigasyon 'Hakkımızda' metni",
    "{{AI_NAV_EVENTS}}": "Navigasyon 'Etkinlikler' metni",
    "{{AI_GREETING}}": "Selamlama başlığı",
    "{{AI_MAIN_DESCRIPTION}}": "Ana açıklama paragrafı",
    "{{AI_COUNTDOWN_IMAGE}}": "Countdown görsel URL'i",
    "{{AI_COUNTDOWN_ALT}}": "Countdown görsel alt metni",
    "{{AI_EVENT_1_TITLE}}": "1. etkinlik başlığı",
    "{{AI_EVENT_1_IMAGE}}": "1. etkinlik görsel URL'i",
    "{{AI_EVENT_1_ALT}}": "1. etkinlik görsel alt metni",
    "{{AI_EVENT_1_CTA}}": "1. etkinlik buton metni",
    "{{AI_EVENT_2_TITLE}}": "2. etkinlik başlığı",
    "{{AI_EVENT_2_IMAGE}}": "2. etkinlik görsel URL'i",
    "{{AI_EVENT_2_ALT}}": "2. etkinlik görsel alt metni", 
    "{{AI_EVENT_2_CTA}}": "2. etkinlik buton metni",
    "{{AI_EVENT_3_TITLE}}": "3. etkinlik başlığı",
    "{{AI_EVENT_3_IMAGE}}": "3. etkinlik görsel URL'i",
    "{{AI_EVENT_3_ALT}}": "3. etkinlik görsel alt metni",
    "{{AI_EVENT_3_CTA}}": "3. etkinlik buton metni",
    "{{AI_FINAL_TITLE}}": "Final bölüm başlığı",
    "{{AI_FINAL_DESCRIPTION}}": "Final bölüm açıklaması",
    "{{AI_FINAL_CTA}}": "Ana kayıt buton metni",
    "{{AI_EMAIL_REASON}}": "Email alma nedeni"
  }
};

// ==========================================
// SPOR SEZONU DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const sporDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='45' height='45' viewBox='0 0 45 45'%3E%3Ccircle cx='22.5' cy='22.5' r='22.5' fill='%23000'/%3E%3Ctext x='22.5' y='28' text-anchor='middle' fill='white' font-size='12'%3ELOGO%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Yasin Doğukan Kılıç",
  "{{ORGANIZATION_ADDRESS}}": "İzmir, Karabağlar · Türkiye",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_TWITTER}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{ABOUT_URL}}": "#about",
  "{{EVENTS_URL}}": "#events",
  "{{EVENT_1_URL}}": "#schedule",
  "{{EVENT_2_URL}}": "#schedule", 
  "{{EVENT_3_URL}}": "#schedule",
  "{{MAIN_REGISTRATION_URL}}": "#rsvp",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",

  // AI default'ları (Türkçe)
  "{{AI_NAV_ABOUT}}": "Hakkımızda",
  "{{AI_NAV_EVENTS}}": "Etkinlikler",
  "{{AI_GREETING}}": "Merhaba!",
  "{{AI_MAIN_DESCRIPTION}}": "Unutulmaz bir spor sezonu için bize katılın! Canlı maç izleme partilerinden konserlere, mini turnuvalardan özel etkinliklere kadar herkes için bir şeyler var.",
  "{{AI_COUNTDOWN_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='300' viewBox='0 0 640 300'%3E%3Crect width='640' height='300' fill='%23f0f0f0'/%3E%3Ctext x='320' y='150' text-anchor='middle' fill='%23666' font-size='24'%3ESezon Geri Sayımı%3C/text%3E%3C/svg%3E",
  "{{AI_COUNTDOWN_ALT}}": "Sezon geri sayımı",
  "{{AI_EVENT_1_TITLE}}": "Canlı Maç İzleme Partisi",
  "{{AI_EVENT_1_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3EMaç İzleme%3C/text%3E%3C/svg%3E",
  "{{AI_EVENT_1_ALT}}": "Maç izleme partisi",
  "{{AI_EVENT_1_CTA}}": "Programa Bak",
  "{{AI_EVENT_2_TITLE}}": "Maç Sonrası Canlı Konser",
  "{{AI_EVENT_2_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3EKonser%3C/text%3E%3C/svg%3E",
  "{{AI_EVENT_2_ALT}}": "Canlı konser",
  "{{AI_EVENT_2_CTA}}": "Programa Bak",
  "{{AI_EVENT_3_TITLE}}": "Mini Turnuvalar",
  "{{AI_EVENT_3_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3ETurnuvalar%3C/text%3E%3C/svg%3E",
  "{{AI_EVENT_3_ALT}}": "Mini turnuvalar",
  "{{AI_EVENT_3_CTA}}": "Programa Bak",
  "{{AI_FINAL_TITLE}}": "Eğlenceyi kaçırma!",
  "{{AI_FINAL_DESCRIPTION}}": "Tüm etkinlikleri görüntülemek ve katılım sağlamak için aşağıya tıkla. Bu etkinliği unutulmaz kılalım.",
  "{{AI_FINAL_CTA}}": "Yerimi Ayırt",
  "{{AI_EMAIL_REASON}}": "Bu e-postayı web sitemize kaydolduğunuz veya bizden alışveriş yaptığınız için alıyorsunuz."
};

// ==========================================
// SPOR SEZONU AI DATA ÖRNEKLERİ
// ==========================================

const sporAiData = {
  "{{AI_GREETING}}": "Spor Tutkunları!",
  "{{AI_MAIN_DESCRIPTION}}": "Büyük maçlar, heyecan dolu turnuvalar ve unutulmaz anlar! Bu sezon sadece izleyici olmayın, oyunun bir parçası olun.",
  "{{AI_EVENT_1_TITLE}}": "Dev Ekran Maç Keyfi",
  "{{AI_EVENT_1_CTA}}": "MAÇLARI GÖRÜNTÜLE",
  "{{AI_EVENT_2_TITLE}}": "Victory Concert",
  "{{AI_EVENT_2_CTA}}": "KONSER BİLETİ AL",
  "{{AI_EVENT_3_TITLE}}": "Şampiyonluk Turnuvası",
  "{{AI_EVENT_3_CTA}}": "TURNUVAYA KATIL",
  "{{AI_FINAL_TITLE}}": "Şampiyonlar Ligi Başlıyor!",
  "{{AI_FINAL_DESCRIPTION}}": "En büyük spor etkinliği geliyor. Yerini şimdiden ayırt ve unutulmaz deneyimin parçası ol.",
  "{{AI_FINAL_CTA}}": "HEMEN KAYIT OL"
};

export { 
  sporSezonuTemplate, 
  sporPlaceholderDefinitions, 
  sporDefaultValues,
  sporAiData
};