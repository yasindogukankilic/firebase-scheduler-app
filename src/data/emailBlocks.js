// data/emailBlocks.js - Tüm Email Template'leri
export const exampleEmailBlocks = [
  // ==========================================
  // TEMPLATE 1: SERAMIK ATÖLYESİ (Mevcut)
  // ==========================================
  {
    name: "Seramik Atölyesi - Logo",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='66' height='66' viewBox='0 0 66 66'%3E%3Crect width='66' height='66' fill='%23894800'/%3E%3Ctext x='33' y='40' text-anchor='middle' fill='white' font-size='16'%3ELOGO%3C/text%3E%3C/svg%3E" width="66" alt="Logo" class="editable-img" data-aspect-ratio="1">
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
          <h4 contenteditable="true" style="color:#894800;font-size:16px;font-weight:700;margin-bottom:6px">48 HOURS LEFT</h4>
          <h1 contenteditable="true" style="font-size:44px;line-height:1.25;font-weight:700;margin-bottom:10px">Bir şeyler yapmak iyi gelir.</h1>
          <p contenteditable="true" style="font-size:16px;line-height:1.65;margin-bottom:30px">
            O küçük çatlak, kuruyan boya, hafif pürüz… Hepsi seni anlatır.
          </p>
          <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#894800;color:#fff;font-size:16px;letter-spacing:.025em;padding:18px 25px;text-align:center;text-decoration:none">HEMEN YERİNİ AYIRT</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Hero",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td><a href="#"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23cccccc'/%3E%3Ctext x='320' y='185' text-anchor='middle' fill='%23666' font-size='24'%3EHero Image%3C/text%3E%3C/svg%3E" alt="Atölye görseli" class="editable-img" data-aspect-ratio="1.78" style="width:100%;height:auto;display:block"></a></td></tr>
      </table>
    `
  },
  {
    name: "Seramik Atölyesi - Liste",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#f9dfc3;width:100%">
        <tr><td style="padding:40px 50px;color:#515856">
          <h1 contenteditable="true" style="font-size:44px;line-height:1.25;font-weight:700;margin-bottom:10px">Bu atölyede</h1>
          <ul style="font-size:16px;line-height:1.65">
            <li contenteditable="true">Seramik hamuru ile küçük obje tasarımı</li>
            <li contenteditable="true">Doğal boyalarla renklendirme</li>
            <li contenteditable="true">Yavaş üretim süreci</li>
            <li contenteditable="true">Çay eşliğinde paylaşım çemberi</li>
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
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%234267B2'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" width="18" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23E4405F'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" width="18" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
          </div>
          <h5 contenteditable="true" style="font-size:14px;font-weight:700;margin-bottom:6px">Yasin Doğukan Kılıç</h5>
          <p contenteditable="true" style="font-size:12px;line-height:1.5;margin-bottom:12px">İzmir, Karabağlar</p>
          <p contenteditable="true" style="font-size:12px;line-height:1.5">
            Bu e-postayı kaydolduğunuz için aldınız.
          </p>
          <p style="font-size:12px;line-height:1.5">
            <a href="#unsubscribe" class="editable-link" style="color:#1b1b1b;text-decoration:underline">Abonelikten ayrıl</a>
          </p>
        </td></tr>
      </table>
    `
  },

  // ==========================================
  // TEMPLATE 2: YOGA ETKİNLİĞİ
  // ==========================================
  {
    name: "Yoga - Logo",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Crect width='120' height='60' fill='%23292B29'/%3E%3Ctext x='60' y='35' text-anchor='middle' fill='white' font-size='14'%3EYOGA LOGO%3C/text%3E%3C/svg%3E" alt="Logo" width="120" class="editable-img" data-aspect-ratio="2">
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Hero İmage",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23FAF6F2'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='%23666' font-size='24'%3EYoga Etkinliği%3C/text%3E%3C/svg%3E" alt="Yoga Etkinliği" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Başlık ve İçerik",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#E6E8F8;width:100%">
        <tr><td style="padding:40px 50px">
          <h4 contenteditable="true" style="font-size:16px;line-height:137%;font-weight:bold;margin:0 0 6px;color:#292B29">Sevgili Eda,</h4>
          <h1 contenteditable="true" style="font-size:40px;line-height:150%;margin:10px 0 0;color:#292B29">Sadece rahatla.</h1>
          <p contenteditable="true" style="font-size:16px;line-height:165%;margin:20px 0;color:#292B29">Şehir hayatının stresinden uzaklaşmak, bedenini dinlemek ve zihnini dinlendirmek ister misin? Bu özel açık hava yoga etkinliğinde nefes teknikleri, temel duruşlar ve rehberli meditasyonla iç huzura yolculuk yapacağız. Hemen yerini ayırt!</p>
          <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#292B29;color:#fff;text-decoration:none;border-radius:3px;padding:16px 25px;font-size:16px;letter-spacing:.025em;margin-top:30px">Daha fazla bilgi al</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Yoga - Özellikler Başlık",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FAF6F2;width:100%">
        <tr><td style="padding:40px 50px">
          <h2 contenteditable="true" style="font-size:32px;line-height:125%;margin:0 0 10px;color:#292B29">Neden bizi seçmelisin?</h2>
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
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E1%3C/text%3E%3C/svg%3E" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">Uzman Eğitmenler</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">Yılların deneyimine sahip sertifikalı eğitmen kadromuzla doğru rehberliği alırsın.</p>
              </td>
              <td style="width:33.33%;padding:0 10px;text-align:center;vertical-align:top">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E2%3C/text%3E%3C/svg%3E" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">Rahat ve Sakin Ortam</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">Doğal ışıkla dolu stüdyomuzda bedenin gevşerken zihnin dinlenir.</p>
              </td>
              <td style="width:33.33%;padding:0 10px;text-align:center;vertical-align:top">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23292B29'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='12'%3E3%3C/text%3E%3C/svg%3E" alt="" width="40" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="font-size:20px;line-height:125%;margin:8px 0;color:#292B29">Sadece Yoga Değil, Deneyim</h3>
                <p contenteditable="true" style="font-size:14px;color:#292B29">Nefes, meditasyon, topluluk ve içsel huzur bir arada.</p>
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
          <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#292B29;color:#fff;text-decoration:none;border-radius:3px;padding:16px 25px;font-size:16px;letter-spacing:.025em">Hemen yerini ayırt</a>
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
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%234267B2'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23000'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3EX%3C/text%3E%3C/svg%3E" alt="X/Twitter" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23E4405F'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
          </div>
          <p contenteditable="true" style="margin:25px 0 12px;font-size:14px;font-weight:bold">Yasin Doğukan Kılıç</p>
          <p contenteditable="true" style="margin:0 0 12px;font-size:12px">İzmir, Konak</p>
          <p contenteditable="true" style="margin:0 0 8px;font-size:12px">Bu maili bu organizasyonun daha önceki bir etkinliğine katıldığınız için alıyorsunuz.</p>
          <p style="margin:0;font-size:12px"><a href="#" class="editable-link" style="color:#fff;text-decoration:underline">Abonelikten çık</a></p>
        </td></tr>
      </table>
    `
  },

  // ==========================================
  // TEMPLATE 3: SPOR SEZONU
  // ==========================================
  {
    name: "Spor Sezonu - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 0;text-align:center">
          <div style="margin-bottom:25px">
            <a href="#about" class="editable-link" style="text-decoration:none;color:inherit;margin:0 20px">About</a>
            <a href="#events" class="editable-link" style="text-decoration:none;color:inherit;margin:0 20px">Events</a>
          </div>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='45' height='45' viewBox='0 0 45 45'%3E%3Ccircle cx='22.5' cy='22.5' r='22.5' fill='%23000'/%3E%3Ctext x='22.5' y='28' text-anchor='middle' fill='white' font-size='12'%3ELOGO%3C/text%3E%3C/svg%3E" width="45" alt="Logo" class="editable-img" data-aspect-ratio="1" style="margin:25px auto">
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
          <h2 contenteditable="true" style="font-size:24px;color:#000;margin-bottom:10px">Hi!</h2>
          <p contenteditable="true" style="font-size:14px;line-height:1.65">Join us for an unforgettable sports season filled with thrilling events! From live watch parties to concerts and mini tournaments, there's something for everyone.</p>
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Countdown",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:50px 0;text-align:center">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='300' viewBox='0 0 640 300'%3E%3Crect width='640' height='300' fill='%23f0f0f0'/%3E%3Ctext x='320' y='150' text-anchor='middle' fill='%23666' font-size='24'%3ESeason Countdown%3C/text%3E%3C/svg%3E" alt="Season countdown" class="editable-img" data-aspect-ratio="2.13" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Spor Sezonu - Watch Party (Sarı)",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#FFF9C4;width:100%">
        <tr><td style="padding:50px 50px;text-align:center">
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">Live Watch Party</h2>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3EWatch Party%3C/text%3E%3C/svg%3E" width="540" alt="Watch party" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <a href="#schedule" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">View schedule</a>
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
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">After-Game Live Concert</h2>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3EConcert%3C/text%3E%3C/svg%3E" width="540" alt="Concert" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <a href="#schedule" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">View schedule</a>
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
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:30px;color:#110C30">Mini Tournaments</h2>
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='300' viewBox='0 0 540 300'%3E%3Crect width='540' height='300' fill='%23e6e6e6'/%3E%3Ctext x='270' y='150' text-anchor='middle' fill='%23666' font-size='20'%3ETournaments%3C/text%3E%3C/svg%3E" width="540" alt="Tournaments" class="editable-img" data-aspect-ratio="1.8">
          <div style="margin:30px 0">
            <a href="#schedule" class="btn editable-link" contenteditable="true" style="display:inline-block;border-radius:24px;border:1px solid #000;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#000">View schedule</a>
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
          <h2 contenteditable="true" style="font-size:24px;margin-bottom:10px">Don't miss out the fun!</h2>
          <p contenteditable="true" style="font-size:14px;line-height:1.65;margin-bottom:30px">Click below to view all events and RSVP. Let's make this event unforgettable.</p>
          <a href="#rsvp" class="btn editable-link" contenteditable="true" style="background:#FF7A21;display:inline-block;border-radius:24px;border:1px solid #FF7A21;padding:17px 24px;font-size:14px;letter-spacing:.025em;text-decoration:none;color:#fff">Reserve my spot</a>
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
              <h5 contenteditable="true" style="font-size:13px;font-weight:700;margin-bottom:6px">Yasin Doğukan Kılıç</h5>
              <p contenteditable="true" style="margin:0">İzmir, Karabağlar · Turkey</p>
              <div style="margin:16px 0">
                <a href="#" style="margin-right:10px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%234267B2'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" width="18" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
                <a href="#" style="margin-right:10px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23000'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='10'%3EX%3C/text%3E%3C/svg%3E" width="18" alt="X" class="editable-img" data-aspect-ratio="1"></a>
                <a href="#"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'%3E%3Crect width='18' height='18' fill='%23E4405F'/%3E%3Ctext x='9' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" width="18" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
              </div>
            </div>
            <div style="flex:1 1 250px;min-width:250px;font-size:12px;line-height:1.5">
              <p contenteditable="true" style="margin:0">You received this email because you signed up on our website or made a purchase from us.</p>
              <p style="margin:10px 0 0"><a href="#unsubscribe" class="editable-link" style="color:#fff;text-decoration:underline">Unsubscribe</a></p>
            </div>
          </div>
        </td></tr>
      </table>
    `
  },

  // ==========================================
  // TEMPLATE 4: TRAVELER NOTES
  // ==========================================
  {
    name: "Traveler - Header",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 0;text-align:center">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Crect width='120' height='60' fill='%2354B8DC'/%3E%3Ctext x='60' y='35' text-anchor='middle' fill='white' font-size='12'%3ETRAVELER%3C/text%3E%3C/svg%3E" width="120" alt="Logo" class="editable-img" data-aspect-ratio="2">
          <div style="margin-top:25px">
            <a href="#features" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">FEATURES</a>
            <a href="#shop" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">SHOP</a>
            <a href="#about" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">ABOUT</a>
            <a href="#community" class="editable-link" style="font-size:15px;font-weight:700;margin:0 20px;text-decoration:none;color:inherit">COMMUNITY</a>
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
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23F4F7FA'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='%23666' font-size='24'%3ETraveler Notes Kapağı%3C/text%3E%3C/svg%3E" alt="Traveler Notes kapağı" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Intro",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <h4 contenteditable="true" style="color:#54B8DC;font-size:16px;font-weight:700;margin-bottom:6px">Discover Traveler Notes</h4>
          <h1 contenteditable="true" style="color:#000;font-size:30px;line-height:1.65;font-weight:700;margin-bottom:10px">Hi world wanderer,</h1>
          <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">
            All the new faces, the beautiful memories, the epic sights — where do they go?
            In your new <strong>Traveler Notes</strong>. This notebook is specially made for travelers and the perfect place
            to store all your thoughts and experiences in.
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
          <h1 contenteditable="true" style="color:#000;font-size:30px;line-height:1.65;font-weight:700">Included With Your Traveler Notes</h1>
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
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3EDEST%3C/text%3E%3C/svg%3E" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">Destination Advice</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">Not sure where to head next? We've got tips!</p>
              </td>
              <td style="width:50%;padding-left:20px;vertical-align:top">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3ECOMM%3C/text%3E%3C/svg%3E" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">Community</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">Find travel companions and chat with travelers worldwide.</p>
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
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='14'%3ETIPS%3C/text%3E%3C/svg%3E" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">Local Tips</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">Our local experts can't wait to tell you about hidden gems.</p>
              </td>
              <td style="width:50%;padding-left:20px;vertical-align:top">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70' viewBox='0 0 70 70'%3E%3Ccircle cx='35' cy='35' r='35' fill='%2354B8DC'/%3E%3Ctext x='35' y='40' text-anchor='middle' fill='white' font-size='12'%3EVOUCHER%3C/text%3E%3C/svg%3E" width="70" alt="" class="editable-img" data-aspect-ratio="1">
                <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;margin:20px 0 8px">Hostel Vouchers</h3>
                <p contenteditable="true" style="font-size:15px;line-height:1.65;color:#6f6f6f">We teamed up with hostels to give you discounts.</p>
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
          <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#54B8DC;border-bottom:2px solid #2c8aab;border-radius:5px;padding:17px 25px;color:#fff;font-size:18px;letter-spacing:.025em;text-decoration:none">Get My Traveler Notes</a>
        </td></tr>
      </table>
    `
  },
  {
    name: "Traveler - Community",
    html: `
      <table style="max-width:640px;margin:0 auto;background:#fff;width:100%">
        <tr><td style="padding:40px 50px;text-align:center">
          <h3 contenteditable="true" style="color:#54B8DC;font-size:20px;font-weight:700;margin-bottom:20px">Join 300+ community members</h3>
          <div style="margin-bottom:25px">
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%234267B2'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='12'%3Ef%3C/text%3E%3C/svg%3E" width="24" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23000'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='12'%3EX%3C/text%3E%3C/svg%3E" width="24" alt="X" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 5px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%23E4405F'/%3E%3Ctext x='12' y='15' text-anchor='middle' fill='white' font-size='10'%3EIG%3C/text%3E%3C/svg%3E" width="24" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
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
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='30' viewBox='0 0 60 30'%3E%3Crect width='60' height='30' fill='%2354B8DC'/%3E%3Ctext x='30' y='20' text-anchor='middle' fill='white' font-size='8'%3ELOGO%3C/text%3E%3C/svg%3E" width="60" alt="Logo" class="editable-img" data-aspect-ratio="2" style="margin-bottom:25px">
          <h5 contenteditable="true" style="color:#000;font-size:14px;font-weight:700;margin-bottom:6px">Yasin Doğukan Kılıç</h5>
          <p contenteditable="true" style="font-size:12px;line-height:1.5">İzmir, Karabağlar • Turkey</p>
          <p contenteditable="true" style="font-size:12px;line-height:1.5">You received this e-mail because you signed up on our website or made a purchase from us.</p>
          <p style="font-size:12px;line-height:1.5"><a href="#unsubscribe" class="editable-link" style="color:#515856;text-decoration:underline">Unsubscribe</a></p>
        </td></tr>
      </table>
    `
  },
  // Yeni Email Template Blokları - emailBlocks.js'e eklenecek

// ==========================================
// TEMPLATE 5: KONSER ETKİNLİĞİ
// ==========================================
{
  name: "Konser - Header",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#1a1a1a;color:#fff;width:100%">
      <tr><td style="padding:30px 50px;text-align:center">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23ff6b6b'/%3E%3Ctext x='40' y='50' text-anchor='middle' fill='white' font-size='16'%3E♪%3C/text%3E%3C/svg%3E" width="80" alt="Logo" class="editable-img" data-aspect-ratio="1">
        <h4 contenteditable="true" style="color:#ff6b6b;font-size:14px;font-weight:700;margin:20px 0 0;letter-spacing:2px">LIVE MUSIC PRESENTS</h4>
      </td></tr>
    </table>
  `
},
{
  name: "Konser - Ana Başlık",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#1a1a1a;color:#fff;width:100%">
      <tr><td style="padding:50px 50px;text-align:center">
        <h1 contenteditable="true" style="font-size:48px;line-height:1.1;font-weight:900;margin:0 0 20px;color:#fff">ROCK THE NIGHT</h1>
        <h2 contenteditable="true" style="font-size:24px;line-height:1.3;font-weight:400;margin:0 0 30px;color:#ff6b6b">Live Concert Experience</h2>
        <p contenteditable="true" style="font-size:16px;line-height:1.6;color:#ccc;margin:0 0 40px">
          Unutulmaz bir gece için hazır mısın? En sevdiğin şarkıları canlı performansla deneyimle. Sahne ışıkları, müzik ve enerji dolu bir atmosfer seni bekliyor!
        </p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#ff6b6b;color:#fff;font-size:18px;font-weight:700;padding:20px 40px;text-decoration:none;border-radius:50px;letter-spacing:1px">BİLET AL</a>
      </td></tr>
    </table>
  `
},
{
  name: "Konser - Hero Image",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#1a1a1a;width:100%">
      <tr><td>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23ff6b6b'/%3E%3Cstop offset='100%25' stop-color='%231a1a1a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='400' fill='url(%23grad)'/%3E%3Ctext x='320' y='200' text-anchor='middle' fill='white' font-size='28' font-weight='bold'%3EKonser Sahnesi%3C/text%3E%3C/svg%3E" alt="Konser sahnesi" class="editable-img" data-aspect-ratio="1.6" style="width:100%;height:auto;display:block">
      </td></tr>
    </table>
  `
},
{
  name: "Konser - Etkinlik Detayları",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#2a2a2a;color:#fff;width:100%">
      <tr><td style="padding:50px 50px">
        <h3 contenteditable="true" style="color:#ff6b6b;font-size:24px;font-weight:700;margin:0 0 30px;text-align:center">ETKİNLİK DETAYLARI</h3>
        <table style="width:100%">
          <tr>
            <td style="width:50%;padding:20px;background:#333;border-radius:10px;margin-right:10px">
              <h4 contenteditable="true" style="color:#ff6b6b;font-size:16px;font-weight:700;margin:0 0 10px">📅 TARİH & SAAT</h4>
              <p contenteditable="true" style="font-size:14px;color:#ccc;margin:0">15 Haziran 2024<br>20:00 - 23:00</p>
            </td>
            <td style="width:50%;padding:20px;background:#333;border-radius:10px;margin-left:10px">
              <h4 contenteditable="true" style="color:#ff6b6b;font-size:16px;font-weight:700;margin:0 0 10px">📍 MEKAN</h4>
              <p contenteditable="true" style="font-size:14px;color:#ccc;margin:0">İzmir Arena<br>Bayraklı, İzmir</p>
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
          <a href="#" style="margin:0 8px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='11'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
          <a href="#" style="margin:0 8px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='10'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
          <a href="#" style="margin:0 8px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Ccircle cx='11' cy='11' r='11' fill='%23ff6b6b'/%3E%3Ctext x='11' y='15' text-anchor='middle' fill='white' font-size='8'%3EYT%3C/text%3E%3C/svg%3E" alt="YouTube" class="editable-img" data-aspect-ratio="1"></a>
        </div>
        <h5 contenteditable="true" style="font-size:16px;font-weight:700;margin-bottom:8px;color:#ff6b6b">Rock Music Events</h5>
        <p contenteditable="true" style="font-size:12px;line-height:1.5;margin-bottom:15px;color:#ccc">İzmir, Türkiye</p>
        <p style="font-size:11px;line-height:1.5;color:#666">
          <a href="#unsubscribe" class="editable-link" style="color:#ff6b6b;text-decoration:underline">Abonelikten çık</a>
        </p>
      </td></tr>
    </table>
  `
},

// ==========================================
// TEMPLATE 6: YEMEK FESTİVALİ
// ==========================================
{
  name: "Yemek - Header Logo",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#ffeaa7;width:100%">
      <tr><td style="padding:40px 0;text-align:center">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60' viewBox='0 0 100 60'%3E%3Crect width='100' height='60' fill='%23e17055'/%3E%3Ctext x='50' y='38' text-anchor='middle' fill='white' font-size='16' font-weight='bold'%3EFOOD%3C/text%3E%3C/svg%3E" width="100" alt="Yemek Festivali Logo" class="editable-img" data-aspect-ratio="1.67">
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
        <h4 contenteditable="true" style="color:#e17055;font-size:18px;font-weight:700;margin:0 0 15px;letter-spacing:3px">LEZZETİN ZİRVESİ</h4>
        <h1 contenteditable="true" style="font-size:42px;line-height:1.2;font-weight:900;margin:0 0 20px;color:#2d3436">Gastronomi Festivali</h1>
        <p contenteditable="true" style="font-size:18px;line-height:1.6;color:#636e72;margin:0 0 35px">
          Şehrin en iyi şeflerinden özel tarifler, canlı yemek gösterileri ve unutulmaz tat deneyimleri bir arada!
        </p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#e17055;color:#fff;font-size:16px;font-weight:700;padding:18px 35px;text-decoration:none;border-radius:25px;box-shadow:0 4px 15px rgba(225,112,85,0.3)">FESTİVALE KATIL</a>
      </td></tr>
    </table>
  `
},
{
  name: "Yemek - Hero İmage",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#ffeaa7;width:100%">
      <tr><td>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect width='640' height='360' fill='%23fab1a0'/%3E%3Ctext x='320' y='180' text-anchor='middle' fill='%23e17055' font-size='26' font-weight='bold'%3EYemek Festivali%3C/text%3E%3C/svg%3E" alt="Yemek festivali" class="editable-img" data-aspect-ratio="1.78" style="width:100%;height:auto;display:block">
      </td></tr>
    </table>
  `
},
{
  name: "Yemek - Özellikler",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#fab1a0;width:100%">
      <tr><td style="padding:50px 30px">
        <h2 contenteditable="true" style="text-align:center;font-size:28px;color:#2d3436;margin:0 0 40px;font-weight:700">Festivalde Neler Var?</h2>
        <table style="width:100%">
          <tr>
            <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🍳%3C/text%3E%3C/svg%3E" width="50" alt="" class="editable-img" data-aspect-ratio="1">
              <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">Canlı Yemek Şovları</h3>
              <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">Ünlü şeflerden canlı yemek hazırlama gösterileri</p>
            </td>
            <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🍽️%3C/text%3E%3C/svg%3E" width="50" alt="" class="editable-img" data-aspect-ratio="1">
              <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">Lezzet Turu</h3>
              <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">50+ farklı mutfaktan özel tatlar keşfedin</p>
            </td>
            <td style="width:33.33%;padding:0 15px;text-align:center;vertical-align:top">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='25' fill='%23e17055'/%3E%3Ctext x='25' y='32' text-anchor='middle' fill='white' font-size='16'%3E🏆%3C/text%3E%3C/svg%3E" width="50" alt="" class="editable-img" data-aspect-ratio="1">
              <h3 contenteditable="true" style="font-size:18px;margin:15px 0 10px;color:#2d3436;font-weight:700">Yarışmalar</h3>
              <p contenteditable="true" style="font-size:14px;color:#636e72;line-height:1.5">Yemek yarışmaları ve ödüllü etkinlikler</p>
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
        <h3 contenteditable="true" style="font-size:24px;margin:0 0 20px;color:#ffeaa7">Lezzet Yolculuğuna Hazır mısın?</h3>
        <p contenteditable="true" style="font-size:16px;line-height:1.6;margin:0 0 30px;color:#ddd">Sınırlı sayıda bilet! Hemen yerini ayırt.</p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#e17055;color:#fff;font-size:18px;font-weight:700;padding:20px 40px;text-decoration:none;border-radius:25px;margin-bottom:40px">BİLETİMİ AL</a>
        
        <div style="border-top:1px solid #555;padding-top:30px">
          <div style="margin-bottom:20px">
            <a href="#" style="margin:0 8px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23e17055'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='10'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
            <a href="#" style="margin:0 8px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='20' height='20' fill='%23e17055'/%3E%3Ctext x='10' y='13' text-anchor='middle' fill='white' font-size='8'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
          </div>
          <h5 contenteditable="true" style="font-size:14px;font-weight:700;margin:0 0 5px;color:#ffeaa7">Gastronomi Festivali</h5>
          <p contenteditable="true" style="font-size:12px;margin:0;color:#999">İzmir, Türkiye</p>
          <p style="font-size:11px;margin:10px 0 0;color:#666">
            <a href="#unsubscribe" class="editable-link" style="color:#e17055;text-decoration:underline">Abonelikten çık</a>
          </p>
        </div>
      </td></tr>
    </table>
  `
},

// ==========================================
// TEMPLATE 7: WORKSHOP EĞİTİMİ
// ==========================================
{
  name: "Workshop - Header",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
      <tr><td style="padding:30px 50px;text-align:center;border-bottom:2px solid #6c5ce7">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='50' viewBox='0 0 90 50'%3E%3Crect width='90' height='50' fill='%236c5ce7'/%3E%3Ctext x='45' y='32' text-anchor='middle' fill='white' font-size='14' font-weight='bold'%3EWORKSHOP%3C/text%3E%3C/svg%3E" width="90" alt="Workshop Logo" class="editable-img" data-aspect-ratio="1.8">
      </td></tr>
    </table>
  `
},
{
  name: "Workshop - Başlık",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#f8f9ff;width:100%">
      <tr><td style="padding:60px 50px;text-align:center">
        <h4 contenteditable="true" style="color:#6c5ce7;font-size:16px;font-weight:600;margin:0 0 15px;letter-spacing:2px">ÖĞREN • UYGULA • GELİŞ</h4>
        <h1 contenteditable="true" style="font-size:36px;line-height:1.3;font-weight:800;margin:0 0 25px;color:#2d3748">Digital Marketing Workshop</h1>
        <p contenteditable="true" style="font-size:18px;line-height:1.7;color:#4a5568;margin:0 0 40px;max-width:500px;margin-left:auto;margin-right:auto">
          Günümüzün en önemli becerilerinden birini öğrenin. Uzman eğitmenlerle birlikte pratik uygulamalar yapın.
        </p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#6c5ce7;color:#fff;font-size:16px;font-weight:600;padding:16px 32px;text-decoration:none;border-radius:8px;box-shadow:0 4px 12px rgba(108,92,231,0.3)">KAYIT OL</a>
      </td></tr>
    </table>
  `
},
{
  name: "Workshop - Program",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
      <tr><td style="padding:50px 50px">
        <h2 contenteditable="true" style="text-align:center;font-size:28px;color:#2d3748;margin:0 0 40px;font-weight:700">Workshop Programı</h2>
        <table style="width:100%;border-collapse:separate;border-spacing:0 15px">
          <tr>
            <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
              <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">09:00 - 10:30 | Temel Kavramlar</h3>
              <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">Digital marketing'in temelleri, stratejiler ve güncel trendler</p>
            </td>
          </tr>
          <tr>
            <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
              <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">11:00 - 12:30 | Pratik Uygulama</h3>
              <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">Gerçek projeler üzerinde çalışma ve kampanya oluşturma</p>
            </td>
          </tr>
          <tr>
            <td style="background:#f8f9ff;padding:25px;border-radius:10px;border-left:4px solid #6c5ce7">
              <h3 contenteditable="true" style="color:#6c5ce7;font-size:18px;margin:0 0 8px;font-weight:700">14:00 - 15:30 | İleri Teknikler</h3>
              <p contenteditable="true" style="font-size:14px;color:#4a5568;margin:0;line-height:1.6">Analytics, optimizasyon ve ROI ölçümleme yöntemleri</p>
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
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23ffffff'/%3E%3Ctext x='40' y='50' text-anchor='middle' fill='%236c5ce7' font-size='20'%3E👨‍🏫%3C/text%3E%3C/svg%3E" width="80" alt="Eğitmen" class="editable-img" data-aspect-ratio="1">
        <h3 contenteditable="true" style="font-size:24px;margin:20px 0 10px;font-weight:700">Ahmet Yılmaz</h3>
        <h4 contenteditable="true" style="font-size:16px;margin:0 0 20px;color:#e2e8f0;font-weight:400">Senior Digital Marketing Manager</h4>
        <p contenteditable="true" style="font-size:16px;line-height:1.6;margin:0;color:#e2e8f0;max-width:400px;margin-left:auto;margin-right:auto">
          10+ yıllık deneyim, 500+ başarılı proje ve dünyaca ünlü markaların güvendiği uzman.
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
        <h3 contenteditable="true" style="font-size:22px;margin:0 0 15px;color:#6c5ce7">Şimdi Kayıt Ol, Geleceğini Şekillendir!</h3>
        <p contenteditable="true" style="font-size:14px;margin:0 0 25px;color:#cbd5e0">Erken kayıt indiriminden faydalanmak için acele et.</p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#6c5ce7;color:#fff;font-size:16px;font-weight:600;padding:18px 35px;text-decoration:none;border-radius:8px;margin-bottom:30px">HEMEN KAYIT OL</a>
        
        <div style="border-top:1px solid #4a5568;padding-top:25px">
          <p contenteditable="true" style="font-size:12px;margin:0 0 10px;color:#718096">Digital Workshop Academy</p>
          <p contenteditable="true" style="font-size:12px;margin:0 0 15px;color:#718096">İzmir, Türkiye</p>
          <p style="font-size:11px;margin:0;color:#4a5568">
            <a href="#unsubscribe" class="editable-link" style="color:#6c5ce7;text-decoration:underline">Abonelikten çık</a>
          </p>
        </div>
      </td></tr>
    </table>
  `
},

// ==========================================
// TEMPLATE 8: SANAT SERGİSİ
// ==========================================
{
  name: "Sanat - Header",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#000000;width:100%">
      <tr><td style="padding:40px 50px;text-align:center">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='none' stroke='%23ffffff' stroke-width='2'/%3E%3Ctext x='30' y='38' text-anchor='middle' fill='white' font-size='16'%3E🎨%3C/text%3E%3C/svg%3E" width="60" alt="Galeri Logo" class="editable-img" data-aspect-ratio="1">
        <h4 contenteditable="true" style="color:#fff;font-size:14px;font-weight:300;margin:25px 0 0;letter-spacing:4px">CONTEMPORARY ART GALLERY</h4>
      </td></tr>
    </table>
  `
},
{
  name: "Sanat - Ana Başlık",
  html: `
    <table style="max-width:640px;margin:0 auto;background:#ffffff;width:100%">
      <tr><td style="padding:60px 50px;text-align:center">
        <h1 contenteditable="true" style="font-size:38px;line-height:1.2;font-weight:300;margin:0 0 20px;color:#000;letter-spacing:1px">MODERN SANAT</h1>
        <h2 contenteditable="true" style="font-size:24px;line-height:1.4;font-weight:700;margin:0 0 30px;color:#000;letter-spacing:2px">KOLLEKTIF SERGİSİ</h2>
        <div style="width:80px;height:2px;background:#000;margin:0 auto 30px"></div>
        <p contenteditable="true" style="font-size:16px;line-height:1.8;color:#333;margin:0 0 40px;max-width:450px;margin-left:auto;margin-right:auto;font-weight:300">
          Çağdaş sanatın öncü isimlerinden seçili eserler. Renk, form ve anlamın buluştuğu bu özel sergide sanatın sınırlarını keşfedin.
        </p>
        <a href="#" class="btn editable-link" contenteditable="true" style="display:inline-block;background:#000;color:#fff;font-size:14px;font-weight:400;padding:15px 40px;text-decoration:none;letter-spacing:2px;border:none">SERGİYİ ZİYARET ET</a>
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
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='290' height='200' viewBox='0 0 290 200'%3E%3Crect width='290' height='200' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='145' y='105' text-anchor='middle' fill='%23666' font-size='14'%3ESanat Eseri 1%3C/text%3E%3C/svg%3E" alt="Sanat eseri 1" class="editable-img" data-aspect-ratio="1.45" style="width:100%;height:auto;display:block">
            </td>
            <td style="width:50%;padding:10px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='290' height='200' viewBox='0 0 290 200'%3E%3Crect width='290' height='200' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='145' y='105' text-anchor='middle' fill='%23666' font-size='14'%3ESanat Eseri 2%3C/text%3E%3C/svg%3E" alt="Sanat eseri 2" class="editable-img" data-aspect-ratio="1.45" style="width:100%;height:auto;display:block">
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding:20px 10px 10px">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='180' viewBox='0 0 600 180'%3E%3Crect width='600' height='180' fill='%23e8e8e8' stroke='%23000' stroke-width='1'/%3E%3Ctext x='300' y='95' text-anchor='middle' fill='%23666' font-size='16'%3EPanoramik Sanat Eseri%3C/text%3E%3C/svg%3E" alt="Panoramik sanat eseri" class="editable-img" data-aspect-ratio="3.33" style="width:100%;height:auto;display:block">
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
        <h3 contenteditable="true" style="font-size:24px;font-weight:300;margin:0 0 40px;color:#000;letter-spacing:1px">SERGİ DETAYLARI</h3>
        <table style="width:100%;max-width:400px;margin:0 auto">
          <tr>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
              <strong style="font-size:14px;color:#000;font-weight:500">TARİH</strong>
            </td>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
              <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">15 Haziran - 30 Temmuz</span>
            </td>
          </tr>
          <tr>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
              <strong style="font-size:14px;color:#000;font-weight:500">SAAT</strong>
            </td>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
              <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">10:00 - 18:00</span>
            </td>
          </tr>
          <tr>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:left">
              <strong style="font-size:14px;color:#000;font-weight:500">MEKAN</strong>
            </td>
            <td style="padding:15px 0;border-bottom:1px solid #eee;text-align:right">
              <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">Modern Sanat Galerisi</span>
            </td>
          </tr>
          <tr>
            <td style="padding:15px 0;text-align:left">
              <strong style="font-size:14px;color:#000;font-weight:500">GİRİŞ</strong>
            </td>
            <td style="padding:15px 0;text-align:right">
              <span contenteditable="true" style="font-size:14px;color:#666;font-weight:300">Ücretsiz</span>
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
        <h4 contenteditable="true" style="font-size:16px;font-weight:300;margin:0 0 30px;letter-spacing:3px">MODERN SANAT GALERİSİ</h4>
        <div style="width:60px;height:1px;background:#fff;margin:0 auto 30px"></div>
        <p contenteditable="true" style="font-size:12px;line-height:1.6;margin:0 0 20px;color:#ccc;font-weight:300">Alsancak, İzmir<br>www.modernsanatgalerisi.com</p>
        <div style="margin:30px 0">
          <a href="#" style="margin:0 15px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3Ctext x='8' y='11' text-anchor='middle' fill='white' font-size='8'%3Ef%3C/text%3E%3C/svg%3E" alt="Facebook" class="editable-img" data-aspect-ratio="1"></a>
          <a href="#" style="margin:0 15px"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='none' stroke='%23ffffff' stroke-width='1'/%3E%3Ctext x='8' y='11' text-anchor='middle' fill='white' font-size='6'%3EIG%3C/text%3E%3C/svg%3E" alt="Instagram" class="editable-img" data-aspect-ratio="1"></a>
        </div>
        <p style="font-size:10px;margin:0;color:#666;font-weight:300">
          <a href="#unsubscribe" class="editable-link" style="color:#999;text-decoration:underline">Abonelikten çık</a>
        </p>
      </td></tr>
    </table>
  `
}
];

