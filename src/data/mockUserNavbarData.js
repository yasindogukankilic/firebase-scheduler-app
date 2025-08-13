// Event Discovery Navbar Data
export const mockUserNavbarData = {
  logo: {
    text: "BiletInvite",
    iconText: "BI"
  },
  mainCategories: [
    {
      id: 'konserler',
      name: 'Konserler',
      subcategories: ['Pop', 'Hip-Hop/Rap', 'Elektronik', 'Jazz', 'Klasik', 'Rock', 'Alternative', 'Metal']
    },
    {
      id: 'spor',
      name: 'Spor',
      subcategories: ['Futbol', 'Basketbol', 'Voleybol', 'Tenis', 'Formula 1', 'Atletizm', 'Yüzme', 'Boks']
    },
    {
      id: 'tiyatro',
      name: 'Tiyatro',
      subcategories: ['Tiyatro', 'Stand-up', 'Müzikal', 'Opera', 'Bale', 'Dans', 'Çocuk Tiyatrosu', 'Deneysel']
    }
  ],
  moreCategories: [
    {
      id: 'aile',
      name: 'Aile',
      subcategories: ['Çocuk Etkinlikleri', 'Aile Konserleri', 'Çocuk Tiyatrosu', 'Eğitici Etkinlikler', 'Atölyeler', 'Festival']
    },
    {
      id: 'sanat',
      name: 'Sanat & Kültür',
      subcategories: ['Sergi', 'Sanat Galerisi', 'Fotoğraf', 'Heykel', 'Resim', 'Kültür Turu', 'Edebiyat', 'Film']
    },
    {
      id: 'egitim',
      name: 'Eğitim & Seminer',
      subcategories: ['İş Dünyası', 'Teknoloji', 'Kişisel Gelişim', 'Sağlık', 'Finans', 'Girişimcilik', 'Pazarlama', 'Tasarım']
    },
    {
      id: 'workshop',
      name: 'Atölye & Workshop',
      subcategories: ['Yaratıcılık', 'El Sanatları', 'Teknoloji', 'Mutfak', 'Fotoğrafçılık', 'Yazarlık']
    },
    {
      id: 'festival',
      name: 'Festival',
      subcategories: ['Müzik Festivali', 'Sanat Festivali', 'Yemek Festivali', 'Teknoloji', 'Kültür']
    }
  ],
  searchConfig: {
    placeholder: "Sanatçı, etkinlik veya mekan ara...",
    showOnMobile: true
  },
  locationConfig: {
    city: "İzmir",
    showLocationButton: true
  },
  actions: [
    {
      type: 'cart',
      itemCount: 2,
      showOnMobile: true
    },
    {
      type: 'login',
      text: 'Giriş',
      showOnMobile: true
    }
  ]
};