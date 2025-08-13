// Sanat Sergisi Template - Placeholder'larla (Türkçe)
// Firebase Placeholderları: {{FIREBASE_KEY}}
// AI Tool Placeholderları: {{AI_KEY}}

const sanatSergisiTemplate = [
  {
    name: "Sanat - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#000000;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <!-- FIREBASE: Galeri Logosu -->
          <img src="{{GALLERY_LOGO}}" width="60" alt="{{GALLERY_NAME}}" class="editable-img" data-aspect-ratio="1">
          <!-- AI TOOL: Galeri Tanıtım Metni -->
          <h4 contenteditable="true" style="color:#fff;font-size:14px;font-weight:300;margin:25px 0 0;letter-spacing:4px">{{AI_GALLERY_SUBTITLE}}</h4>
        </td></tr>
      </table>
    `
  },
  {
    name: "Sanat - Ana Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
        <tr><td style="padding:60px 50px;text-align:center">
          <!-- AI TOOL: Ana Sergi Başlığı -->
          <h1 contenteditable="true" style="font-size:38px;line-height:1.2;font-weight:300;margin:0 0 20px;color:#000;letter-spacing:1px">{{AI_EXHIBITION_TITLE}}</h1>
          <!-- AI TOOL: Alt Başlık -->
          <h2 contenteditable="true" style="font-size:24px;line-height:1.4;font-weight:700;margin:0 0 30px;color:#000;letter-spacing:2px">{{AI_EXHIBITION_SUBTITLE}}</h2>
          <div style="width:80px;height:2px;background:#000;margin:0 auto 30px"></div>
          <!-- AI TOOL: Sergi Açıklaması -->
          <p contenteditable="true" style="font-size:16px;line-height:1.8;color:#333;margin:0 0 40px;max-width:450px;margin-left:auto;margin-right:auto;font-weight:300">
            {{AI_EXHIBITION_DESCRIPTION}}
          </p>
          <!-- FIREBASE: Sergi Ziyaret URL -->
          <a href="{{EXHIBITION_VISIT_URL}}" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#000;color:#fff;font-size:14px;font-weight:400;padding:15px 40px;text-decoration:none;letter-spacing:2px;border:none">{{AI_VISIT_CTA}}</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Sanat - Galeri",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f8f8f8;width:100%">
        <tr><td style="padding:50px 30px">
          <table style="width:100%">
            <tr>
              <td style="width:50%;padding:10px">
                <!-- AI TOOL: Birinci Sanat Eseri -->
                <img src="{{AI_ARTWORK_1_IMAGE}}" alt="{{AI_ARTWORK_1_ALT}}" class="editable-img" data-aspect-ratio="1.45" style="width:100%;height:auto;display:block">
              </td>
              <td style="width:50%;padding:10px">
                <!-- AI TOOL: İkinci Sanat Eseri -->
                <img src="{{AI_ARTWORK_2_IMAGE}}" alt="{{AI_ARTWORK_2_ALT}}" class="editable-img" data-aspect-ratio="1.45" style="width:100%;height:auto;display:block">
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding:20px 10px 10px">
                <!-- AI TOOL: Panoramik Sanat Eseri -->
                <img src="{{AI_ARTWORK_PANORAMIC_IMAGE}}" alt="{{AI_ARTWORK_PANORAMIC_ALT}}" class="editable-img" data-aspect-ratio="3.33" style="width:100%;height:auto;display:block">
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Sanat - Detaylar",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
        <tr><td style="padding:60px 50px;text-align:center">
          <!-- AI TOOL: Detaylar Başlığı -->
          <h3 contenteditable="true" style="font-size:24px;font-weight:300;margin:0 0 40px;color:#000;letter-spacing:1px">{{AI_DETAILS_TITLE}}</h3>
          <table style="width:100%;max-width:400px;margin:0 auto">
            <tr>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
                <strong style="font-size:14px;color:#000;font-weight:500">{{AI_DATE_LABEL}}</strong>
              </td>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
                <!-- FIREBASE: Sergi Tarihleri -->
                <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">{{EXHIBITION_DATES}}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
                <strong style="font-size:14px;color:#000;font-weight:500">{{AI_TIME_LABEL}}</strong>
              </td>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
                <!-- FIREBASE: Ziyaret Saatleri -->
                <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">{{EXHIBITION_HOURS}}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
                <strong style="font-size:14px;color:#000;font-weight:500">{{AI_VENUE_LABEL}}</strong>
              </td>
              <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
                <!-- FIREBASE: Galeri Adı -->
                <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">{{GALLERY_NAME}}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:15px 0;text-align:left">
                <strong style="font-size:14px;color:#000;font-weight:500">{{AI_ENTRY_LABEL}}</strong>
              </td>
              <td style="padding:15px 0;text-align:right">
                <!-- FIREBASE: Giriş Ücreti -->
                <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">{{EXHIBITION_PRICE}}</span>
              </td>
            </tr>
          </table>
        </td></tr>
      </table>
    `
  },
  {
    name: "Sanat - Footer",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#000000;color:#fff;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <!-- FIREBASE: Galeri Adı -->
          <h4 contenteditable="true" style="font-size:16px;font-weight:300;margin:0 0 30px;letter-spacing:3px">{{GALLERY_NAME}}</h4>
          <div style="width:60px;height:1px;background:#fff;margin:0 auto 30px"></div>
          <!-- FIREBASE: Galeri Bilgileri -->
          <p contenteditable="true" style="font-size:12px;line-height:1.6;margin:0 0 20px;color:#ccc;font-weight:300">{{GALLERY_ADDRESS}}<br>{{GALLERY_WEBSITE}}</p>
          <div style="margin:30px 0">
            <!-- FIREBASE: Sosyal Medya Hesapları -->
            <a href="{{GALLERY_FACEBOOK}}" style="margin:0 15px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3Ctext x='8' y='11' text-anchor='middle' fill='white' font-size='8'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1">
            </a>
            <a href="{{GALLERY_INSTAGRAM}}" style="margin:0 15px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3Ctext x='8' y='11' text-anchor='middle' fill='white' font-size='6'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1">
            </a>
          </div>
          <!-- FIREBASE: Unsubscribe -->
          <p style="font-size:10px;margin:0;color:#666;font-weight:300">
            <a href="{{UNSUBSCRIBE_URL}}" class="editable-link" style="color:#999;text-decoration:underline">Abonelikten çık</a>
          </p>
        </td></tr>
      </table>
    `
  }
];

// ==========================================
// SANAT SERGİSİ PLACEHOLDER'LARI
// ==========================================

const sanatPlaceholderDefinitions = {
  // FIREBASE PLACEHOLERLARI
  firebase: {
    "{{GALLERY_LOGO}}": "Sanat galerisi logosu URL'i",
    "{{GALLERY_NAME}}": "Sanat galerisi adı",
    "{{GALLERY_ADDRESS}}": "Galeri adresi",
    "{{GALLERY_WEBSITE}}": "Galeri web sitesi URL'i",
    "{{GALLERY_FACEBOOK}}": "Galeri Facebook sayfa URL'i",
    "{{GALLERY_INSTAGRAM}}": "Galeri Instagram hesap URL'i",
    "{{EXHIBITION_VISIT_URL}}": "Sergi ziyaret/rezervasyon URL'i",
    "{{EXHIBITION_DATES}}": "Sergi başlangıç ve bitiş tarihleri",
    "{{EXHIBITION_HOURS}}": "Sergi ziyaret saatleri",
    "{{EXHIBITION_PRICE}}": "Sergi giriş ücreti",
    "{{UNSUBSCRIBE_URL}}": "Abonelik iptali URL'i",
    "{{ARTIST_NAME}}": "Ana sanatçı/küratör adı",
    "{{ARTIST_BIO}}": "Sanatçı biyografisi"
  },

  // AI TOOL PLACEHOLDER'LARI
  ai: {
    "{{AI_GALLERY_SUBTITLE}}": "Galeri tanıtım alt başlığı",
    "{{AI_EXHIBITION_TITLE}}": "Ana sergi başlığı",
    "{{AI_EXHIBITION_SUBTITLE}}": "Sergi alt başlığı/türü",
    "{{AI_EXHIBITION_DESCRIPTION}}": "Sergi açıklaması ve tema",
    "{{AI_VISIT_CTA}}": "Ziyaret çağrı buton metni",
    "{{AI_ARTWORK_1_IMAGE}}": "Birinci sanat eseri görsel URL'i",
    "{{AI_ARTWORK_1_ALT}}": "Birinci sanat eseri alt metni",
    "{{AI_ARTWORK_2_IMAGE}}": "İkinci sanat eseri görsel URL'i",
    "{{AI_ARTWORK_2_ALT}}": "İkinci sanat eseri alt metni",
    "{{AI_ARTWORK_PANORAMIC_IMAGE}}": "Panoramik sanat eseri görsel URL'i",
    "{{AI_ARTWORK_PANORAMIC_ALT}}": "Panoramik sanat eseri alt metni",
    "{{AI_DETAILS_TITLE}}": "Sergi detayları bölüm başlığı",
    "{{AI_DATE_LABEL}}": "Tarih etiketi",
    "{{AI_TIME_LABEL}}": "Saat etiketi",
    "{{AI_VENUE_LABEL}}": "Mekan etiketi",
    "{{AI_ENTRY_LABEL}}": "Giriş etiketi"
  }
};

// ==========================================
// SANAT SERGİSİ DEFAULT DEĞERLER (TÜRKÇE)
// ==========================================

const sanatDefaultValues = {
  // Firebase default'ları
  "{{GALLERY_LOGO}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Ctext x='30' y='38' text-anchor='middle' fill='white' font-size='16'%3E🎨%3C/text%3E%3C/svg%3E",
  "{{GALLERY_NAME}}": "Modern Sanat Galerisi",
  "{{GALLERY_ADDRESS}}": "Alsancak, İzmir",
  "{{GALLERY_WEBSITE}}": "www.modernsanatgalerisi.com",
  "{{GALLERY_FACEBOOK}}": "#",
  "{{GALLERY_INSTAGRAM}}": "#",
  "{{EXHIBITION_VISIT_URL}}": "#",
  "{{EXHIBITION_DATES}}": "15 Haziran - 30 Temmuz",
  "{{EXHIBITION_HOURS}}": "10:00 - 18:00",
  "{{EXHIBITION_PRICE}}": "Ücretsiz",
  "{{UNSUBSCRIBE_URL}}": "#unsubscribe",

  // AI default'ları (Türkçe)
  "{{AI_GALLERY_SUBTITLE}}": "CONTEMPORARY ART GALLERY",
  "{{AI_EXHIBITION_TITLE}}": "MODERN SANAT",
  "{{AI_EXHIBITION_SUBTITLE}}": "KOLLEKTIF SERGİSİ",
  "{{AI_EXHIBITION_DESCRIPTION}}": "Çağdaş sanatın öncü isimlerinden seçili eserler. Renk, form ve anlamın buluştuğu bu özel sergide sanatın sınırlarını keşfedin.",
  "{{AI_VISIT_CTA}}": "SERGİYİ ZİYARET ET",
  "{{AI_ARTWORK_1_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='290' height='200' viewBox='0 0 290 200'%3E%3Crect width='290' height='200' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='145' y='105' text-anchor='middle' fill='%23666' font-size='14'%3ESanat Eseri 1%3C/text%3E%3C/svg%3E",
  "{{AI_ARTWORK_1_ALT}}": "Sanat eseri 1",
  "{{AI_ARTWORK_2_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='290' height='200' viewBox='0 0 290 200'%3E%3Crect width='290' height='200' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='145' y='105' text-anchor='middle' fill='%23666' font-size='14'%3ESanat Eseri 2%3C/text%3E%3C/svg%3E",
  "{{AI_ARTWORK_2_ALT}}": "Sanat eseri 2",
  "{{AI_ARTWORK_PANORAMIC_IMAGE}}": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='180' viewBox='0 0 600 180'%3E%3Crect width='600' height='180' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='300' y='95' text-anchor='middle' fill='%23666' font-size='16'%3EPanoramik Sanat Eseri%3C/text%3E%3C/svg%3E",
  "{{AI_ARTWORK_PANORAMIC_ALT}}": "Panoramik sanat eseri",
  "{{AI_DETAILS_TITLE}}": "SERGİ DETAYLARI",
  "{{AI_DATE_LABEL}}": "TARİH",
  "{{AI_TIME_LABEL}}": "SAAT",
  "{{AI_VENUE_LABEL}}": "MEKAN",
  "{{AI_ENTRY_LABEL}}": "GİRİŞ"
};

// ==========================================
// SANAT SERGİSİ AI DATA ÖRNEKLERİ
// ==========================================

const sanatAiData = {
  "{{AI_GALLERY_SUBTITLE}}": "DIGITAL ART SPACE",
  "{{AI_EXHIBITION_TITLE}}": "GELECEĞİN SANATI",
  "{{AI_EXHIBITION_SUBTITLE}}": "DIGITAL ART COLLECTIVE",
  "{{AI_EXHIBITION_DESCRIPTION}}": "Teknoloji ve sanatın buluştuğu noktada, dijital çağın yeni ifade biçimleri. NFT'lerden interaktif enstalasyonlara kadar gelecekçi sanat deneyimi.",
  "{{AI_VISIT_CTA}}": "DİJİTAL DÜNYAYI KEŞFET",
  "{{AI_DETAILS_TITLE}}": "EXHIBITION INFO",
  "{{AI_DATE_LABEL}}": "DATES",
  "{{AI_TIME_LABEL}}": "HOURS",
  "{{AI_VENUE_LABEL}}": "VENUE",
  "{{AI_ENTRY_LABEL}}": "ADMISSION"
};

// Alternative examples for different art exhibition themes
const alternativeSanatAiData = {
  photography: {
    "{{AI_GALLERY_SUBTITLE}}": "PHOTOGRAPHY MUSEUM",
    "{{AI_EXHIBITION_TITLE}}": "KENT BELLEĞİ",
    "{{AI_EXHIBITION_SUBTITLE}}": "FOTOĞRAF SERGİSİ",
    "{{AI_EXHIBITION_DESCRIPTION}}": "İzmir'in değişen yüzü objektif gözünde. 50 yıllık kent dönüşümünün fotoğrafik hikayesi, geçmişten günümüze şehrin sessiz tanıkları.",
    "{{AI_VISIT_CTA}}": "FOTOĞRAFLARI GÖZDEN GEÇİR",
    "{{AI_DETAILS_TITLE}}": "SERGİ BİLGİLERİ"
  },
  sculpture: {
    "{{AI_GALLERY_SUBTITLE}}": "SCULPTURE GARDEN",
    "{{AI_EXHIBITION_TITLE}}": "DOĞA VE FORM",
    "{{AI_EXHIBITION_SUBTITLE}}": "HEYKEL PARKI",
    "{{AI_EXHIBITION_DESCRIPTION}}": "Bronz, mermer ve modern malzemelerle doğanın yeniden yorumlanması. Açık hava müzesinde sanat ve doğanın diyalogu.",
    "{{AI_VISIT_CTA}}": "PARK GEZİSİ YAP",
    "{{AI_DETAILS_TITLE}}": "ZİYARET REHBERİ"
  },
  abstract: {
    "{{AI_GALLERY_SUBTITLE}}": "ABSTRACT ART CENTER",
    "{{AI_EXHIBITION_TITLE}}": "SOYUT DÜŞLER",
    "{{AI_EXHIBITION_SUBTITLE}}": "ABSTRACT EXPRESSIONS",
    "{{AI_EXHIBITION_DESCRIPTION}}": "Renk ve formın saf halinde buluşması. Gerçekliğin ötesinde, duyguların soyut dille anlatıldığı evrensel sanat deneyimi.",
    "{{AI_VISIT_CTA}}": "SOYUT DÜNYAYA DAL",
    "{{AI_DETAILS_TITLE}}": "ABSTRACT INFO"
  },
  vintage: {
    "{{AI_GALLERY_SUBTITLE}}": "VINTAGE ART COLLECTION",
    "{{AI_EXHIBITION_TITLE}}": "ZAMANSIZ ESERLER",
    "{{AI_EXHIBITION_SUBTITLE}}": "KLASİK KOLEKSIYON",
    "{{AI_EXHIBITION_DESCRIPTION}}": "19. yüzyıldan günümüze sanat tarihinin seçkin örnekleri. Zamansız güzelliğin ve tekniğin ustalıkla buluştuğu nadir koleksiyon.",
    "{{AI_VISIT_CTA}}": "KLASİKLERE YOLCULUK",
    "{{AI_DETAILS_TITLE}}": "KOLEKSIYON DETAYLARI"
  }
};

export { 
  sanatSergisiTemplate, 
  sanatPlaceholderDefinitions, 
  sanatDefaultValues,
  sanatAiData,
  alternativeSanatAiData
};