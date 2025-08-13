import { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy, faExternalLink, faCheck } from '@fortawesome/free-solid-svg-icons';
import { getEventName, generateDiscountLink } from '../../data/discountCodes';

const DiscountLinkPopup = ({ discount, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [copyType, setCopyType] = useState('');

  const eventName = getEventName(discount.eventId);
  const discountLink = generateDiscountLink(discount.eventId, discount.code);
  
  // Farklı link formatları
  const linkFormats = {
    full: discountLink,
    short: `etkinlik.com/event/${discount.eventId}?discount=${discount.code}`,
    code: discount.code
  };

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyType(type);
      setTimeout(() => {
        setCopied(false);
        setCopyType('');
      }, 2000);
    } catch (err) {
      console.error('Kopyalama hatası:', err);
    }
  };

  const openLink = () => {
    window.open(discountLink, '_blank');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const isExpired = new Date(discount.validUntil) <= new Date();
  const isFullyUsed = discount.usedCount >= discount.usageLimit;
  const isActive = discount.status === 'active' && !isExpired && !isFullyUsed;

  return (
    <Modal title="İndirim Linki" onClose={onClose}>
      <div className="space-y-6">
        {/* Etkinlik Bilgileri */}
        <div className="bg-gray-900 p-4 rounded-lg">
          <h3 className="text-white text-lg font-semibold mb-3">{eventName}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Etkinlik ID:</span>
              <span className="text-white ml-2">{discount.eventId}</span>
            </div>
            <div>
              <span className="text-gray-400">İndirim Kodu:</span>
              <span className="text-white ml-2 font-mono">{discount.code}</span>
            </div>
            <div>
              <span className="text-gray-400">İndirim Oranı:</span>
              <span className="text-white ml-2">%{discount.discountRate}</span>
            </div>
            <div>
              <span className="text-gray-400">Geçerlilik:</span>
              <span className="text-white ml-2">{formatDate(discount.validUntil)}</span>
            </div>
          </div>
        </div>

        {/* Durum Uyarısı */}
        {!isActive && (
          <div className={`p-3 rounded-lg border ${
            isExpired ? 'bg-yellow-900/30 border-yellow-600' :
            isFullyUsed ? 'bg-orange-900/30 border-orange-600' :
            'bg-red-900/30 border-red-600'
          }`}>
            <div className="text-sm">
              <strong>⚠️ Dikkat:</strong>
              {isExpired && ' Bu indirim kodunun süresi dolmuş.'}
              {isFullyUsed && ' Bu indirim kodu tamamen kullanılmış.'}
              {discount.status === 'inactive' && ' Bu indirim kodu devre dışı.'}
            </div>
          </div>
        )}

        {/* Ana Link */}
        <div className="space-y-3">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              📎 İndirimli Etkinlik Linki
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={linkFormats.full}
                readOnly
                className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white text-sm font-mono"
              />
              <Button
                variant="secondary"
                onClick={() => handleCopy(linkFormats.full, 'full')}
                className="px-3"
              >
                <FontAwesomeIcon 
                  icon={copied && copyType === 'full' ? faCheck : faCopy} 
                  className={copied && copyType === 'full' ? 'text-green-400' : ''}
                />
              </Button>
              <Button
                variant="primary"
                onClick={openLink}
                className="px-3"
              >
                <FontAwesomeIcon icon={faExternalLink} />
              </Button>
            </div>
            {copied && copyType === 'full' && (
              <p className="text-green-400 text-xs mt-1">✅ Link kopyalandı!</p>
            )}
          </div>

          {/* Kısa Link */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              🔗 Kısa Link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={linkFormats.short}
                readOnly
                className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white text-sm font-mono"
              />
              <Button
                variant="secondary"
                onClick={() => handleCopy(linkFormats.short, 'short')}
                className="px-3"
              >
                <FontAwesomeIcon 
                  icon={copied && copyType === 'short' ? faCheck : faCopy} 
                  className={copied && copyType === 'short' ? 'text-green-400' : ''}
                />
              </Button>
            </div>
            {copied && copyType === 'short' && (
              <p className="text-green-400 text-xs mt-1">✅ Kısa link kopyalandı!</p>
            )}
          </div>

          {/* Sadece Kod */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              🏷️ Sadece İndirim Kodu
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={linkFormats.code}
                readOnly
                className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-white text-sm font-mono text-center"
              />
              <Button
                variant="secondary"
                onClick={() => handleCopy(linkFormats.code, 'code')}
                className="px-3"
              >
                <FontAwesomeIcon 
                  icon={copied && copyType === 'code' ? faCheck : faCopy} 
                  className={copied && copyType === 'code' ? 'text-green-400' : ''}
                />
              </Button>
            </div>
            {copied && copyType === 'code' && (
              <p className="text-green-400 text-xs mt-1">✅ İndirim kodu kopyalandı!</p>
            )}
          </div>
        </div>

        {/* Kullanım İstatistikleri */}
        <div className="bg-gray-900 p-4 rounded-lg">
          <h4 className="text-white font-semibold mb-3">📊 Kullanım İstatistikleri</h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-400">{discount.usedCount}</div>
              <div className="text-xs text-gray-400">Kullanıldı</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">{discount.usageLimit - discount.usedCount}</div>
              <div className="text-xs text-gray-400">Kalan</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">
                %{Math.round((discount.usedCount / discount.usageLimit) * 100)}
              </div>
              <div className="text-xs text-gray-400">Kullanım Oranı</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-3">
            <div className="bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${Math.min(100, (discount.usedCount / discount.usageLimit) * 100)}%` 
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Paylaşım Önerileri */}
        <div className="bg-blue-900/20 border border-blue-600 p-4 rounded-lg">
          <h4 className="text-blue-300 font-semibold mb-2">💡 Paylaşım Önerileri</h4>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>• E-posta kampanyalarında tam linki kullanın</li>
            <li>• Sosyal medyada kısa linki tercih edin</li>
            <li>• WhatsApp ve SMS için sadece kodu paylaşabilirsiniz</li>
            <li>• QR kod oluşturmak için tam linki kullanın</li>
          </ul>
        </div>

        {/* Kapatma Butonu */}
        <div className="flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Tamam
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DiscountLinkPopup;