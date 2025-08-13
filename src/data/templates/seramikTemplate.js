// Seramik Atölyesi Template - Placeholder'larla
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const seramikAtOlyesiTemplate = [
  {
    name: "Seramik Atölyesi - Logo",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="66" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="1">
        </td></tr>
        <tr><td style="padding:0 50px"><div style="border-top:1px solid #000"></div></td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td style="padding:40px 50px;text-align:left">
          <!-- FIREBASE: Etkinlik Tarihi (Otomatik hesaplanan geri sayım) -->
          <h4 contenteditable="true" style="color:#894800;font-size:16px;font-weight:700;margin-bottom:6px">{{TIME_LEFT}} HOURS LEFT</h4>
          
          <!-- AI TOOL: Ana Başlık -->
          <h1 contenteditable="true" style="font-size:44px;line-height:1.25;font-weight:700;margin-bottom:10px">{{AI_TITLE}}</h1>
          
          <!-- AI TOOL: Ana İçerik -->
          <p contenteditable="true" style="font-size:16px;line-height:1.65;margin-bottom:30px">
            {{AI_CONTENT_1}}
          </p>
          
          <!-- FIREBASE: Kayıt Butonu -->
          <a href="{{EVENT_REGISTRATION_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#894800;color:#fff;font-size:16px;letter-spacing:.025em;padding:18px 25px;text-align:center;text-decoration:none">{{AI_CTA_TEXT}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Hero",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td>
          <a href="{{EVENT_PAGE_URL}}">
            <!-- AI TOOL: Hero Görseli -->
            <img src="{{AI_HERO_IMAGE}}" alt="{{AI_HERO_ALT_TEXT}}" class="editable-img" data-aspect-ratio="1.78" style="width:100%;height:auto;display:block">
          </a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Liste",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td style="padding:40px 50px;color:#515856">
          <!-- AI TOOL: İkinci Başlık -->
          <h1 contenteditable="true" style="font-size:44px;line-height:1.25;font-weight:700;margin-bottom:10px">{{AI_SUBTITLE}}</h1>
          
          <ul style="font-size:16px;line-height:1.65">
            <!-- AI TOOL: Liste İçerikleri -->
            <li contenteditable="true">{{AI_LIST_ITEM_1}}</li>
            <li contenteditable="true">{{AI_LIST_ITEM_2}}</li>
            <li contenteditable="true">{{AI_LIST_ITEM_3}}</li>
            <li contenteditable="true">{{AI_LIST_ITEM_4}}</li>
          </ul>
        </td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;color:#666;text-align:center;padding:40px 50px;width:100%">
        <tr><td>
          <div style="margin-bottom:25px">
            <!-- FIREBASE: Sosyal Medya Hesapları -->
            <a href="{{ORGANIZATION_FACEBOOK}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%234267B2'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" width="18" alt="Facebook" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_INSTAGRAM}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23E4405F'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" width="18" alt="Instagram" class="editable-img" data-aspect-ratio="1">
            </a>
          </div>
          
          <!-- FIREBASE: Organizasyon Bilgileri -->
          <h5 contenteditable="true" style="font-size:14px;font-weight:700;margin-bottom:6px">{{ORGANIZATION_NAME}}</h5>
          <p contenteditable="true" style="font-size:12px;line-height:1.5;margin-bottom:12px">{{ORGANIZATION_ADDRESS}}</p>
          
          <!-- AI TOOL: Mail Alma Nedeni -->
          <p contenteditable="true" style="font-size:12px;line-height:1.5">
            {{AI_EMAIL_REASON}}
          </p>
          
          <!-- FIREBASE: Unsubscribe -->
          <p style="font-size:12px;line-height:1.5">
            <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#1b1b1b;text-decoration:underline">Abonelikten ayrıl</a>
          </p>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// PLACEHOLDER AÇIKLAMALARI
// ==========================================

const placeholderDefinitions = {
  // FIREBASE PLACEHOLERLARI (Organizasyon verilerinden gelir)
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Organizasyonun logosu URL'i",
    "{{ORGANIZATION_NAME}}": "Organizasyonun adı",
    "{{ORGANIZATION_ADDRESS}}": "Organizasyonun adresi",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{EVENT_REGISTRATION_URL}}": "Etkinlik kayıt sayfası URL'i",
    "{{EVENT_PAGE_URL}}": "Etkinlik detay sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{TIME_LEFT}}": "Etkinlik tarihine kalan saat (otomatik hesaplanan)",
    // Eğitmen/Sanatçı bilgileri de buraya eklenebilir:
    "{{INSTRUCTOR_NAME}}": "Eğitmen/Sanatçı adı",
    "{{INSTRUCTOR_BIO}}": "Eğitmen/Sanatçı kısa biyografisi"
  },

  // AI TOOL PLACEHOLDER'LARI (AI tarafından üretilir)
  ai: {
    "{{AI_TITLE}}": "Ana başlık (örnek: 'Bir şeyler yapmak iyi gelir')",
    "{{AI_CONTENT_1}}": "Ana içerik paragrafı",
    "{{AI_CTA_TEXT}}": "Call-to-action buton metni (örnek: 'HEMEN YERİNİ AYIRT')",
    "{{AI_HERO_IMAGE}}": "Hero görsel URL'i (AI tarafından üretilen/seçilen)",
    "{{AI_HERO_ALT_TEXT}}": "Hero görsel alt metni",
    "{{AI_SUBTITLE}}": "İkinci başlık (örnek: 'Bu atölyede')",
    "{{AI_LIST_ITEM_1}}": "Liste öğesi 1",
    "{{AI_LIST_ITEM_2}}": "Liste öğesi 2", 
    "{{AI_LIST_ITEM_3}}": "Liste öğesi 3",
    "{{AI_LIST_ITEM_4}}": "Liste öğesi 4",
    "{{AI_EMAIL_REASON}}": "Email alma nedeni (örnek: 'Bu e-postayı kaydolduğunuz için aldınız')"
  }
};

// ==========================================
// DEFAULT DEĞERLER (İlk açılışta görünecek)
// ==========================================

const defaultValues = {
  // Firebase default'ları (genelde boş kalır, backend'den doldurulur)
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='66' height='66' viewBox='0 0 66 66'%3E%3Crect width='66' height='66' fill='%23894800'/%3E%3Ctext x='33' y='40' text-anchor='middle' fill='white' font-size='16'%3ELOGO%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Yasin Doğukan Kılıç",
  "{{ORGANIZATION_ADDRESS}}": "İzmir, Karabağlar",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{EVENT_REGISTRATION_URL}}": "#",
  "{{EVENT_PAGE_URL}}": "#",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",
  "{{TIME_LEFT}}": "48",

  // AI default'ları (mevcut içerik korunur)
  "{{AI_TITLE}}": "Bir şeyler yapmak iyi gelir.",
  "{{AI_CONTENT_1}}": "O küçük çatlak, kuruyan boya, hafif pürüz… Hepsi seni anlatır.",
  "{{AI_CTA_TEXT}}": "HEMEN YERİNİ AYIRT",
  "{{AI_HERO_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23cccccc'/%3E%3Ctext x='320' y='185' text-anchor='middle' fill='%23666' font-size='24'%3EHero Image%3C/text%3E%3C/svg%3E",
  "{{AI_HERO_ALT_TEXT}}": "Atölye görseli",
  "{{AI_SUBTITLE}}": "Bu atölyede",
  "{{AI_LIST_ITEM_1}}": "Seramik hamuru ile küçük obje tasarımı",
  "{{AI_LIST_ITEM_2}}": "Doğal boyalarla renklendirme",
  "{{AI_LIST_ITEM_3}}": "Yavaş üretim süreci", 
  "{{AI_LIST_ITEM_4}}": "Çay eşliğinde paylaşım çemberi",
  "{{AI_EMAIL_REASON}}": "Bu e-postayı kaydolduğunuz için aldınız."
};

// ==========================================
// PLACEHOLDER REPLACEMENT FONKSİYONU
// ==========================================

const replacePlaceholders = (html, values = {}) => {
  let result = html;
  const allValues = { ...defaultValues, ...values };
  
  Object.keys(allValues).forEach(placeholder => {
    const regex = new RegExp(placeholder.replace(/[{}]/g, '\\$&'), 'g');
    result = result.replace(regex, allValues[placeholder]);
  });
  
  return result;
};

// ==========================================
// KULLANIM ÖRNEĞİ
// ==========================================

// 1. Firebase'den gelen veriler
const firebaseData = {
  "{{ORGANIZATION_NAME}}": "Ceramics Art Studio",
  "{{ORGANIZATION_ADDRESS}}": "Alsancak, İzmir",
  "{{TIME_LEFT}}": "24" // Otomatik hesaplanan
};

// 2. AI Tool'dan gelen veriler  
const aiData = {
  "{{AI_TITLE}}": "Yaratıcılığınızı Keşfedin",
  "{{AI_CONTENT_1}}": "El sanatlarının büyülü dünyasında kendinizi ifade etmenin zamanı geldi.",
  "{{AI_CTA_TEXT}}": "YER AYIRT"
};

// 3. Template'i doldur
const finalTemplate = seramikAtOlyesiTemplate.map(block => ({
  ...block,
  html: replacePlaceholders(block.html, { ...firebaseData, ...aiData })
}));

export { 
  seramikAtOlyesiTemplate, 
  placeholderDefinitions, 
  defaultValues, 
  replacePlaceholders 
};