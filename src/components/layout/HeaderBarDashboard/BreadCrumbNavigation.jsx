// BreadcrumbNavigation.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faHome } from '@fortawesome/free-solid-svg-icons';

const BreadcrumbNavigation = () => {
  const location = useLocation();
  
  // Route'ları breadcrumb'a çeviren mapping
  const routeMap = {
    '/organization/dashboard': 'Dashboard',
    '/organization/payment-integration': 'Ödemeler',
    '/organization/discount-coupons': 'İndirim Kuponları',
    '/organization/import': 'İçe Aktar',
    '/organization/send-email': 'Mail Kampanyaları',
    '/organization/organization-profile': 'Ayarlar',
    '/organization/settings': 'Sistem Ayarları',
    '/organization/subscription': 'Abonelik',
    '/organization/x': 'Çıkış'
  };

  // Mevcut path'i analiz et
  const pathSegments = location.pathname.split('/').filter(segment => segment);
  
  // Breadcrumb item'larını oluştur
  const breadcrumbItems = [];
  
  // Ana sayfa her zaman ilk item
  breadcrumbItems.push({
    label: 'Dashboard',
    path: '/organization/dashboard',
    isActive: location.pathname === '/organization/dashboard'
  });

  // Eğer dashboard dışında bir sayfadaysak, o sayfayı ekle
  if (location.pathname !== '/organization/dashboard') {
    const currentPageLabel = routeMap[location.pathname] || 'Bilinmeyen Sayfa';
    breadcrumbItems.push({
      label: currentPageLabel,
      path: location.pathname,
      isActive: true
    });
  }

  return (
    <div className="bg-[#F3F3E0] border-b border-[#608BC1]/20 px-5 md:px-8 py-3">
      <nav className="flex items-center text-sm">
        <div className="flex items-center gap-2">
          {breadcrumbItems.map((item, index) => (
            <div key={item.path} className="flex items-center">
              {/* Home icon for dashboard */}
              {index === 0 && (
                <FontAwesomeIcon 
                  icon={faHome} 
                  className="w-4 h-4 text-[#608BC1] mr-2" 
                />
              )}
              
              {/* Breadcrumb item */}
              {item.isActive && index === breadcrumbItems.length - 1 ? (
                <span className="font-medium text-[#133E87]">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="text-[#608BC1] hover:text-[#133E87] transition-colors duration-300 font-medium"
                >
                  {item.label}
                </Link>
              )}
              
              {/* Separator */}
              {index < breadcrumbItems.length - 1 && (
                <FontAwesomeIcon 
                  icon={faChevronRight} 
                  className="w-3 h-3 text-[#608BC1]/60 mx-3" 
                />
              )}
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default BreadcrumbNavigation;