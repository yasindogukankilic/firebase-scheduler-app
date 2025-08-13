import { useState } from 'react';
import { Check, X } from 'lucide-react';

const GuestEditableRow = ({ row, columns, onSave, onCancel }) => {
  const [editData, setEditData] = useState({
    name: row.name || '',
    email: row.email || '',
    phone: row.phone || ''
  });

  const formatDateSafe = (val) =>
    typeof val?.toDate === 'function'
      ? val.toDate().toLocaleDateString('tr-TR')
      : val;

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }));
    
    // Hata temizleme
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!editData.name.trim()) {
      newErrors.name = 'Ad Soyad gerekli';
    }

    if (!editData.email.trim()) {
      newErrors.email = 'E-posta gerekli';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editData.email)) {
      newErrors.email = 'Geçersiz e-posta';
    }

    if (!editData.phone.trim()) {
      newErrors.phone = 'Telefon gerekli';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const updatedRow = {
      ...row,
      name: editData.name.trim(),
      email: editData.email.trim(),
      phone: editData.phone.trim()
    };

    onSave(updatedRow);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  const renderEditableCell = (column) => {
    const baseInputClass = "w-full bg-[#F3F3E0] border-2 rounded-xl px-3 py-2 text-[#133E87] text-sm focus:outline-none focus:ring-0 transition-all duration-300";
    const errorClass = "border-red-500 focus:border-red-500";
    const normalClass = "border-[#608BC1]/30 focus:border-[#133E87] hover:border-[#608BC1]";

    switch (column.key) {
      case 'name':
        return (
          <td key={column.key} className="py-4 px-6">
            <div className="space-y-1">
              <input
                type="text"
                value={editData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onKeyDown={handleKeyPress}
                className={`${baseInputClass} ${errors.name ? errorClass : normalClass}`}
                placeholder="Ad Soyad"
                autoFocus
              />
              {errors.name && (
                <div className="text-red-500 text-xs">{errors.name}</div>
              )}
            </div>
          </td>
        );

      case 'email':
        return (
          <td key={column.key} className="py-4 px-6">
            <div className="space-y-1">
              <input
                type="email"
                value={editData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onKeyDown={handleKeyPress}
                className={`${baseInputClass} ${errors.email ? errorClass : normalClass}`}
                placeholder="E-posta adresi"
              />
              {errors.email && (
                <div className="text-red-500 text-xs">{errors.email}</div>
              )}
            </div>
          </td>
        );

      case 'phone':
        return (
          <td key={column.key} className="py-4 px-6">
            <div className="space-y-1">
              <input
                type="tel"
                value={editData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onKeyDown={handleKeyPress}
                className={`${baseInputClass} ${errors.phone ? errorClass : normalClass}`}
                placeholder="Telefon numarası"
              />
              {errors.phone && (
                <div className="text-red-500 text-xs">{errors.phone}</div>
              )}
            </div>
          </td>
        );

      case 'createdAt':
        return (
          <td key={column.key} className="py-4 px-6">
            <div className="bg-[#608BC1]/10 px-3 py-2 rounded-xl text-center text-[#133E87] text-sm font-medium">
              {formatDateSafe(row.createdAt)}
            </div>
          </td>
        );

      default:
        return (
          <td key={column.key} className="py-4 px-6">
            <div className="text-[#133E87] text-sm py-2">
              {typeof column.render === 'function' ? column.render(row) : row[column.key]}
            </div>
          </td>
        );
    }
  };

  return (
    <>
      {columns.map((column) => renderEditableCell(column))}
      <td className="py-4 px-6">
        <div className="flex justify-center gap-2">
          <button
            onClick={handleSave}
            className="p-2 rounded-xl bg-[#F3F3E0] border-2 border-green-500/30 hover:border-green-500 hover:bg-green-50 transition-all duration-300 text-green-600 hover:text-green-700"
            title="Kaydet (Enter)"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={onCancel}
            className="p-2 rounded-xl bg-[#F3F3E0] border-2 border-red-500/30 hover:border-red-500 hover:bg-red-50 transition-all duration-300 text-red-500 hover:text-red-700"
            title="İptal (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </td>
    </>
  );
};

export default GuestEditableRow;