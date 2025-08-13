import { useState, useRef } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { faUpload, faFileExcel, faFileImage, faFileAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const FileImportModal = ({ onClose, onSubmit }) => {
  const [file, setFile] = useState(null);
  const [fileType, setFileType] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const fileInputRef = useRef(null);

  // Desteklenen dosya türleri
  const supportedTypes = {
    'image/jpeg': 'Görsel',
    'image/png': 'Görsel', 
    'image/webp': 'Görsel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Excel',
    'application/vnd.ms-excel': 'Excel',
    'text/csv': 'CSV',
    'application/vnd.google-apps.spreadsheet': 'Google Sheets'
  };

  // Dosya türü belirleme
  const getFileTypeInfo = (file) => {
    const type = file.type;
    const extension = file.name.split('.').pop().toLowerCase();
    
    if (type.startsWith('image/')) {
      return { type: 'image', icon: faFileImage, label: 'Görsel Dosya' };
    } else if (type.includes('sheet') || extension === 'xlsx' || extension === 'xls') {
      return { type: 'excel', icon: faFileExcel, label: 'Excel Dosyası' };
    } else if (type === 'text/csv' || extension === 'csv') {
      return { type: 'csv', icon: faFileExcel, label: 'CSV Dosyası' };
    } else {
      return { type: 'other', icon: faFileAlt, label: 'Diğer Dosya' };
    }
  };

  // Dosya seçme/sürükleme işlemleri
  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    const typeInfo = getFileTypeInfo(selectedFile);
    setFile(selectedFile);
    setFileType(typeInfo.type);
    
    // Önizleme verisi (şimdilik simüle edilmiş)
    if (typeInfo.type === 'image') {
      // Görsel dosyası için simüle edilmiş veri
      setPreviewData({
        detected: 'Görselde 15 kişi tespit edildi',
        sample: [
          { name: 'Ali Yılmaz', email: '', phone: '' },
          { name: 'Ayşe Demir', email: '', phone: '' },
          { name: 'Mehmet Koç', email: '', phone: '' }
        ]
      });
    } else if (typeInfo.type === 'excel' || typeInfo.type === 'csv') {
      // Excel/CSV için simüle edilmiş veri
      setPreviewData({
        detected: 'Tabloda 3 sütun, 25 satır veri bulundu',
        sample: [
          { name: 'John Doe', email: 'john@example.com', phone: '555-0001' },
          { name: 'Jane Smith', email: 'jane@example.com', phone: '555-0002' },
          { name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0003' }
        ]
      });
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // AI ile işleme (şimdilik simüle edilmiş)
  const processWithAI = async () => {
    setProcessing(true);
    
    // Simüle edilmiş AI işleme süreci
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simüle edilmiş sonuç
    const processedGuests = [
      { name: 'AI Tespit 1', email: 'ai1@example.com', phone: '555-1111' },
      { name: 'AI Tespit 2', email: 'ai2@example.com', phone: '555-2222' },
      { name: 'AI Tespit 3', email: 'ai3@example.com', phone: '555-3333' },
    ];
    
    setProcessing(false);
    onSubmit(processedGuests);
    onClose();
  };

  const fileTypeInfo = file ? getFileTypeInfo(file) : null;

  return (
    <Modal title="Dosyadan Davetli Aktarımı" onClose={onClose} size="lg">
      <div className="space-y-6 text-white">
        
        {/* Dosya Yükleme Alanı */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-blue-500 bg-blue-500/10' 
              : 'border-gray-600 hover:border-gray-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv,.jpg,.jpeg,.png,.webp"
            onChange={(e) => handleFileSelect(e.target.files?.[0])}
            className="hidden"
          />
          
          {!file ? (
            <div className="space-y-3">
              <FontAwesomeIcon icon={faUpload} className="text-6xl text-gray-400" />
              <div>
                <p className="text-lg font-medium">Dosyayı buraya sürükleyin</p>
                <p className="text-gray-400">veya</p>
                <Button
                  variant="secondary"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2"
                >
                  Dosya Seç
                </Button>
              </div>
              <div className="text-sm text-gray-400">
                <p>Desteklenen formatlar:</p>
                <p>Excel (.xlsx, .xls), CSV, Görsel (.jpg, .png, .webp)</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <FontAwesomeIcon 
                icon={fileTypeInfo.icon} 
                className="text-6xl text-green-400" 
              />
              <div>
                <p className="text-lg font-medium">{file.name}</p>
                <p className="text-gray-400">{fileTypeInfo.label}</p>
                <p className="text-sm text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  setFile(null);
                  setPreviewData(null);
                }}
                size="sm"
              >
                Farklı Dosya Seç
              </Button>
            </div>
          )}
        </div>

        {/* Önizleme Verisi */}
        {previewData && (
          <div className="bg-gray-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Dosya Analizi</h3>
              <span className="text-green-400 text-sm">✓ Analiz Tamamlandı</span>
            </div>
            
            <p className="text-gray-300">{previewData.detected}</p>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">Tespit Edilen Veriler (Örnek):</p>
              <div className="bg-black rounded p-3 space-y-2 max-h-40 overflow-y-auto">
                {previewData.sample.map((item, index) => (
                  <div key={index} className="text-sm grid grid-cols-3 gap-4">
                    <span className="text-white">{item.name}</span>
                    <span className="text-gray-400">{item.email || 'E-posta yok'}</span>
                    <span className="text-gray-400">{item.phone || 'Telefon yok'}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-900 rounded p-3">
              <p className="text-blue-200 text-sm">
                <strong>AI Analizi:</strong> Dosyanız yapay zeka ile analiz edilecek ve 
                eksik bilgiler otomatik olarak tamamlanmaya çalışılacak.
              </p>
            </div>
          </div>
        )}

        {/* İşlem Durumu */}
        {processing && (
          <div className="bg-yellow-900 rounded-lg p-4 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-yellow-200">AI ile dosya işleniyor...</p>
            <p className="text-sm text-yellow-300">Bu işlem birkaç saniye sürebilir</p>
          </div>
        )}

        {/* Aksiyon Butonları */}
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
          <Button
            variant="primary"
            onClick={processWithAI}
            disabled={!file || processing}
          >
            {processing ? 'İşleniyor...' : 'AI ile İşle ve Aktar'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default FileImportModal;