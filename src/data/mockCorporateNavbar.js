// Corporate Floating Navbar Data
export const mockCorporateNavbarData = {
  logo: {
    text: "BiletInvite",
    iconText: "BI"
  },
  navigation: [
    { 
      name: 'Ana Sayfa', 
      hasDropdown: false, 
      path: '/landing' 
    },
    { 
      name: 'Fiyatlandırma', 
      hasDropdown: false, 
      path: '/pricing' 
    },
    {
      name: 'Kurumsal',
      hasDropdown: true,
      items: [
        { name: 'Hakkımızda', desc: 'Hikayemiz ve misyonumuz', path: '/aboutus' },
        { name: 'İletişim', desc: 'Bizimle iletişime geçin', path: '/contact' },
        { name: 'Kurumsal Kit', desc: 'Kurumsal çözümlerimiz', path: '/kurumsal-kit' }
      ]
    }
  ],
  actions: [
    {
      type: 'primary',
      text: 'Ön Görüşme',
      path: '/premeeting',
      showOnMobile: true
    },
    {
      type: 'secondary',
      text: 'Giriş Yap',
      path: '/login',
      showOnMobile: true
    }
  ]
};