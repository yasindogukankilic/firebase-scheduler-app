// Konser Etkinliği Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const konserEtkinligiTemplate = [
  {
    name: "Konser - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#1a1a1a;color:#fff;width:100%">
        <tr><td style="padding:30px 50px;text-align:center">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="80" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="1">
          <!-- AI TOOL: Müzik Organizasyonu Tanıtımı -->
          <h4 contenteditable="true" style="color:#ff6b6b;font-size:14px;font-weight:700;margin:20px 0 0;letter-spacing:2px">{{AI_MUSIC_ORG_INTRO}}</h4>
        </td></tr>
      </table>
    `
  },
  {
    name: "Konser - Ana Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#1a1a1a;color:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- AI TOOL: Ana Konser Başlığı -->
          <h1 contenteditable="true" style="font-size:48px;line-height:1.1;font-weight:900;margin:0 0 20px;color:#fff">{{AI_CONCERT_TITLE}}</h1>
          <!-- AI TOOL: Alt Başlık -->
          <h2 contenteditable="true" style="font-size:24px;line-height:1.3;font-weight:400;margin:0 0 30px;color:#ff6b6b">{{AI_CONCERT_SUBTITLE}}</h2>
          <!-- AI TOOL: Ana Açıklama -->
          <p contenteditable="true" style="font-size:16px;line-height:1.6;color:#ccc;margin:0 0 40px">
            {{AI_CONCERT_DESCRIPTION}}
          </p>
          <!-- FIREBASE: Bilet Satış URL -->
          <a href="{{TICKET_PURCHASE_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#ff6b6b;color:#fff;font-size:18px;font-weight:700;padding:20px 40px;text-decoration:none;border-radius:50px;letter-spacing:1px">{{AI_TICKET_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Konser - Hero Image",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#1a1a1a;width:100%">
        <tr><td>
          <!-- AI TOOL: Konser Sahne Görseli -->
          <img src="{{AI_CONCERT_HERO_IMAGE}}" alt="{{AI_CONCERT_HERO_ALT}}" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Konser - Etkinlik Detayları",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#2a2a2a;color:#fff;width:100%">
        <tr><td style="padding:50px 50px">
          <!-- AI TOOL: Detaylar Başlığı -->
          <h3 contenteditable="true" style="color:#ff6b6b;font-size:24px;font-weight:700;margin:0 0 30px;text-align:center">{{AI_DETAILS_TITLE}}</h3>
          <table style="width:100%">
            <tr>
              <td style="width:50%;padding:20px;background:#333;border-radius:10px;margin-right:10px">
                <!-- AI TOOL: Tarih Başlığı -->
                <h4 contenteditable="true" style="color:#ff6b6b;font-size:16px;font-weight:700;margin:0 0 10px">{{AI_DATE_TITLE}}</h4>
                <!-- FIREBASE: Etkinlik Tarihi ve Saati -->
                <p contenteditable="true" style="font-size:14px;color:#ccc;margin:0">{{EVENT_DATE}}<br>{{EVENT_TIME}}</p>
              </td>
              <td style="width:50%;padding:20px;background:#333;border-radius:10px;margin-left:10px">
                <!-- AI TOOL: Mekan Başlığı -->
                <h4 contenteditable="true" style="color:#ff6b6b;font-size:16px;font-weight:700;margin:0 0 10px">{{AI_VENUE_TITLE}}</h4>
                <!-- FIREBASE: Etkinlik Mekanı -->
                <p contenteditable="true" style="font-size:14px;color:#ccc;margin:0">{{EVENT_VENUE}}<br>{{EVENT_LOCATION}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Konser - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#000;color:#fff;text-align:center;padding:40px 50px;width:100%">
        <tr><td>
          <div style="margin-bottom:25px">
            <!-- FIREBASE: Sosyal Medya Hesapları -->
            <a href="{{ORGANIZATION_FACEBOOK}}" style="margin:0 8px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='11'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_INSTAGRAM}}" style="margin:0 8px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='10'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_YOUTUBE}}" style="margin:0 8px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='8'%3EYT%3C/text%3E%3C/svg%3E" alt="YouTube" class="editable-img" data-aspect-ratio="1">
            </a>
          </div>
          <!-- FIREBASE: Organizasyon Bilgileri -->
          <h5 contenteditable="true" style="font-size:16px;font-weight:700;margin-bottom:8px;color:#ff6b6b">{{ORGANIZATION_NAME}}</h5>
          <p contenteditable="true" style="font-size:12px;line-height:1.5;margin-bottom:15px;color:#ccc">{{ORGANIZATION_ADDRESS}}</p>
          <!-- FIREBASE: Unsubscribe -->
          <p style="font-size:11px;line-height:1.5;color:#666">
            <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#ff6b6b;text-decoration:underline">Abonelikten çık</a>
          </p>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// KONSER ETKİNLİĞİ PLACEHOLDER'LARI
// ==========================================

const konserPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Müzik organizasyonu logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Müzik organizasyonu adı",
    "{{ORGANIZATION_ADDRESS}}": "Organizasyon adresi",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{ORGANIZATION_YOUTUBE}}": "YouTube kanal URL'i",
    "{{TICKET_PURCHASE_URL}}": "Bilet satış sayfası URL'i",
    "{{EVENT_DATE}}": "Konser tarihi",
    "{{EVENT_TIME}}": "Konser saati",
    "{{EVENT_VENUE}}": "Konser mekanı adı",
    "{{EVENT_LOCATION}}": "Mekan adresi",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{ARTIST_NAME}}": "Sanatçı/grup adı",
    "{{ARTIST_BIO}}": "Sanatçı kısa biyografisi",
    "{{TICKET_PRICE}}": "Bilet fiyatı"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_MUSIC_ORG_INTRO}}": "Müzik organizasyonu tanıtım metni",
    "{{AI_CONCERT_TITLE}}": "Ana konser başlığı",
    "{{AI_CONCERT_SUBTITLE}}": "Konser alt başlığı",
    "{{AI_CONCERT_DESCRIPTION}}": "Konser açıklaması ve atmosfer",
    "{{AI_TICKET_CTA}}": "Bilet satış buton metni",
    "{{AI_CONCERT_HERO_IMAGE}}": "Konser sahne görsel URL'i",
    "{{AI_CONCERT_HERO_ALT}}": "Konser sahne görsel alt metni",
    "{{AI_DETAILS_TITLE}}": "Etkinlik detayları başlığı",
    "{{AI_DATE_TITLE}}": "Tarih bölümü başlığı (emoji ile)",
    "{{AI_VENUE_TITLE}}": "Mekan bölümü başlığı (emoji ile)"
  }
};

// ==========================================
// KONSER ETKİNLİĞİ DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const konserDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23ff6b6b'/%3E%3Ctext x='40' y='50' text-anchor='middle' fill='white' font-size='16'%3E♪%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Rock Music Events",
  "{{ORGANIZATION_ADDRESS}}": "İzmir, Türkiye",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{ORGANIZATION_YOUTUBE}}": "#",
  "{{TICKET_PURCHASE_URL}}": "#",
  "{{EVENT_DATE}}": "15 Haziran 2024",
  "{{EVENT_TIME}}": "20:00 - 23:00",
  "{{EVENT_VENUE}}": "İzmir Arena",
  "{{EVENT_LOCATION}}": "Bayraklı, İzmir",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",

  // AI default'ları (Türkçe)
  "{{AI_MUSIC_ORG_INTRO}}": "CANLI MÜZİK SUNUYOR",
  "{{AI_CONCERT_TITLE}}": "ROCK THE NIGHT",
  "{{AI_CONCERT_SUBTITLE}}": "Canlı Konser Deneyimi",
  "{{AI_CONCERT_DESCRIPTION}}": "Unutulmaz bir gece için hazır mısın? En sevdiğin şarkıları canlı performansla deneyimle. Sahne ışıkları, müzik ve enerji dolu bir atmosfer seni bekliyor!",
  "{{AI_TICKET_CTA}}": "BİLET AL",
  "{{AI_CONCERT_HERO_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23ff6b6b'/%3E%3Cstop offset='100%25' stop-color='%231a1a1a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='400' fill='url(%23grad)'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='white' font-size='28' font-weight='bold'%3EKonser Sahnesi%3C/text%3E%3C/svg%3E",
  "{{AI_CONCERT_HERO_ALT}}": "Konser sahnesi",
  "{{AI_DETAILS_TITLE}}": "ETKİNLİK DETAYLARI",
  "{{AI_DATE_TITLE}}": "📅 TARİH & SAAT",
  "{{AI_VENUE_TITLE}}": "📍 MEKAN"
};

// ==========================================
// KONSER ETKİNLİĞİ AI DATA ÖRNEKLERİ
// ==========================================

const konserAiData = {
  "{{AI_MUSIC_ORG_INTRO}}": "METAL FESTİVALİ SUNUYOR",
  "{{AI_CONCERT_TITLE}}": "METAL STORM",
  "{{AI_CONCERT_SUBTITLE}}": "Adrenalin Dolu Gece",
  "{{AI_CONCERT_DESCRIPTION}}": "Metal müziğin en güçlü sesleri bir arada! Kulak tırmalayan gitarlar, güçlü davullar ve çılgın kalabalık. Bu geceyi kaçırma, metal ruhunu yaşa!",
  "{{AI_TICKET_CTA}}": "HEMEN BİLET AL",
  "{{AI_DETAILS_TITLE}}": "KONSER BİLGİLERİ",
  "{{AI_DATE_TITLE}}": "🗓️ TARİH & SAAT",
  "{{AI_VENUE_TITLE}}": "🎤 SAHNE LOKASYONU"
};

// Alternative examples for different music genres
const alternativeKonserAiData = {
  jazz: {
    "{{AI_MUSIC_ORG_INTRO}}": "JAZZ CLUBı SUNUYOR",
    "{{AI_CONCERT_TITLE}}": "MIDNIGHT JAZZ",
    "{{AI_CONCERT_SUBTITLE}}": "Akustik Büyü",
    "{{AI_CONCERT_DESCRIPTION}}": "Gece sessizliğinde yükselen jazz melodileri. Saksafon, piyano ve kontrbas eşliğinde romantik bir atmosfer. Müziğin büyüsüne kapıl.",
    "{{AI_TICKET_CTA}}": "REZERVASYON YAP"
  },
  electronic: {
    "{{AI_MUSIC_ORG_INTRO}}": "ELEKTRONİK MÜZİK SUNUYOR",
    "{{AI_CONCERT_TITLE}}": "DIGITAL NIGHTS",
    "{{AI_CONCERT_SUBTITLE}}": "Elektronik Deneyim",
    "{{AI_CONCERT_DESCRIPTION}}": "Neon ışıklar altında dans et! En iyi DJ'ler, son teknoloji ses sistemi ve görsel şov. Ritmin peşinden git ve geceyi electronic beat'lerle yaşa!",
    "{{AI_TICKET_CTA}}": "DANS ETMİK BAŞLA"
  },
  acoustic: {
    "{{AI_MUSIC_ORG_INTRO}}": "AKUSTİK MÜZİK SUNUYOR",
    "{{AI_CONCERT_TITLE}}": "UNPLUGGED",
    "{{AI_CONCERT_SUBTITLE}}": "Saf Müzik Deneyimi",
    "{{AI_CONCERT_DESCRIPTION}}": "Elektrikten uzak, sadece ses ve yetenek. Gitar telleri ve vokalin sıcaklığıyla dolu samimi bir atmosfer. Müziği en saf haliyle deneyimle.",
    "{{AI_TICKET_CTA}}": "SAMİMİ GECEYE GEL"
  }
};

export { 
  konserEtkinligiTemplate, 
  konserPlaceholderDefinitions, 
  konserDefaultValues,
  konserAiData,
  alternativeKonserAiData
};