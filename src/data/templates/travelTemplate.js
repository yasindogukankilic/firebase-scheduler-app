// Traveler Notes Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const travelerNotesTemplate = [
  {
    name: "Traveler - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <!-- FIREBASE: Organizasyon Logosu -->
          <img src="{{ORGANIZATION_LOGO}}" width="120" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="2">
          <div style="margin-top:25px">
            <!-- FIREBASE: Navigasyon Linkleri -->
            <a href="{{FEATURES_URL}}" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">{{AI_NAV_FEATURES}}</a>
            <a href="{{SHOP_URL}}" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">{{AI_NAV_SHOP}}</a>
            <a href="{{ABOUT_URL}}" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">{{AI_NAV_ABOUT}}</a>
            <a href="{{COMMUNITY_URL}}" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">{{AI_NAV_COMMUNITY}}</a>
          </div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Hero Image",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td>
          <!-- AI TOOL: Hero Ürün Görseli -->
          <img src="{{AI_HERO_IMAGE}}" alt="{{AI_HERO_ALT}}" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Intro",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <!-- AI TOOL: Ürün Tanıtım Başlığı -->
          <h4 contenteditable="true" style="color:#54B8DC;font-size:16px;font-weight:700;margin-bottom:6px">{{AI_PRODUCT_INTRO}}</h4>
          <!-- AI TOOL: Kişisel Selamlama -->
          <h1 contenteditable="true" style="color:#000;font-size:30px;line-height:1.65;font-weight:700;margin-bottom:10px">{{AI_PERSONAL_GREETING}}</h1>
          <!-- AI TOOL: Ana Ürün Açıklaması -->
          <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">
            {{AI_PRODUCT_DESCRIPTION}}
          </p>
        </td></tr>
        <tr><td><div style="border-top:1px solid #EAECED"></div></td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Features Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <!-- AI TOOL: Özellikler Ana Başlığı -->
          <h1 contenteditable="true" style="color:#000;font-size:30px;line-height:1.65;font-weight:700">{{AI_FEATURES_MAIN_TITLE}}</h1>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Features 1. Satır",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px">
          <table style="width:100%">
            <tr>
              <td style="width:50%;padding-right:20px;vertical-align:top">
                <!-- AI TOOL: 1. Özellik İkonu -->
                <img src="{{AI_FEATURE_1_ICON}}" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: 1. Özellik -->
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">{{AI_FEATURE_1_TITLE}}</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">{{AI_FEATURE_1_DESC}}</p>
              </td>
              <td style="width:50%;padding-left:20px;vertical-align:top">
                <!-- AI TOOL: 2. Özellik İkonu -->
                <img src="{{AI_FEATURE_2_ICON}}" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: 2. Özellik -->
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">{{AI_FEATURE_2_TITLE}}</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">{{AI_FEATURE_2_DESC}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Features 2. Satır",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px">
          <table style="width:100%">
            <tr>
              <td style="width:50%;padding-right:20px;vertical-align:top">
                <!-- AI TOOL: 3. Özellik İkonu -->
                <img src="{{AI_FEATURE_3_ICON}}" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: 3. Özellik -->
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">{{AI_FEATURE_3_TITLE}}</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">{{AI_FEATURE_3_DESC}}</p>
              </td>
              <td style="width:50%;padding-left:20px;vertical-align:top">
                <!-- AI TOOL: 4. Özellik İkonu -->
                <img src="{{AI_FEATURE_4_ICON}}" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <!-- AI TOOL: 4. Özellik -->
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">{{AI_FEATURE_4_TITLE}}</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">{{AI_FEATURE_4_DESC}}</p>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - CTA Button",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <!-- FIREBASE: Ana Satın Alma URL -->
          <a href="{{PURCHASE_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#54B8DC;border-bottom:2px solid #2c8aab;border-radius:5px;padding:17px 25px;color:#fff;font-size:18px;letter-spacing:.025em;text-decoration:none">{{AI_MAIN_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Community",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <!-- AI TOOL: Topluluk Başlığı -->
          <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;font-weight:700;margin-bottom:20px">{{AI_COMMUNITY_TITLE}}</h3>
          <div style="margin-bottom:25px">
            <!-- FIREBASE: Sosyal Medya Hesapları -->
            <a href="{{ORGANIZATION_FACEBOOK}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%234267B2'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='12'%3Ef%3C/text%3E%3C/svg%3E" width="24" alt="Facebook" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_TWITTER}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23000'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='12'%3EX%3C/text%3E%3C/svg%3E" width="24" alt="X" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{ORGANIZATION_INSTAGRAM}}" style="margin:0 5px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23E4405F'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='10'%3EIG%3C/text%3E%3C/svg%3E" width="24" alt="Instagram" class="editable-img" data-aspect-ratio="1">
            </a>
          </div>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 50px 40px;color:#515856;text-align:center">
          <!-- FIREBASE: Footer Logosu -->
          <img src="{{ORGANIZATION_FOOTER_LOGO}}" width="60" alt="{{ORGANIZATION_NAME}}" class="editable-img" data-aspect-ratio="2" style="margin-bottom:25px">
          <!-- FIREBASE: Organizasyon Bilgileri -->
          <h5 contenteditable="true" style="color:#000;font-size:14px;font-weight:700;margin-bottom:6px">{{ORGANIZATION_NAME}}</h5>
          <p contenteditable="true" style="font-size:12px;line-height:1.5">{{ORGANIZATION_ADDRESS}}</p>
          <!-- AI TOOL: Email Alma Nedeni -->
          <p contenteditable="true" style="font-size:12px;line-height:1.5">{{AI_EMAIL_REASON}}</p>
          <!-- FIREBASE: Unsubscribe -->
          <p style="font-size:12px;line-height:1.5">
            <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#515856;text-decoration:underline">Abonelikten çık</a>
          </p>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// TRAVELER NOTES PLACEHOLDER'LARI
// ==========================================

const travelerPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{ORGANIZATION_LOGO}}": "Ana logo URL'i",
    "{{ORGANIZATION_FOOTER_LOGO}}": "Footer küçük logo URL'i",
    "{{ORGANIZATION_NAME}}": "Organizasyonun adı",
    "{{ORGANIZATION_ADDRESS}}": "Organizasyonun adresi",
    "{{ORGANIZATION_FACEBOOK}}": "Facebook sayfa URL'i",
    "{{ORGANIZATION_TWITTER}}": "Twitter/X hesap URL'i",
    "{{ORGANIZATION_INSTAGRAM}}": "Instagram hesap URL'i",
    "{{FEATURES_URL}}": "Özellikler sayfası URL'i",
    "{{SHOP_URL}}": "Mağaza sayfası URL'i",
    "{{ABOUT_URL}}": "Hakkımızda sayfası URL'i",
    "{{COMMUNITY_URL}}": "Topluluk sayfası URL'i",
    "{{PURCHASE_URL}}": "Satın alma sayfası URL'i",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{PRODUCT_NAME}}": "Ürün adı",
    "{{PRODUCT_PRICE}}": "Ürün fiyatı"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_NAV_FEATURES}}": "Navigasyon 'Özellikler' metni",
    "{{AI_NAV_SHOP}}": "Navigasyon 'Mağaza' metni",
    "{{AI_NAV_ABOUT}}": "Navigasyon 'Hakkımızda' metni",
    "{{AI_NAV_COMMUNITY}}": "Navigasyon 'Topluluk' metni",
    "{{AI_PRODUCT_INTRO}}": "Ürün tanıtım alt başlığı",
    "{{AI_PERSONAL_GREETING}}": "Kişisel selamlama başlığı",
    "{{AI_PRODUCT_DESCRIPTION}}": "Ana ürün açıklaması",
    "{{AI_HERO_IMAGE}}": "Hero ürün görsel URL'i",
    "{{AI_HERO_ALT}}": "Hero görsel alt metni",
    "{{AI_FEATURES_MAIN_TITLE}}": "Özellikler ana başlığı",
    "{{AI_FEATURE_1_TITLE}}": "1. özellik başlığı",
    "{{AI_FEATURE_1_DESC}}": "1. özellik açıklaması",
    "{{AI_FEATURE_1_ICON}}": "1. özellik ikonu URL'i",
    "{{AI_FEATURE_2_TITLE}}": "2. özellik başlığı",
    "{{AI_FEATURE_2_DESC}}": "2. özellik açıklaması",
    "{{AI_FEATURE_2_ICON}}": "2. özellik ikonu URL'i",
    "{{AI_FEATURE_3_TITLE}}": "3. özellik başlığı",
    "{{AI_FEATURE_3_DESC}}": "3. özellik açıklaması",
    "{{AI_FEATURE_3_ICON}}": "3. özellik ikonu URL'i",
    "{{AI_FEATURE_4_TITLE}}": "4. özellik başlığı",
    "{{AI_FEATURE_4_DESC}}": "4. özellik açıklaması",
    "{{AI_FEATURE_4_ICON}}": "4. özellik ikonu URL'i",
    "{{AI_MAIN_CTA}}": "Ana satın alma buton metni",
    "{{AI_COMMUNITY_TITLE}}": "Topluluk bölümü başlığı",
    "{{AI_EMAIL_REASON}}": "Email alma nedeni"
  }
};

// ==========================================
// TRAVELER NOTES DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const travelerDefaultValues = {
  // Firebase default'ları
  "{{ORGANIZATION_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Crect width='120' height='60' fill='%2354B8DC'/%3E%3Ctext x='60' y='35' text-anchor='middle' fill='white' font-size='12'%3ETRAVELER%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_FOOTER_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='30' viewBox='0 0 60 30'%3E%3Crect width='60' height='30' fill='%2354B8DC'/%3E%3Ctext x='30' y='20' text-anchor='middle' fill='white' font-size='8'%3ELOGO%3C/text%3E%3C/svg%3E",
  "{{ORGANIZATION_NAME}}": "Yasin Doğukan Kılıç",
  "{{ORGANIZATION_ADDRESS}}": "İzmir, Karabağlar • Türkiye",
  "{{ORGANIZATION_FACEBOOK}}": "#",
  "{{ORGANIZATION_TWITTER}}": "#",
  "{{ORGANIZATION_INSTAGRAM}}": "#",
  "{{FEATURES_URL}}": "#features",
  "{{SHOP_URL}}": "#shop",
  "{{ABOUT_URL}}": "#about",
  "{{COMMUNITY_URL}}": "#community",
  "{{PURCHASE_URL}}": "#",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",

  // AI default'ları (Türkçe)
  "{{AI_NAV_FEATURES}}": "ÖZELLİKLER",
  "{{AI_NAV_SHOP}}": "MAĞAZA",
  "{{AI_NAV_ABOUT}}": "HAKKIMIZDA",
  "{{AI_NAV_COMMUNITY}}": "TOPLULUK",
  "{{AI_PRODUCT_INTRO}}": "Seyahat Günlüğünü Keşfet",
  "{{AI_PERSONAL_GREETING}}": "Merhaba dünya gezgini,",
  "{{AI_PRODUCT_DESCRIPTION}}": "Tüm o yeni yüzler, güzel anılar, muhteşem manzaralar — nereye gidiyor? Yeni <strong>Seyahat Günlüğün</strong>de. Bu not defteri özellikle gezginler için tasarlandı ve tüm düşüncelerini ve deneyimlerini saklamak için mükemmel bir yer.",
  "{{AI_HERO_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23F4F7FA'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='%23666' font-size='24'%3ESeyahat Günlüğü Kapağı%3C/text%3E%3C/svg%3E",
  "{{AI_HERO_ALT}}": "Seyahat günlüğü kapağı",
  "{{AI_FEATURES_MAIN_TITLE}}": "Seyahat Günlüğünle Birlikte Gelenler",
  "{{AI_FEATURE_1_TITLE}}": "Destinasyon Tavsiyeleri",
  "{{AI_FEATURE_1_DESC}}": "Nereye gitmen gerektiğini bilmiyor musun? Bizden ipuçları al!",
  "{{AI_FEATURE_1_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3EDEST%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_2_TITLE}}": "Topluluk",
  "{{AI_FEATURE_2_DESC}}": "Seyahat arkadaşları bul ve dünya çapındaki gezginlerle sohbet et.",
  "{{AI_FEATURE_2_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3ECOMM%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_3_TITLE}}": "Yerel İpuçları",
  "{{AI_FEATURE_3_DESC}}": "Yerel uzmanlarımız sana gizli kalmış yerleri anlatmak için sabırsızlanıyor.",
  "{{AI_FEATURE_3_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3ETIPS%3C/text%3E%3C/svg%3E",
  "{{AI_FEATURE_4_TITLE}}": "Hostel Kuponları",
  "{{AI_FEATURE_4_DESC}}": "Hostellerle işbirliği yaparak sana indirimler sunuyoruz.",
  "{{AI_FEATURE_4_ICON}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='12'%3EVOUCHER%3C/text%3E%3C/svg%3E",
  "{{AI_MAIN_CTA}}": "Seyahat Günlüğümü Al",
  "{{AI_COMMUNITY_TITLE}}": "300+ topluluk üyesine katıl",
  "{{AI_EMAIL_REASON}}": "Bu e-postayı web sitemize kaydolduğunuz veya bizden alışveriş yaptığınız için aldınız."
};

// ==========================================
// TRAVELER NOTES AI DATA ÖRNEKLERİ
// ==========================================

const travelerAiData = {
  "{{AI_PRODUCT_INTRO}}": "Macera Günlüğünü Keşfet",
  "{{AI_PERSONAL_GREETING}}": "Merhaba kaşif ruhu,",
  "{{AI_PRODUCT_DESCRIPTION}}": "Her yolculuk bir hikaye, her deneyim bir hazine. <strong>Macera Günlüğün</strong> ile anılarını ölümsüzleştir, keşiflerini kaydet ve dünyayı senin gözünden anlat.",
  "{{AI_FEATURES_MAIN_TITLE}}": "Macera Günlüğünle Neler Kazanırsın?",
  "{{AI_FEATURE_1_TITLE}}": "Özel Rotalar",
  "{{AI_FEATURE_1_DESC}}": "Kişiselleştirilmiş seyahat rotaları ve gizli kalmış yerler.",
  "{{AI_FEATURE_2_TITLE}}": "Gezgin Topluluğu",
  "{{AI_FEATURE_2_DESC}}": "Aynı tutkuları paylaşan gezginlerle bağlantı kur.",
  "{{AI_FEATURE_3_TITLE}}": "Anı Arşivi",
  "{{AI_FEATURE_3_DESC}}": "Fotoğraflarını, notlarını ve deneyimlerini düzenle.",
  "{{AI_FEATURE_4_TITLE}}": "Özel İndirimler",
  "{{AI_FEATURE_4_DESC}}": "Partner oteller ve aktivitelerden özel fırsatlar.",
  "{{AI_MAIN_CTA}}": "MACERAYA BAŞLA",
  "{{AI_COMMUNITY_TITLE}}": "Dünya çapında 500+ maceracıya katıl"
};

export { 
  travelerNotesTemplate, 
  travelerPlaceholderDefinitions, 
  travelerDefaultValues,
  travelerAiData
};