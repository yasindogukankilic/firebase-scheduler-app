import React from 'react';
import { ChevronDown } from 'lucide-react';

const Dropdown = ({ 
  trigger, 
  children, 
  isOpen, 
  onToggle, 
  className = '',
  align = 'left' 
}) => {
  const alignmentClasses = {
    left: 'left-0',
    right: 'right-0',
    center: 'left-1/2 transform -translate-x-1/2'
  };

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`
          flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium 
          transition-all duration-200 ${className}
        `}
      >
        <span>{trigger}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
          isOpen ? 'rotate-180' : ''
        }`} />
      </button>

      {isOpen && (
        <div className={`
          absolute top-full mt-2 bg-black/90 backdrop-blur-xl border border-red-600/30 
          rounded-xl shadow-2xl shadow-red-600/20 overflow-hidden z-50
          ${alignmentClasses[align]}
        `}>
          {children}
        </div>
      )}
    </div>
  );
};

// Dropdown Item Component - FloatingNavbar Style
export const DropdownItem = ({ 
  children, 
  onClick, 
  className = '',
  description 
}) => {
  return (
    <div className="relative group">
      <button 
        onClick={onClick}
        className={`
          w-full text-left p-3 rounded-lg hover:bg-red-600/10 
          transition-all duration-200 ${className}
        `}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-white font-medium text-sm group-hover:text-red-600 transition-colors">
              {children}
            </div>
            {description && (
              <div className="text-gray-400 text-xs mt-1">
                {description}
              </div>
            )}
          </div>
        </div>
      </button>
    </div>
  );
};

// Category Dropdown Component (for event discovery) - FloatingNavbar Style
export const CategoryDropdown = ({ 
  category, 
  isOpen, 
  onToggle, 
  onSubcategoryClick,
  onMouseEnter,
  onMouseLeave 
}) => {
  return (
    <div className="relative group">
      <div
        className="px-4 py-2 cursor-pointer"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <span className="text-red-600 font-semibold text-sm hover:text-red-400 transition-colors duration-200">
          {category.name}
        </span>

        {/* Category Dropdown - FloatingNavbar Style */}
        {isOpen && (
          <div className="absolute top-full left-0 mt-3 w-80 bg-black/95 backdrop-blur-xl border border-red-600/30 rounded-xl shadow-2xl shadow-red-600/20 z-50">
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3">
                {category.subcategories.map((subcat, index) => (
                  <button
                    key={index}
                    onClick={() => onSubcategoryClick(subcat)}
                    className="text-left p-3 rounded-lg hover:bg-red-600/10 transition-all duration-200 group/item"
                  >
                    <span className="text-white text-sm font-medium group-hover/item:text-red-600 transition-colors">
                      {subcat}
                    </span>
                  </button>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-700">
                <button 
                  onClick={() => onSubcategoryClick(`all-${category.id}`)}
                  className="text-red-600 hover:text-red-400 text-sm font-semibold transition-colors duration-200"
                >
                  Tüm {category.name} →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// More Categories Dropdown Component - FloatingNavbar Style
export const MoreCategoriesDropdown = ({ 
  categories, 
  isOpen, 
  onToggle, 
  onCategoryClick,
  onMouseEnter,
  onMouseLeave 
}) => {
  return (
    <div className="relative group">
      <div
        className="px-4 py-2 cursor-pointer"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <span className="text-red-600 font-semibold text-sm hover:text-red-400 transition-colors duration-200">
          Daha Fazla
        </span>

        {/* More Dropdown - FloatingNavbar Style */}
        {isOpen && (
          <div className="absolute top-full left-0 mt-3 w-96 bg-black/95 backdrop-blur-xl border border-red-600/30 rounded-xl shadow-2xl shadow-red-600/20 z-50">
            <div className="p-6">
              <div className="space-y-3">
                {categories.map((category) => (
                  <div key={category.id} className="border-b border-gray-700/50 last:border-b-0 pb-4 last:pb-0">
                    <button 
                      onClick={() => onCategoryClick(category)}
                      className="w-full text-left group/category"
                    >
                      <h3 className="text-white font-semibold mb-3 group-hover/category:text-red-600 transition-colors">
                        {category.name}
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        {category.subcategories.slice(0, 6).map((subcat, index) => (
                          <span
                            key={index}
                            className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            {subcat}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dropdown;