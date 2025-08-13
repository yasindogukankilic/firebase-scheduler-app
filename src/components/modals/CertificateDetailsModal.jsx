import { useEffect, useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDownload,
  faShare,
  faCertificate,
  faCalendar,
  faBuilding,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import { getCertificateTypeLabel } from '../../data/certificates';
import { db } from '../../firebase';

const CertificateDetailsModal = ({ certificate, onClose, organizationId }) => {
  const [eventName, setEventName] = useState('Yükleniyor...');
  
  useEffect(() => {
    const fetchEventName = async () => {
      try {
        const docRef = db.collection('organizations')
                         .doc(organizationId)
                         .collection('events')
                         .doc(certificate.eventId);
        const snapshot = await docRef.get();
        if (snapshot.exists) {
          setEventName(snapshot.data().name);
        } else {
          setEventName('Etkinlik bulunamadı');
        }
      } catch (error) {
        console.error('Etkinlik verisi alınırken hata:', error);
        setEventName('Etkinlik yüklenemedi');
      }
    };

    if (organizationId && certificate.eventId) {
      fetchEventName();
    }
  }, [organizationId, certificate.eventId]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownload = () => {
    console.log('Sertifika indiriliyor:', certificate.id);
  };

  const handleShare = () => {
    console.log('Sertifika paylaşılıyor:', certificate.id);
  };

  const typeColors = {
    'Katılım': 'bg-blue-900 text-blue-300 border-blue-600',
    'Başarı': 'bg-green-900 text-green-300 border-green-600',
    'Tamamlama': 'bg-purple-900 text-purple-300 border-purple-600',
    'Özel': 'bg-yellow-900 text-yellow-300 border-yellow-600'
  };

  return (
    <Modal title="Sertifika Detayları" onClose={onClose}>
      <div className="space-y-6">
        {/* Başlık Bilgileri */}
        <div className="bg-black border border-gray-700 p-6 rounded-lg">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <div className="bg-blue-900 p-3 rounded-lg mr-4">
                <FontAwesomeIcon icon={faCertificate} className="text-blue-300 text-2xl" />
              </div>
              <div>
                <h3 className="text-white text-xl font-semibold mb-1">{certificate.title}</h3>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm border ${
                    typeColors[certificate.type] || 'bg-gray-900 text-gray-300 border-gray-600'
                  }`}>
                    {getCertificateTypeLabel(certificate.type)}
                  </span>
                  <span className="text-gray-400 text-sm">
                    <FontAwesomeIcon icon={faUsers} className="mr-1" />
                    {certificate.recipients?.length || 0} alıcı
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={handleShare} className="px-3">
                <FontAwesomeIcon icon={faShare} />
              </Button>
              <Button variant="primary" onClick={handleDownload} className="px-3">
                <FontAwesomeIcon icon={faDownload} />
              </Button>
            </div>
          </div>
        </div>

        {/* Detaylar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Etkinlik Bilgileri</label>
              <div className="bg-black border border-gray-700 p-3 rounded-lg">
                <div className="text-white font-medium">{eventName}</div>
                <div className="text-gray-400 text-sm">{certificate.eventId}</div>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-1">Veren Kurum</label>
              <div className="bg-black border border-gray-700 p-3 rounded-lg">
                <div className="text-white flex items-center">
                  <FontAwesomeIcon icon={faBuilding} className="mr-2 text-gray-400" />
                  {certificate.issuer}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-1">Oluşturulma Tarihi</label>
              <div className="bg-black border border-gray-700 p-3 rounded-lg">
                <div className="text-white flex items-center">
                  <FontAwesomeIcon icon={faCalendar} className="mr-2 text-gray-400" />
                  {formatDate(certificate.createdAt)}
                </div>
              </div>
            </div>
          </div>

          {/* Açıklama */}
          <div>
            <label className="block text-gray-400 text-sm mb-1">Açıklama</label>
            <div className="bg-black border border-gray-700 p-3 rounded-lg h-full">
              <div className="text-white text-sm leading-relaxed">
                {certificate.description}
              </div>
            </div>
          </div>
        </div>

        {/* Alıcılar */}
        {certificate.recipients?.length > 0 ? (
          <div>
            <label className="block text-gray-400 text-sm mb-2">
              Sertifika Alıcıları ({certificate.recipients.length} kişi)
            </label>
            <div className="bg-black border border-gray-700 rounded-lg max-h-60 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {certificate.recipients.map((r, i) => (
                <div key={r.id || i} className="bg-gray-800 p-3 rounded-lg flex items-center">
                  <div className="bg-blue-900 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-300 text-sm font-semibold">
                      {r.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{r.name}</div>
                    <div className="text-gray-400 text-xs">{r.email}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-black border border-gray-700 p-6 rounded-lg text-center">
            <div className="text-gray-400 mb-2">
              <FontAwesomeIcon icon={faUsers} className="text-3xl" />
            </div>
            <div className="text-gray-300">Henüz hiç alıcı eklenmemiş</div>
            <div className="text-gray-500 text-sm">
              Sertifikayı düzenleyerek alıcıları ekleyebilirsiniz
            </div>
          </div>
        )}

        {/* Kapat */}
        <div className="flex justify-end">
          <Button variant="primary" onClick={onClose}>Kapat</Button>
        </div>
      </div>
    </Modal>
  );
};

export default CertificateDetailsModal;
