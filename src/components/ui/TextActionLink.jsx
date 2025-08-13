import React from 'react';

/**
 * Metin bağlantısı bileşeni
 * @param {string} text - Bağlantı metni
 * @param {function} onClick - Tıklama olayı fonksiyonu
 * @param {string} className - Ek CSS sınıfları
 * @param {object} props - Diğer özellikler
 */
const TextActionLink = ({ 
  text, 
  onClick, 
  className = "", 
  ...props 
}) => {
  return (
    <button
      onClick={onClick}
      className={`text-red-500 hover:text-red-400 text-sm font-medium transition-colors ${className}`}
      {...props}
    >
      {text}
    </button>
  );
};

export default TextActionLink;