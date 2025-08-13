import React from 'react';

const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  onClick, 
  className = '', 
  disabled = false,
  fullWidth = false,
  icon,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200';
  
  // FloatingNavbar Style Variants
  const variants = {
    primary: 'bg-red-600 hover:bg-red-700 text-white rounded-lg hover:scale-105 shadow-lg hover:shadow-red-600/25',
    secondary: 'bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-gray-600 hover:border-gray-500 text-white rounded-lg hover:scale-105',
    ghost: 'text-gray-300 hover:text-white hover:bg-white/5 rounded-lg',
    outline: 'border border-gray-700 hover:border-gray-600 text-white hover:bg-[#1a1a1a] rounded-lg',
    danger: 'bg-red-600 hover:bg-red-700 text-white rounded-lg',
    cart: 'relative text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-xl'
  };

  // FloatingNavbar Style Sizes
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
    xl: 'px-6 py-4 text-lg',
    icon: 'p-3'
  };

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim();

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;