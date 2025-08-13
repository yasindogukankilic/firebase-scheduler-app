import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';

const EditableRow = ({ row, columns, onSave, onCancel }) => {
  const [editData, setEditData] = useState({
    eventId: row.eventId || '',
    code: row.code || '',
    discountRate: row.discountRate || '',
    validUntil: row.validUntil ? row.validUntil.split('T')[0] : '',
    usageLimit: row.usageLimit || '',
    status: row.status || 'active'
  });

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

    if (!editData.eventId.trim()) {
      newErrors.eventId = 'Etkinlik ID gerekli';
    }

    if (!editData.code.trim()) {
      newErrors.code = 'Kod gerekli';
    }

    if (!editData.discountRate || editData.discountRate < 1 || editData.discountRate > 100) {
      newErrors.discountRate = 'Geçersiz oran';
    }

    if (!editData.validUntil) {
      newErrors.validUntil = 'Tarih gerekli';
    }

    if (!editData.usageLimit || editData.usageLimit < 1) {
      newErrors.usageLimit = 'Geçersiz limit';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    // ISO formatında tarih oluşturma
    const validUntilISO = new Date(editData.validUntil + 'T23:59:59').toISOString();
    
    const updatedRow = {
      ...row,
      eventId: editData.eventId.trim(),
      code: editData.code.trim().toUpperCase(),
      discountRate: parseInt(editData.discountRate),
      validUntil: validUntilISO,
      usageLimit: parseInt(editData.usageLimit),
      status: editData.status
    };

    onSave(updatedRow);
  };

  const renderEditableCell = (column) => {
    const baseInputClass = "w-full bg-gray-800 border rounded px-2 py-1 text-white text-xs h-8";
    const errorClass = "border-red-500";
    const normalClass = "border-gray-600";

    switch (column.key) {
      case 'eventId':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <input
                type="text"
                value={editData.eventId}
                onChange={(e) => handleChange('eventId', e.target.value)}
                className={`${baseInputClass} ${errors.eventId ? errorClass : normalClass}`}
                placeholder="EVENT123"
              />
            </div>
          </td>
        );

      case 'code':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <input
                type="text"
                value={editData.code}
                onChange={(e) => handleChange('code', e.target.value.toUpperCase())}
                className={`${baseInputClass} ${errors.code ? errorClass : normalClass}`}
                placeholder="DISCOUNT20"
                maxLength="20"
              />
            </div>
          </td>
        );

      case 'discountRate':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <input
                type="number"
                min="1"
                max="100"
                value={editData.discountRate}
                onChange={(e) => handleChange('discountRate', e.target.value)}
                className={`${baseInputClass} ${errors.discountRate ? errorClass : normalClass}`}
                placeholder="20"
              />
            </div>
          </td>
        );

      case 'validUntil':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <input
                type="date"
                value={editData.validUntil}
                onChange={(e) => handleChange('validUntil', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`${baseInputClass} ${errors.validUntil ? errorClass : normalClass}`}
              />
            </div>
          </td>
        );

      case 'usageLimit':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <input
                type="number"
                min="1"
                value={editData.usageLimit}
                onChange={(e) => handleChange('usageLimit', e.target.value)}
                className={`${baseInputClass} ${errors.usageLimit ? errorClass : normalClass}`}
                placeholder="100"
              />
            </div>
          </td>
        );

      case 'usedCount':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex items-center justify-center">
              <div className="bg-gray-900 px-2 py-1 rounded text-center text-white text-xs">
                {row.usedCount}
              </div>
            </div>
          </td>
        );

      case 'status':
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex flex-col justify-center">
              <select
                value={editData.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className={`${baseInputClass} border-gray-600`}
              >
                <option value="active">Aktif</option>
                <option value="inactive">Devre Dışı</option>
              </select>
            </div>
          </td>
        );

      default:
        return (
          <td key={column.key} className="py-4 px-4 h-16">
            <div className="h-8 flex items-center text-white text-xs">
              {typeof column.render === 'function' ? column.render(row) : row[column.key]}
            </div>
          </td>
        );
    }
  };

  return (
    <>
      {columns.map((column) => renderEditableCell(column))}
      <td className="py-4 px-4 h-16">
        <div className="flex justify-center gap-1 h-8 items-center">
          <button
            onClick={handleSave}
            className="action-btn text-green-500 hover:text-green-400 p-1.5 rounded text-sm"
            title="Kaydet"
          >
            <FontAwesomeIcon icon={faCheck} />
          </button>
          <button
            onClick={onCancel}
            className="action-btn text-red-500 hover:text-red-400 p-1.5 rounded text-sm"
            title="İptal"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
      </td>
    </>
  );
};

export default EditableRow;