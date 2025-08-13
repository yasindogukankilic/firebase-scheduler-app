import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

const DeleteConfirmPopup = ({ discount, onConfirm, onCancel }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Aktif' : 'Devre Dışı';
  };

  const hasUsage = discount.usedCount > 0;

  return (
    <Modal title="İndirim Kodunu Sil" onClose={onCancel}>
      <div className="text-center">
        <div className="mb-4">
          <FontAwesomeIcon 
            icon={faExclamationTriangle} 
            className="text-red-500 text-6xl mb-4"
          />
        </div>
        
        <h3 className="text-white text-xl font-semibold mb-2">
          Emin misiniz?
        </h3>
        
        <p className="text-gray-300 mb-6">
          Bu işlem geri alınamaz. İndirim kodu kalıcı olarak silinecektir.
        </p>

        {/* İndirim kodu detayları */}
        <div className="bg-gray-900 p-4 rounded-lg mb-6 text-left">
          <h4 className="text-white font-semibold mb-3">Silinecek İndirim Kodu:</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Etkinlik ID:</span>
              <span className="text-white">{discount.eventId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Kod:</span>
              <span className="text-white font-mono">{discount.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">İndirim Oranı:</span>
              <span className="text-white">%{discount.discountRate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Kullanım:</span>
              <span className="text-white">
                {discount.usedCount}/{discount.usageLimit}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Geçerlilik:</span>
              <span className="text-white">{formatDate(discount.validUntil)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Durum:</span>
              <span className={`${
                discount.status === 'active' ? 'text-green-400' : 'text-red-400'
              }`}>
                {getStatusText(discount.status)}
              </span>
            </div>
          </div>
        </div>

        {/* Uyarı mesajları */}
        {hasUsage && (
          <div className="bg-yellow-900/30 border border-yellow-600 p-3 rounded-lg mb-4">
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faExclamationTriangle} 
                className="text-yellow-500 mr-2"
              />
              <span className="text-yellow-200 text-sm">
                <strong>Dikkat:</strong> Bu indirim kodu {discount.usedCount} kez kullanılmış. 
                Silme işlemi geçmiş kullanım verilerini de etkileyebilir.
              </span>
            </div>
          </div>
        )}

        {discount.status === 'active' && new Date(discount.validUntil) > new Date() && (
          <div className="bg-red-900/30 border border-red-600 p-3 rounded-lg mb-4">
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faExclamationTriangle} 
                className="text-red-500 mr-2"
              />
              <span className="text-red-200 text-sm">
                <strong>Uyarı:</strong> Bu indirim kodu hala aktif ve geçerli. 
                Kullanıcılar bu kodu hala kullanabilir durumda.
              </span>
            </div>
          </div>
        )}

        {/* Aksiyon butonları */}
        <div className="flex justify-center gap-4">
          <Button variant="secondary" onClick={onCancel}>
            Vazgeç
          </Button>
          <Button 
            variant="danger" 
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            Evet, Sil
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmPopup;