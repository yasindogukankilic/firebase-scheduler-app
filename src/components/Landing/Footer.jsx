import React from 'react';
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react';

const SimpleFooter = () => {
  const footerLinks = {
    product: [
      { name: 'BiletInvite Editor', href: '#' },
      { name: 'AI İçerik Üretimi', href: '#' },
      { name: 'Template Galerisi', href: '#' },
      { name: 'Fiyatlandırma', href: '#' }
    ],
    company: [
      { name: 'Hakkımızda', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Kariyer', href: '#' },
      { name: 'İletişim', href: '#' }
    ],
    support: [
      { name: 'Dokümantasyon', href: '#' },
      { name: 'Destek', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Geri Bildirim', href: '#' }
    ],
    legal: [
      { name: 'Gizlilik Politikası', href: '#' },
      { name: 'Kullanım Şartları', href: '#' },
      { name: 'Çerez Politikası', href: '#' },
      { name: 'KVKK', href: '#' }
    ]
  };

  return (
    <footer className="relative bg-black border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">BI</span>
              </div>
              <span className="text-white font-bold text-2xl">BiletInvite</span>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Etkinlik yönetimini kolaylaştıran, AI destekli platform. 
              Biletlerinizi oluşturun, pazarlayın ve satın.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-red-600" />
                <span>info@biletinvite.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-red-600" />
                <span>+90 (212) 555 0123</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-red-600" />
                <span>İstanbul, Türkiye</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Ürün</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-red-600 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Şirket</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-red-600 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Destek</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-red-600 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Yasal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-red-600 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-500 text-sm">
              © 2024 BiletInvite. Tüm hakları saklıdır.
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-500 text-sm">Bizi takip edin:</span>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Language/Region */}
            <div className="text-gray-500 text-sm">
              🇹🇷 Türkiye
            </div>
          </div>
        </div>
      </div>

      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-600/5 via-transparent to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default SimpleFooter;