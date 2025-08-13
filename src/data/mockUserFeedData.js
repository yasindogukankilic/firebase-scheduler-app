// data/mockUserFeedData.js

export const mockBlogs = [
  {
    id: 1,
    title: "Yoga ile İç Huzuru Bulmanın 10 Yolu",
    excerpt: "Modern yaşamın stresinden uzaklaşmak ve iç huzurunuzu bulmak için yoga pratiğinin size sunduğu muhteşem faydaları keşfedin. Bu rehberde, günlük hayatınıza entegre edebileceğiniz pratik yoga teknikleri bulacaksınız.",
    featuredImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    category: "Yoga",
    author: {
      name: "Ayşe Yılmaz",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b17c?w=40&h=40&fit=crop&crop=face"
    },
    publishedAt: "2024-03-15T10:30:00Z",
    readTime: "5 dk",
    tags: ["yoga", "meditasyon", "huzur", "wellness", "zihin"]
  },
  {
    id: 2,
    title: "Sağlıklı Beslenme: Başlangıç Rehberi",
    excerpt: "Sağlıklı yaşam tarzının temelini oluşturan doğru beslenme alışkanlıkları hakkında bilmeniz gereken her şey. Pratik öneriler ve kolay tariflerle beslenme düzeninizi iyileştirin.",
    featuredImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
    category: "Beslenme",
    author: {
      name: "Dr. Mehmet Özkan"
    },
    publishedAt: "2024-03-10T14:20:00Z",
    readTime: "8 dk",
    tags: ["beslenme", "sağlık", "yaşam", "diet", "wellness"]
  },
  {
    id: 3,
    title: "Evde Meditasyon Pratiği Nasıl Yapılır?",
    excerpt: "Evinizin konforunda meditasyon yaparak günlük stresinizi azaltın ve zihinsel berraklığınızı artırın. Başlangıç seviyesinden ileri tekniklere kadar her şey bu rehberde.",
    featuredImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    category: "Meditasyon",
    author: {
      name: "Zeynep Aktaş",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
    },
    publishedAt: "2024-03-08T16:45:00Z",
    readTime: "6 dk",
    tags: ["meditasyon", "zihin", "huzur", "stres", "mindfulness"]
  },
  {
    id: 4,
    title: "Spor ve Fitness: Motivasyon Rehberi",
    excerpt: "Düzenli egzersiz alışkanlığı kazanmak ve motivasyonunuzu sürdürmek için pratik ipuçları. Başlangıçtan profesyonel seviyeye kadar rehberiniz.",
    featuredImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    category: "Spor",
    author: {
      name: "Can Demir",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
    },
    publishedAt: "2024-03-05T09:15:00Z",
    readTime: "7 dk",
    tags: ["spor", "fitness", "motivasyon", "egzersiz"]
  },
  {
    id: 5,
    title: "Aromaterapi ile Doğal Iyileşme",
    excerpt: "Esansiyel yağların gücünü keşfedin ve doğal yollarla iyileşme sürecinizi destekleyin. Evde uygulayabileceğiniz aromaterapi teknikleri.",
    featuredImage: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=600&h=400&fit=crop",
    category: "Wellness",
    author: {
      name: "Elif Çelik"
    },
    publishedAt: "2024-03-03T11:30:00Z",
    readTime: "4 dk",
    tags: ["aromaterapi", "doğal", "iyileşme", "esansiyel yağ"]
  }
];

export const mockHeroEvents = [
  {
    id: 1,
    title: "Transform Your Life with Yoga",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
    category: "Özel Etkinlik",
    rating: 4.9,
    reviewCount: 234,
    ctaText: "Hemen Katıl"
  },
  {
    id: 2,
    title: "Wellness Weekend Retreat",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=600&fit=crop",
    category: "Retreat",
    rating: 4.8,
    reviewCount: 156,
    ctaText: "Rezervasyon Yap"
  },
  {
    id: 3,
    title: "Healthy Living Workshop Series",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=600&fit=crop",
    category: "Workshop Serisi",
    rating: 4.7,
    reviewCount: 89,
    ctaText: "Serimize Katıl"
  },
  {
    id: 4,
    title: "Mindfulness & Meditation Intensive",
    image: "https://images.unsplash.com/photo-1602192103153-b5d1166c2a23?w=1200&h=600&fit=crop",
    category: "Intensif Program",
    rating: 4.9,
    reviewCount: 312,
    ctaText: "Program Detayları"
  }
];

export const mockRecommendedEvents = [
  {
    id: 1,
    title: "Sunrise Yoga Session",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    category: "Yoga",
    rating: 4.8,
    reviewCount: 156,
    badge: "Popüler",
    instructor: "Ayşe Yılmaz",
    location: "Yoga Studio, İstanbul",
    date: "15 Mart",
    time: "07:00",
    price: "₺75",
    originalPrice: "₺90",
    ctaText: "Hemen Rezervasyon Yap"
  },
  {
    id: 2,
    title: "Mindfulness Meditation Workshop",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    category: "Meditasyon",
    rating: 4.9,
    reviewCount: 89,
    badge: "Yeni",
    instructor: "Dr. Mehmet Özkan",
    location: "Online",
    date: "18 Mart",
    time: "19:00",
    price: "₺50",
    ctaText: "Workshop'a Katıl"
  },
  {
    id: 3,
    title: "Pilates Reformer Class",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    category: "Pilates",
    rating: 4.7,
    reviewCount: 203,
    instructor: "Selin Kaya",
    location: "Fitness Center, Ankara",
    date: "20 Mart",
    time: "18:30",
    price: "₺85",
    originalPrice: "₺100"
  },
  {
    id: 4,
    title: "Nutrition Workshop",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
    category: "Beslenme",
    rating: 4.6,
    reviewCount: 124,
    badge: "İndirim",
    instructor: "Dyt. Elif Yıldız",
    location: "Wellness Center, İzmir",
    date: "22 Mart",
    time: "14:00",
    price: "₺60",
    originalPrice: "₺80"
  },
  {
    id: 5,
    title: "Advanced Vinyasa Flow",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=400&fit=crop",
    category: "Yoga",
    rating: 4.8,
    reviewCount: 178,
    badge: "İleri Seviye",
    instructor: "Murat Yıldırım",
    location: "Power Yoga Studio, Bursa",
    date: "25 Mart",
    time: "19:30",
    price: "₺95",
    ctaText: "Seviye Testi Al"
  },
  {
    id: 6,
    title: "Breathwork & Sound Healing",
    image: "https://images.unsplash.com/photo-1602192103153-b5d1166c2a23?w=600&h=400&fit=crop",
    category: "Healing",
    rating: 4.9,
    reviewCount: 67,
    badge: "Sınırlı",
    instructor: "Aylin Duman",
    location: "Healing Center, Antalya",
    date: "28 Mart",
    time: "20:00",
    price: "₺120",
    originalPrice: "₺150"
  }
];

export const mockRecentItems = [
  {
    id: 1,
    title: "Morning Yoga Flow",
    subtitle: "Başlangıç Seviyesi",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=40&h=40&fit=crop",
    category: "Yoga",
    badge: "Yeni",
    viewedAt: "2024-03-15T10:30:00Z"
  },
  {
    id: 2,
    title: "Mindfulness Meditation",
    subtitle: "İleri Seviye",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=40&h=40&fit=crop",
    category: "Meditasyon",
    viewedAt: "2024-03-14T15:45:00Z"
  },
  {
    id: 3,
    title: "Healthy Meal Planning",
    subtitle: "Kişiselleştirilmiş",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=40&h=40&fit=crop",
    category: "Beslenme",
    badge: "Popüler",
    viewedAt: "2024-03-13T12:20:00Z"
  },
  {
    id: 4,
    title: "Core Strengthening Pilates",
    subtitle: "Orta Seviye",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop",
    category: "Pilates",
    viewedAt: "2024-03-12T08:15:00Z"
  },
  {
    id: 5,
    title: "Aromatherapy Basics",
    subtitle: "Workshop",
    image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=40&h=40&fit=crop",
    category: "Wellness",
    viewedAt: "2024-03-11T16:30:00Z"
  },
  {
    id: 6,
    title: "HIIT Cardio Workout",
    subtitle: "Yüksek Yoğunluk",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=40&h=40&fit=crop",
    category: "Fitness",
    badge: "Trending",
    viewedAt: "2024-03-10T07:45:00Z"
  },
  {
    id: 7,
    title: "Sleep & Recovery Guide",
    subtitle: "Rehber",
    image: "https://images.unsplash.com/photo-1618269260177-73e9a59ae0d2?w=40&h=40&fit=crop",
    category: "Wellness",
    viewedAt: "2024-03-09T21:00:00Z"
  },
  {
    id: 8,
    title: "Plant-Based Nutrition",
    subtitle: "Vegan Beslenme",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=40&h=40&fit=crop",
    category: "Beslenme",
    viewedAt: "2024-03-08T14:20:00Z"
  }
];

// Export all data as a single object for easier importing
export const mockUserFeedData = {
  blogs: mockBlogs,
  heroEvents: mockHeroEvents,
  recommendedEvents: mockRecommendedEvents,
  recentItems: mockRecentItems
};

export default mockUserFeedData;