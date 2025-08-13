// src/hooks/useValidation.js
export const useValidation = () => {
    const validateName = (value) => {
      if (!value.trim()) return 'Etkinlik ismi gereklidir';
      return '';
    };
  
    const validateDescription = (value) => {
      if (!value.trim()) return 'Etkinlik açıklaması gereklidir';
      if (value.trim().length < 50) return 'Açıklama en az 50 karakter olmalıdır';
      return '';
    };
  
    const validateCategory = (value) => {
      if (!value.trim()) return 'Kategori seçimi gereklidir';
      return '';
    };
  
    return {
      validateName,
      validateDescription,
      validateCategory,
    };
  };
  