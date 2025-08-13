import { useState } from 'react';

export const useEventForm = (initialData = {}) => {
  const [formState, setFormState] = useState(initialData);
  const [formErrors, setFormErrors] = useState({});

  const updateFormData = (newData) => {
    setFormState((prev) => ({ ...prev, ...newData }));
  };

  const validateForm = () => {
    let errors = {};
    let isValid = true;

    if (!formState.eventName?.trim()) {
      errors.eventName = 'Etkinlik ismi gereklidir';
      isValid = false;
    }
    if (!formState.category?.trim()) {
      errors.category = 'Kategori seçimi gereklidir';
      isValid = false;
    }
    if (!formState.description?.trim()) {
      errors.description = 'Etkinlik açıklaması gereklidir';
      isValid = false;
    } else if (formState.description.trim().length < 50) {
      errors.description = 'Açıklama en az 50 karakter olmalıdır';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  return {
    formState,
    updateFormData,
    formErrors,
    validateForm
  };
};
