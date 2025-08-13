// Button.jsx
import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = 'py-2.5 px-5 rounded-xl font-medium cursor-pointer transition-all duration-300 ease-out';
  
  const variants = {
    primary: 'bg-[#133E87] text-white hover:bg-[#608BC1] hover:scale-105 hover:shadow-lg',
    secondary: 'bg-transparent border-2 border-[#608BC1] text-[#133E87] hover:bg-[#133E87] hover:text-white hover:scale-105',
    outline: 'bg-transparent border-2 border-[#608BC1] text-[#133E87] hover:bg-[#133E87] hover:text-white hover:scale-105',
    danger: 'bg-[#133E87] text-white hover:bg-[#608BC1] hover:scale-105 hover:shadow-lg',
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default Button;