import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const FloatingNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = [
    { name: 'Ana Sayfa', hasDropdown: false, path: '/landing' },
    { name: 'Fiyatlandırma', hasDropdown: false, path: '/pricing' },
    {
      name: 'Kurumsal',
      hasDropdown: true,
      items: [
        { name: 'Hakkımızda', desc: 'Hikayemiz ve misyonumuz', path: '/aboutus' },
        { name: 'İletişim', desc: 'Bizimle iletişime geçin', path: '/contact' },
        { name: 'Kurumsal Kit', desc: 'Kurumsal çözümlerimiz', path: '/kurumsal-kit' }
      ]
    }
  ];

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  // Check if current path matches navigation item
  const isActivePath = (path) => {
    return location.pathname === path;
  };

  // Check if dropdown has active child
  const hasActiveChild = (items) => {
    return items?.some(item => location.pathname === item.path);
  };

  return (
    <>
      {/* Floating Navbar */}
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-8xl bg-black/60 backdrop-blur-lg border border-gray-600/50 rounded-2xl px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavigation('/landing')}>
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BI</span>
            </div>
            <span className="text-white font-bold text-xl">BiletInvite</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navigation.map((item, index) => (
              <div key={item.name} className="relative">
                <button
                  onClick={() => {
                    if (item.hasDropdown) {
                      handleDropdownToggle(index);
                    } else {
                      handleNavigation(item.path);
                    }
                  }}
                  className={`
                    flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${activeDropdown === index || isActivePath(item.path) || hasActiveChild(item.items)
                      ? 'text-red-600 bg-red-600/10' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                      activeDropdown === index ? 'rotate-180' : ''
                    }`} />
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === index && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-black/90 backdrop-blur-xl border border-red-600/30 rounded-xl shadow-2xl shadow-red-600/20 overflow-hidden">
                    <div className="p-2">
                      {item.items.map((subItem, subIndex) => (
                        <div key={subIndex} className="relative group">
                          <button 
                            onClick={() => handleNavigation(subItem.path)}
                            className="w-full text-left p-3 rounded-lg hover:bg-red-600/10 transition-all duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-white font-medium text-sm group-hover:text-red-600 transition-colors">
                                  {subItem.name}
                                </div>
                                <div className="text-gray-400 text-xs mt-1">
                                  {subItem.desc}
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Ön Görüşme Button */}
            <button 
              onClick={() => handleNavigation('/premeeting')}
              className="hidden md:flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-red-600/25"
            >
              <span>Ön Görüşme</span>
            </button>

            {/* Login Button */}
            <button 
              onClick={() => handleNavigation('/login')}
              className="hidden md:flex items-center space-x-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-600 hover:border-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
            >
              <span>Giriş Yap</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition-all duration-200"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-600/50">
            <div className="space-y-2">
              {navigation.map((item, index) => (
                <div key={item.name}>
                  <button
                    onClick={() => {
                      if (item.hasDropdown) {
                        handleDropdownToggle(index);
                      } else {
                        handleNavigation(item.path);
                      }
                    }}
                    className={`w-full flex items-center justify-between p-3 text-left transition-all duration-200 ${
                      isActivePath(item.path) 
                        ? 'text-red-600 bg-red-600/10' 
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    } rounded-lg`}
                  >
                    <span className="font-medium">{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === index ? 'rotate-180' : ''
                      }`} />
                    )}
                  </button>
                  
                  {item.hasDropdown && activeDropdown === index && (
                    <div className="ml-4 space-y-1">
                      {item.items.map((subItem, subIndex) => (
                        <button 
                          key={subIndex} 
                          onClick={() => handleNavigation(subItem.path)}
                          className={`w-full text-left p-2 text-sm rounded-lg transition-all duration-200 ${
                            isActivePath(subItem.path)
                              ? 'text-red-600 bg-red-600/10'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {subItem.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 space-y-3">
                <button 
                  onClick={() => handleNavigation('/premeeting')}
                  className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  <span>Ön Görüşme</span>
                </button>
                <button 
                  onClick={() => handleNavigation('/login')}
                  className="w-full flex items-center justify-center space-x-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-600 hover:border-gray-500 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                >
                  <span>Giriş Yap</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Click outside to close dropdowns */}
      {activeDropdown !== null && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setActiveDropdown(null)}
        ></div>
      )}
    </>
  );
};

export default FloatingNavbar;