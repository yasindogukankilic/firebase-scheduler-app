import Modal from '../ui/Modal';
import TimeFilterButtons from '../ui/TimeFilterButtons';
import InfoCard from '../ui/InfoCard';
import useTimeFilter from '../../hooks/useTimeFilter';

const DiscountStatsPopup = ({ discount, onClose }) => {
  const { filter, setFilter } = useTimeFilter();

  // Gerçek kullanım verilerini kullanarak istatistik hesaplama
  const calculateStats = () => {
    const usagePercentage = discount.usageLimit > 0 
      ? Math.round((discount.usedCount / discount.usageLimit) * 100)
      : 0;
    
    const remainingUsage = discount.usageLimit - discount.usedCount;
    
    // Geçerlilik durumu kontrolü
    const isExpired = new Date(discount.validUntil) < new Date();
    const isActive = discount.status === 'active' && !isExpired;

    return {
      kullanilan: discount.usedCount,
      kalanKullanim: Math.max(0, remainingUsage),
      kullanımOrani: `${usagePercentage}%`,
      toplam: discount.usageLimit,
      durum: isActive ? 'Aktif' : (isExpired ? 'Süresi Dolmuş' : 'Devre Dışı'),
      gecerlilikTarihi: new Date(discount.validUntil).toLocaleDateString('tr-TR'),
      indirımOrani: `${discount.discountRate}%`
    };
  };

  const stats = calculateStats();

  return (
    <Modal title={`İstatistik: ${discount.code}`} onClose={onClose}>
      <TimeFilterButtons selected={filter} onChange={setFilter} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        <InfoCard 
          title="Kullanılan" 
          value={stats.kullanilan}
          subtitle="kez kullanıldı"
        />
        <InfoCard 
          title="Kalan Kullanım" 
          value={stats.kalanKullanim}
          subtitle="kullanım hakkı"
        />
        <InfoCard 
          title="Kullanım Oranı" 
          value={stats.kullanımOrani}
          subtitle={`${stats.kullanilan}/${stats.toplam}`}
        />
        <InfoCard 
          title="İndirim Oranı" 
          value={stats.indirımOrani}
          subtitle="indirim"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <InfoCard 
          title="Durum" 
          value={stats.durum}
          subtitle="mevcut durum"
        />
        <InfoCard 
          title="Geçerlilik" 
          value={stats.gecerlilikTarihi}
          subtitle="son geçerlilik tarihi"
        />
      </div>

      <div className="mt-6 p-4 bg-gray-900 rounded-lg">
        <h3 className="text-white text-lg font-semibold mb-2">Detaylar</h3>
        <div className="text-gray-300 text-sm space-y-1">
          <p><strong>Etkinlik ID:</strong> {discount.eventId}</p>
          <p><strong>İndirim Kodu:</strong> {discount.code}</p>
          <p><strong>Toplam Limit:</strong> {discount.usageLimit} kullanım</p>
          <p><strong>Kalan Süre:</strong> {
            new Date(discount.validUntil) > new Date() 
              ? `${Math.ceil((new Date(discount.validUntil) - new Date()) / (1000 * 60 * 60 * 24))} gün`
              : 'Süresi dolmuş'
          }</p>
        </div>
      </div>
    </Modal>
  );
};

export default DiscountStatsPopup;