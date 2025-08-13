import { useState } from 'react';
import { discountCodes as initialData } from '../data/discountCodes';

export const useDiscountCodes = () => {
  const [codes, setCodes] = useState(initialData);

  const toggleStatus = (id) => {
    setCodes(codes.map(code =>
      code.id === id
        ? { ...code, status: code.status === 'Aktif' ? 'Devre Dışı' : 'Aktif' }
        : code
    ));
  };

  const deleteCode = (id) => {
    setCodes(codes.filter(code => code.id !== id));
  };

  return { codes, toggleStatus, deleteCode };
};
