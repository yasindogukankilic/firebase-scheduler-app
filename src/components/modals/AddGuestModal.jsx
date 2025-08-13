import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const AddGuestModal = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Hata temizleme
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Ad Soyad gereklidir';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-posta gereklidir';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Geçerli bir e-posta adresi girin';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon numarası gereklidir';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim()
    });
    
    onClose();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <Modal title="Yeni Davetli Ekle" onClose={onClose}>
      <div className="space-y-6 text-white">
        
        {/* Ad Soyad */}
        <div className="space-y-2">
          <label className="block font-medium">
            Ad Soyad <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Örn: Ali Yılmaz"
            className={`w-full bg-black border px-4 py-2 rounded-md ${
              errors.name ? 'border-red-500' : 'border-gray-700'
            }`}
          />
          {errors.name && (
            <p className="text-red-400 text-sm">{errors.name}</p>
          )}
        </div>

        {/* E-posta */}
        <div className="space-y-2">
          <label className="block font-medium">
            E-posta <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Örn: ali@example.com"
            className={`w-full bg-black border px-4 py-2 rounded-md ${
              errors.email ? 'border-red-500' : 'border-gray-700'
            }`}
          />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Telefon */}
        <div className="space-y-2">
          <label className="block font-medium">
            Telefon <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Örn: 555-1234"
            className={`w-full bg-black border px-4 py-2 rounded-md ${
              errors.phone ? 'border-red-500' : 'border-gray-700'
            }`}
          />
          {errors.phone && (
            <p className="text-red-400 text-sm">{errors.phone}</p>
          )}
        </div>

        {/* Bilgi Notu */}
        <div className="bg-blue-900 rounded-lg p-3">
          <p className="text-blue-200 text-sm">
            <strong>İpucu:</strong> Tüm alanlar zorunludur. E-posta adresi 
            davetiye gönderimi için kullanılacaktır.
          </p>
        </div>

        {/* Aksiyon Butonları */}
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Ekle
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AddGuestModal;