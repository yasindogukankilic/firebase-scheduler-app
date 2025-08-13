// src/data/mockData.js
import { FaEnvelope, FaBell } from 'react-icons/fa';
export const events = [
    {
      id: 1,
      title: 'Yaz Konseri 2025',
      date: '15 Haziran 2025',
      location: 'İstanbul - Harbiye Açıkhava',
      ticketsSold: 450,
      totalTickets: 1000,
      status: 'Aktif',
      imageUrl: '/images/summer-concert.jpg',
      description: 'İstanbul\'un en büyük yaz konseri sizi bekliyor.',
      participants: [
        { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@example.com', ticketType: 'VIP', status: 'Aktif' },
        { id: 2, name: 'Ayşe Demir', email: 'ayse@example.com', ticketType: 'Normal', status: 'Aktif' },
        { id: 3, name: 'Mehmet Kaya', email: 'mehmet@example.com', ticketType: 'VIP', status: 'İade İsteği' },
        { id: 4, name: 'Zehra Çelik', email: 'zehra@example.com', ticketType: 'Normal', status: 'İade Edildi' }
      ]
    },
    {
      id: 2,
      title: 'Teknoloji Konferansı',
      date: '22 Mayıs 2025',
      location: 'Ankara - ATO Kongre Merkezi',
      ticketsSold: 210,
      totalTickets: 300,
      status: 'Aktif',
      imageUrl: '/images/tech-conference.jpg',
      description: 'Türkiye\'nin en kapsamlı teknoloji konferansı.',
      participants: [
        { id: 5, name: 'Zeynep Aksoy', email: 'zeynep@example.com', ticketType: 'Early Bird', status: 'Aktif' },
        { id: 6, name: 'Burak Öztürk', email: 'burak@example.com', ticketType: 'Normal', status: 'İade İsteği' }
      ]
    },
    {
      id: 3,
      title: 'Sanat Festivali',
      date: '7 Temmuz 2025',
      location: 'İzmir - Kültürpark',
      ticketsSold: 180,
      totalTickets: 500,
      status: 'Aktif',
      imageUrl: '/images/art-festival.jpg',
      description: 'İzmir\'in en renkli sanat festivali.',
      participants: [
        { id: 7, name: 'Can Yıldız', email: 'can@example.com', ticketType: 'Normal', status: 'Aktif' },
        { id: 8, name: 'Elif Şahin', email: 'elif@example.com', ticketType: 'Öğrenci', status: 'Aktif' }
      ]
    },
    {
      id: 4,
      title: 'Gastronomi Günleri',
      date: '5 Ağustos 2025',
      location: 'Antalya - Cam Piramit',
      ticketsSold: 75,
      totalTickets: 200,
      status: 'Aktif',
      imageUrl: '/images/gastronomy.jpg',
      description: 'Antalya\'da gastronomi şöleni.',
      participants: [
        { id: 9, name: 'Deniz Aydın', email: 'deniz@example.com', ticketType: 'VIP', status: 'Aktif' },
        { id: 10, name: 'Melis Kara', email: 'melis@example.com', ticketType: 'Normal', status: 'İade Edildi' }
      ]
    },
    {
      id: 5,
      title: 'Bahar Festivali',
      date: '10 Nisan 2025',
      location: 'Bursa - Kültür Merkezi',
      ticketsSold: 320,
      totalTickets: 400,
      status: 'Tamamlandı',
      imageUrl: '/images/spring-festival.jpg',
      description: 'Bursa\'nın geleneksel bahar festivali.',
      participants: [
        { id: 11, name: 'Berk Avcı', email: 'berk@example.com', ticketType: 'Normal', status: 'Aktif' },
        { id: 12, name: 'Selin Tunç', email: 'selin@example.com', ticketType: 'Öğrenci', status: 'Aktif' }
      ]
    }
  ];
  
  export const monthlyData = [
    { month: 'Ocak', participants: 120, revenue: 7500, occupancy: 65 },
    { month: 'Şubat', participants: 180, revenue: 11200, occupancy: 72 },
    { month: 'Mart', participants: 210, revenue: 13500, occupancy: 68 },
    { month: 'Nisan', participants: 320, revenue: 19800, occupancy: 83 },
    { month: 'Mayıs', participants: 280, revenue: 17200, occupancy: 71 }
  ];
  
  export const followerGroups = [
    { id: 1, name: 'Tüm Takipçiler', count: 248 },
    { id: 2, name: 'VIP Takipçiler', count: 54 },
    { id: 3, name: 'Yeni Takipçiler', count: 87 },
    { id: 4, name: 'Aktif Takipçiler', count: 126 }
  ];
  
  export const customerGroups = [
    { id: 1, name: 'Önceki Etkinlik Katılımcıları', count: 175 },
    { id: 2, name: 'Premium Müşteriler', count: 63 },
    { id: 3, name: 'Son 3 Ay Müşterileri', count: 92 },
    { id: 4, name: 'Sık Katılımcılar', count: 41 }
  ];
  
  export const userSearchResults = [
    { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet.yilmaz@email.com', avatar: '/api/placeholder/48/48' },
    { id: 2, name: 'Ayşe Demir', email: 'ayse.demir@email.com', avatar: '/api/placeholder/48/48' },
    { id: 3, name: 'Mehmet Kaya', email: 'mehmet.kaya@email.com', avatar: '/api/placeholder/48/48' },
    { id: 4, name: 'Fatma Şahin', email: 'fatma.sahin@email.com', avatar: '/api/placeholder/48/48' }
  ];
  
  export const inviteNotificationOptions = [
  {
    key: 'email',
    label: 'E-posta Bildirimi',
    icon: FaEnvelope,
  },
  {
    key: 'app',
    label: 'Uygulama Bildirimi',
    icon: FaBell,
  },
];

export const invitedMockUsers = [
  {
    id: 'u1',
    name: 'Zeynep Demir',
    email: 'zeynep@example.com',
    avatar: null,
  },
  {
    id: 'u2',
    name: 'Ali Kaya',
    email: 'ali@example.com',
    avatar: 'https://i.pravatar.cc/100?img=12',
  },
  {
    id: 'u3',
    name: 'Selin Yılmaz',
    email: 'selin@example.com',
    avatar: 'https://i.pravatar.cc/100?img=14',
  },
];
