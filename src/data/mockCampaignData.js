export const mockCampaignData = [
  {
    id: 1,
    name: "Yaz Konseri Duyuru Kampanyası",
    date: "2025-05-15",
    status: "completed",
    type: "standard",
    stats: {
      totalSent: 15420,
      deliveryRate: 97.8,
      deliveredCount: 15081,
      openRate: 24.5,
      openCount: 3774,
      clickRate: 8.2,
      clickCount: 1264
    },
    template: {
      subject: "🎵 Bu Yaz Unutulmaz Bir Müzik Deneyimi Sizi Bekliyor!",
      previewText: "En sevdiğiniz sanatçılarla dolu bir yaz konseri...",
      content: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #dc2626, #b91c1c); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">🎵 YAZ KONSERİ 2025</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">En büyük müzik etkinliği yaklaşıyor!</p>
          </div>
          <div style="padding: 30px; background: white; color: #333;">
            <h2 style="color: #dc2626;">Sevgili Müzik Severleri,</h2>
            <p>Bu yaz sizleri eşsiz bir müzik deneyimi bekliyor. Türkiye'nin en sevilen sanatçıları bir arada!</p>
            <div style="background: #f3f4f6; padding: 20px; margin: 20px 0; border-radius: 8px;">
              <h3 style="margin-top: 0; color: #dc2626;">📅 Etkinlik Detayları</h3>
              <p><strong>Tarih:</strong> 15-16 Temmuz 2025</p>
              <p><strong>Mekan:</strong> İstanbul Konseri Alanı</p>
              <p><strong>Saatler:</strong> 19:00 - 02:00</p>
            </div>
            <div style="text-align: center; margin: 30px 0;">
              <a href="#" style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold;">🎫 BİLET AL</a>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: 2,
    name: "Erken Kuş İndirimi Kampanyası",
    date: "2025-05-10",
    status: "completed",
    type: "premium",
    stats: {
      totalSent: 8765,
      deliveryRate: 98.5,
      deliveredCount: 8634,
      openRate: 31.2,
      openCount: 2735,
      clickRate: 12.8,
      clickCount: 1122
    },
    template: {
      subject: "⏰ Son 24 Saat! %40 İndirim Fırsatını Kaçırmayın",
      previewText: "Erken kuş indirimi sadece bugün geçerli...",
      content: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #dc2626; color: white; padding: 20px; text-align: center;">
            <h1 style="margin: 0;">⏰ SON 24 SAAT!</h1>
            <p style="margin: 10px 0 0 0; font-size: 18px;">%40 İndirim Fırsatı</p>
          </div>
          <div style="padding: 30px; background: white;">
            <h2 style="color: #dc2626;">Fırsatı Kaçırmayın!</h2>
            <p>Erken kuş kampanyamız sadece bugün geçerli. Tüm etkinliklerde %40'a varan indirim!</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="#" style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px;">İNDİRİMİ KULLAN</a>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: 3,
    name: "Hafta Sonu Özel Etkinlik Duyurusu",
    date: "2025-05-18",
    status: "sending",
    type: "standard",
    progress: {
      sent: 8340,
      total: 12340,
      percentage: 67.6,
      estimatedCompletion: "2025-05-22T16:30:00Z",
      queueRemaining: 4000
    },
    stats: {
      totalSent: 12340,
      deliveryRate: 96.2,
      deliveredCount: 8021,
      openRate: 18.7,
      openCount: 1500,
      clickRate: 5.4,
      clickCount: 451
    },
    template: {
      subject: "🌟 Hafta Sonu Sizleri Özel Bir Etkinlik Bekliyor!",
      previewText: "Bu hafta sonu unutulmaz anlar yaşayın...",
      content: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(45deg, #dc2626, #ef4444); color: white; padding: 25px; text-align: center;">
            <h1 style="margin: 0;">🌟 HAFTA SONU ÖZELİ</h1>
          </div>
          <div style="padding: 30px; background: white;">
            <p>Bu hafta sonu sizleri özel bir etkinlik bekliyor...</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="#" style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px;">DETAYLAR</a>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: 4,
    name: "VIP Üye Özel Davet Kampanyası",
    date: "2025-05-20",
    status: "draft",
    type: "premium",
    stats: {
      totalSent: 0,
      deliveryRate: 0,
      deliveredCount: 0,
      openRate: 0,
      openCount: 0,
      clickRate: 0,
      clickCount: 0
    },
    template: {
      subject: "🌟 Sadece VIP Üyelerimize Özel Davet",
      previewText: "Eksklüzif etkinliğimize davetlisiniz...",
      content: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #fbbf24, #f59e0b); color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0; font-size: 28px;">🌟 VIP ÖZEL DAVET</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Sadece seçkin üyelerimiz için</p>
          </div>
          <div style="padding: 30px; background: white;">
            <h2 style="color: #f59e0b;">Değerli VIP Üyemiz,</h2>
            <p>Sizleri eksklüzif etkinliğimize davet ediyoruz...</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="#" style="background: #f59e0b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px;">DAVET KABUL ET</a>
            </div>
          </div>
        </div>
      `
    }
  },
  {
    id: 5,
    name: "Aylık Bülten - Mayıs 2025",
    date: "2025-05-01",
    status: "scheduled",
    type: "standard",
    scheduledDate: "2025-05-25T09:00:00Z",
    stats: {
      totalSent: 0,
      deliveryRate: 0,
      deliveredCount: 0,
      openRate: 0,
      openCount: 0,
      clickRate: 0,
      clickCount: 0
    },
    template: {
      subject: "📰 Mayıs Ayı Etkinlik Bülteni",
      previewText: "Bu ay sizleri bekleyen harika etkinlikler...",
      content: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #dc2626; color: white; padding: 30px; text-align: center;">
            <h1 style="margin: 0;">📰 MAYIS BÜLTENİ</h1>
          </div>
          <div style="padding: 30px; background: white;">
            <h2 style="color: #dc2626;">Bu Ay Sizleri Bekleyen Etkinlikler</h2>
            <p>Mayıs ayında gerçekleşecek tüm etkinlikler...</p>
          </div>
        </div>
      `
    }
  }
];