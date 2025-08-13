// 📄 components/modals/ManualEntryModal.jsx

import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const ManualEntryModal = ({ onClose, onSubmit }) => {
  const [groupName, setGroupName] = useState('');
  const [entries, setEntries] = useState([
    { name: '', email: '', phone: '' },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const addRow = () => {
    setEntries([...entries, { name: '', email: '', phone: '' }]);
  };

  const removeRow = (index) => {
    if (entries.length === 1) return;
    setEntries(entries.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!groupName.trim()) return;

    const cleaned = entries.filter(
      (e) => e.name.trim() || e.email.trim() || e.phone.trim()
    );

    if (cleaned.length === 0) return;

    onSubmit(groupName.trim(), cleaned);
    onClose();
  };

  return (
    <Modal title="Yeni Grup Oluştur" onClose={onClose}>
      <div className="space-y-6 text-white">

        <div>
          <label className="block font-medium mb-2">Grup Adı</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Örn: VIP Misafirler"
            className="bg-black border border-gray-700 px-4 py-2 rounded-md w-full"
          />
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
          {entries.map((entry, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <input
                type="text"
                value={entry.name}
                onChange={(e) => handleChange(index, 'name', e.target.value)}
                placeholder="Ad Soyad"
                className="bg-black border border-gray-700 px-3 py-2 rounded-md text-white"
              />
              <input
                type="email"
                value={entry.email}
                onChange={(e) => handleChange(index, 'email', e.target.value)}
                placeholder="E-posta"
                className="bg-black border border-gray-700 px-3 py-2 rounded-md text-white"
              />
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={entry.phone}
                  onChange={(e) => handleChange(index, 'phone', e.target.value)}
                  placeholder="Telefon"
                  className="bg-black border border-gray-700 px-3 py-2 rounded-md text-white w-full"
                />
                <button
                  onClick={() => removeRow(index)}
                  className="text-red-500 hover:text-red-700 font-bold"
                  title="Satırı sil"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={addRow}
            className="text-sm text-blue-400 hover:underline"
          >
            + Satır Ekle
          </button>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={onClose}>
              Vazgeç
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Kaydet
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ManualEntryModal;
