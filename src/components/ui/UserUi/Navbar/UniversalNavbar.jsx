
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, User, MapPin } from 'lucide-react';
import Button from './Button';
import Logo from './Logo';
import SearchBar from './SearchBar';
import Dropdown, { CategoryDropdown, MoreCategoriesDropdown } from './Dropdown';
import MobileMenu from './MobileMenu';

const UniversalNavbar = ({ 
  data, 
  type = 'corporate', // 'corporate' or 'user'
  onNavigate = () => {},
  onCategoryClick = () => {},
  onLocationClick = () => {},
  onCartClick = () => {},
  isActivePath = () => false
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchValue, setSearchValue] = useState('');

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const handleNavigation = (path) => {
    onNavigate(path);
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  // Check if dropdown has active child
  const hasActiveChild = (items) => {
    return items?.some(item => isActivePath(item.path));
  };

  return (
    <>
      {/* Universal Floating Navbar */}
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-8xl bg-black/60 backdrop-blur-lg border border-gray-600/50 rounded-2xl px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Logo 
            text={data.logo?.text || "BiletInvite"}
            iconText={data.logo?.iconText || "BI"}
            onClick={() => handleNavigation('/')}
          />

          {/* Center Content - Corporate Navigation or User Categories + Search */}
          <div className="hidden lg:flex items-center space-x-4 flex-1 justify-center max-w-4xl">
            
            {/* Corporate Navigation */}
            {type === 'corporate' && data.navigation && (
              <div className="flex items-center space-x-2">
                {data.navigation.map((item, index) => (
                  <Dropdown
                    key={item.name}
                    trigger={item.name}
                    isOpen={activeDropdown === index}
                    onToggle={() => {
                      if (item.hasDropdown) {
                        handleDropdownToggle(index);
                      } else {
                        handleNavigation(item.path);
                      }
                    }}
                    className={`
                      ${activeDropdown === index || isActivePath(item.path) || hasActiveChild(item.items)
                        ? 'text-red-600 bg-red-600/10' 
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }
                    `}
                  >
                    {item.items?.map((subItem, subIndex) => (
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
                              {subItem.desc && (
                                <div className="text-gray-400 text-xs mt-1">
                                  {subItem.desc}
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      </div>
                    ))}
                  </Dropdown>
                ))}
              </div>
            )}

            {/* User Navigation - Categories */}
            {type === 'user' && data.mainCategories && (
              <div className="flex items-center space-x-6">
                {/* Main Categories */}
                {data.mainCategories.map((category, index) => (
                  <CategoryDropdown
                    key={category.id}
                    category={category}
                    isOpen={activeDropdown === `main-${index}`}
                    onToggle={() => handleDropdownToggle(`main-${index}`)}
                    onSubcategoryClick={onCategoryClick}
                    onMouseEnter={() => setActiveDropdown(`main-${index}`)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  />
                ))}

                {/* More Categories Dropdown */}
                {data.moreCategories && (
                  <MoreCategoriesDropdown
                    categories={data.moreCategories}
                    isOpen={activeDropdown === 'more'}
                    onToggle={() => handleDropdownToggle('more')}
                    onCategoryClick={onCategoryClick}
                    onMouseEnter={() => setActiveDropdown('more')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  />
                )}
              </div>
            )}

            {/* Search Bar for User Type */}
            {type === 'user' && data.searchConfig && (
              <div className="flex-1 max-w-md ml-6">
                <SearchBar
                  placeholder={data.searchConfig.placeholder}
                  value={searchValue}
                  onChange={handleSearchChange}
                  fullWidth
                />
              </div>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            
            {/* Location Button for User Type */}
            {type === 'user' && data.locationConfig?.showLocationButton && (
              <Button
                variant="secondary"
                size="md"
                icon={<MapPin className="w-4 h-4" />}
                onClick={onLocationClick}
                className="hidden md:flex"
              >
                {data.locationConfig.city}
              </Button>
            )}

            {/* Cart Button for User Type */}
            {type === 'user' && data.actions?.find(action => action.type === 'cart') && (
              <Button
                variant="cart"
                size="icon"
                onClick={onCartClick}
                className="hidden md:flex relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {data.actions.find(action => action.type === 'cart')?.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                    {data.actions.find(action => action.type === 'cart').itemCount}
                  </span>
                )}
              </Button>
            )}

            {/* Action Buttons */}
            {data.actions?.map((action, index) => {
              if (action.type === 'cart') return null; // Already handled above
              
              return (
                <React.Fragment key={index}>
                  {action.type === 'primary' && (
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => handleNavigation(action.path)}
                      className="hidden md:flex"
                    >
                      {action.text}
                    </Button>
                  )}
                  
                  {action.type === 'secondary' && (
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => handleNavigation(action.path || '/login')}
                      className="hidden md:flex"
                    >
                      {action.text}
                    </Button>
                  )}
                  
                  {action.type === 'login' && (
                    <Button
                      variant="secondary"
                      size="md"
                      icon={<User className="w-4 h-4" />}
                      onClick={() => handleNavigation(action.path || '/login')}
                      className="hidden md:flex"
                    >
                      {action.text}
                    </Button>
                  )}
                </React.Fragment>
              );
            })}

            {/* Mobile Menu Button */}
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          type={type}
          data={data}
          activeDropdown={activeDropdown}
          onDropdownToggle={handleDropdownToggle}
          onNavigate={handleNavigation}
          onCategoryClick={onCategoryClick}
          isActivePath={isActivePath}
        />
      </nav>

      {/* Click outside to close dropdowns */}
      {activeDropdown !== null && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setActiveDropdown(null)}
        />
      )}
    </>
  );
};


export default UniversalNavbar;