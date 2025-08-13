import React from 'react';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-red-600 hover:bg-red-700 text-white',
    outline: 'border border-red-600 text-red-600 hover:bg-red-600 hover:text-white',
    danger: 'bg-red-800 hover:bg-red-900 text-white',
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded transition duration-150 ${variants[variant] || ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
