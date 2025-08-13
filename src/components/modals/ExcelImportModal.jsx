// 📄 components/modals/ExcelImportModal.jsx

import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const ExcelImportModal = ({ onClose, onSubmit }) => {
  const [file, setFile] = useState(null);
  const [columns, setColumns] = useState({ name: '', email: '', phone: '' });
  const [groupName, setGroupName] = useState('');

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      // Buraya gerçek Excel parser (SheetJS vs.) entegre edilebilir
    }
  };

  const handleImport = () => {
    if (!groupName.trim() || !file) return;

    // Gerçek veriler yerine simülasyon (örnek veriler)
    const sampleGuests = [
      { name: 'Ali Yılmaz', email: 'ali@example.com', phone: '555-1234' },
      { name: 'Zeynep Koç', email: 'zeynep@example.com', phone: '555-5678' },
    ];

    onSubmit(groupName.trim(), sampleGuests);
    onClose();
  };

  return (
    <Modal title="Excel'den Davetli Aktarımı" onClose={onClose}>
      <div className="space-y-6 text-white">

        <div className="flex flex-col gap-2">
          <label className="font-medium">Grup Adı</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Örn: Bahar Etkinliği"
            className="bg-black border border-gray-700 px-4 py-2 rounded-md"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Excel Dosyası</label>
          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileChange}
            className="bg-black border border-gray-700 px-4 py-2 rounded-md"
          />
          <p className="text-sm text-gray-400">.xlsx veya .xls dosyası yükleyin.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm">İsimler Hangi Sütunda?</label>
            <input
              type="number"
              min="1"
              value={columns.name}
              onChange={(e) => setColumns({ ...columns, name: e.target.value })}
              className="w-full bg-black border border-gray-700 px-3 py-2 rounded-md text-white"
              placeholder="Örn: 1"
            />
          </div>
          <div>
            <label className="text-sm">E-posta Hangi Sütunda?</label>
            <input
              type="number"
              min="1"
              value={columns.email}
              onChange={(e) => setColumns({ ...columns, email: e.target.value })}
              className="w-full bg-black border border-gray-700 px-3 py-2 rounded-md text-white"
              placeholder="Örn: 2"
            />
          </div>
          <div>
            <label className="text-sm">Telefon Hangi Sütunda?</label>
            <input
              type="number"
              min="1"
              value={columns.phone}
              onChange={(e) => setColumns({ ...columns, phone: e.target.value })}
              className="w-full bg-black border border-gray-700 px-3 py-2 rounded-md text-white"
              placeholder="Örn: 3"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
          <Button
            variant="primary"
            onClick={handleImport}
            disabled={!groupName || !file}
          >
            Aktar
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ExcelImportModal;
