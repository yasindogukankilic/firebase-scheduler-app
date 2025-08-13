import React from 'react';

const Logo = ({ 
  text = "BiletInvite", 
  iconText = "BI", 
  onClick, 
  size = 'md',
  className = '' 
}) => {
  const sizes = {
    sm: {
      icon: 'w-6 h-6 text-xs',
      text: 'text-lg'
    },
    md: {
      icon: 'w-8 h-8 text-sm',
      text: 'text-xl'
    },
    lg: {
      icon: 'w-12 h-12 text-xl',
      text: 'text-3xl'
    }
  };

  return (
    <div 
      className={`flex items-center space-x-3 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className={`
        ${sizes[size].icon} 
        bg-gradient-to-br from-red-600 to-red-700 rounded-lg 
        flex items-center justify-center
      `}>
        <span className="text-white font-bold">
          {iconText}
        </span>
      </div>
      <span className={`text-white font-bold ${sizes[size].text}`}>
        {text}
      </span>
    </div>
  );
};

export default Logo;