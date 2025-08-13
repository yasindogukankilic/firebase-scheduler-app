import React from 'react';
import { ChevronDown, MapPin, ShoppingBag, User } from 'lucide-react';

const MobileMenu = ({ 
  isOpen, 
  onClose, 
  type = 'user', // 'user' or 'corporate'
  data,
  activeDropdown,
  onDropdownToggle,
  onNavigate,
  onCategoryClick,
  isActivePath
}) => {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden mt-4 pt-4 border-t border-gray-600/50">
      <div className="space-y-2">
        
        {/* Corporate Navigation - FloatingNavbar Style */}
        {type === 'corporate' && data.navigation && (
          <>
            {data.navigation.map((item, index) => (
              <div key={item.name}>
                <button
                  onClick={() => {
                    if (item.hasDropdown) {
                      onDropdownToggle(index);
                    } else {
                      onNavigate(item.path);
                    }
                  }}
                  className={`w-full flex items-center justify-between p-3 text-left transition-all duration-200 ${
                    isActivePath && isActivePath(item.path) 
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
                        onClick={() => onNavigate(subItem.path)}
                        className={`w-full text-left p-2 text-sm rounded-lg transition-all duration-200 ${
                          isActivePath && isActivePath(subItem.path)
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
          </>
        )}

        {/* User Navigation (Event Discovery) - FloatingNavbar Style */}
        {type === 'user' && data.mainCategories && (
          <div className="space-y-3">
            {[...data.mainCategories, ...(data.moreCategories || [])].map((category) => (
              <div key={category.id}>
                <h3 className="text-red-600 font-semibold text-lg mb-3">
                  {category.name}
                </h3>
                <div className="grid grid-cols-2 gap-2 ml-4">
                  {category.subcategories.slice(0, 6).map((subcat, index) => (
                    <button
                      key={index}
                      onClick={() => onCategoryClick && onCategoryClick(subcat)}
                      className="text-left p-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
                    >
                      {subcat}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Mobile CTA - FloatingNavbar Style */}
        <div className="pt-4 space-y-3">
          {data.actions && data.actions.map((action, index) => {
            if (!action.showOnMobile) return null;
            
            return (
              <React.Fragment key={index}>
                {action.type === 'primary' && (
                  <button 
                    onClick={() => onNavigate(action.path)}
                    className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                  >
                    <span>{action.text}</span>
                  </button>
                )}
                
                {action.type === 'secondary' && (
                  <button 
                    onClick={() => onNavigate(action.path)}
                    className="w-full flex items-center justify-center space-x-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-600 hover:border-gray-500 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                  >
                    <span>{action.text}</span>
                  </button>
                )}
                
                {action.type === 'login' && (
                  <button 
                    onClick={() => onNavigate(action.path || '/login')}
                    className="w-full flex items-center justify-center space-x-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-600 hover:border-gray-500 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200"
                  >
                    <User className="w-5 h-5" />
                    <span>{action.text}</span>
                  </button>
                )}
                
                {action.type === 'cart' && (
                  <button className="w-full flex items-center justify-center space-x-2 bg-[#1a1a1a] text-white px-4 py-4 rounded-xl font-semibold relative">
                    <ShoppingBag className="w-5 h-5" />
                    <span>Sepet</span>
                    {action.itemCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                        {action.itemCount}
                      </span>
                    )}
                  </button>
                )}
              </React.Fragment>
            );
          })}
          
          {/* User type specific actions - FloatingNavbar Style */}
          {type === 'user' && data.locationConfig?.showLocationButton && (
            <button className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-4 rounded-xl font-semibold">
              <MapPin className="w-5 h-5" />
              <span>{data.locationConfig.city}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;