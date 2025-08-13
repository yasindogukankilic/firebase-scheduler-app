import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ 
  placeholder = "Ara...", 
  value, 
  onChange, 
  className = '',
  size = 'md',
  fullWidth = false 
}) => {
  // FloatingNavbar Style Sizes
  const sizes = {
    sm: 'px-4 py-2 pl-10 text-sm',
    md: 'px-5 py-3 pl-12 text-base',
    lg: 'px-6 py-4 pl-14 text-lg'
  };

  const iconSizes = {
    sm: 'w-4 h-4 left-3',
    md: 'w-5 h-5 left-4',
    lg: 'w-6 h-6 left-5'
  };

  // FloatingNavbar Style Classes
  const baseClasses = `
    bg-[#1a1a1a] border border-gray-700 rounded-xl text-white placeholder-gray-400 
    focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 
    transition-all duration-200
  `;

  const classes = `
    ${baseClasses}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim();

  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={classes}
      />
      <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 ${iconSizes[size]}`} />
    </div>
  );
};

export default SearchBar;