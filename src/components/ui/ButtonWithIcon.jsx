import React from 'react';

/**
 * İkonlu buton bileşeni
 * @param {React.ReactNode} icon - Butonun solunda gösterilecek ikon
 * @param {React.ReactNode} children - Butonun içeriği
 * @param {string} variant - 'primary' veya 'secondary'
 * @param {function} onClick - Tıklama olayı fonksiyonu
 * @param {object} props - Diğer buton özellikleri
 */
const ButtonWithIcon = ({ 
  icon, 
  children, 
  variant = 'primary',
  onClick,
  className = "",
  ...props 
}) => {
  const base = 'flex items-center justify-center w-full gap-2 py-2.5 px-4 rounded-md font-medium cursor-pointer transition-all duration-200';
  const variants = {
    primary: 'bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5',
    secondary: 'bg-transparent border border-gray-700 text-white hover:bg-gray-900',
  };

  return (
    <button 
      className={`${base} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default ButtonWithIcon;