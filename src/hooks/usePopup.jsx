// hooks/usePopup.js
import { useState } from 'react';

export const usePopup = () => {
  const [popup, setPopup] = useState(null); // örn: 'participants', 'revenue'...

  const open = (type) => {
    document.body.style.overflow = 'hidden';
    setPopup(type);
  };

  const close = () => {
    document.body.style.overflow = 'auto';
    setPopup(null);
  };

  return { popup, open, close };
};
