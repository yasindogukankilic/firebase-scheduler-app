// NotificationDropdown.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons';

const NotificationDropdown = ({ open, setOpen, closeOther }) => {
  const notifications = [
    { id: 1, title: 'Yeni Etkinlik Talebi', description: 'Yaz Konseri 2025 için yeni bir talep.', time: '30 dakika önce', read: false },
    { id: 2, title: 'Ödeme Onaylandı', description: '5.000₺ hesabınıza aktarıldı.', time: '2 saat önce', read: false },
    { id: 3, title: 'Sistem Güncellemesi', description: 'Sistem bakımı yapılacak.', time: '1 gün önce', read: true },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const toggle = () => {
    setOpen(!open);
    if (!open) closeOther();
  };

  return (
    <div className="relative">
      <div className="relative w-10 h-10 flex items-center justify-center cursor-pointer bg-[#F3F3E0] border border-[#608BC1] rounded-xl transition-all duration-300 ease-out hover:bg-[#133E87] hover:scale-105 group" onClick={toggle}>
        <FontAwesomeIcon icon={faBell} className="text-[#133E87] group-hover:text-white transition-colors duration-300" />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 bg-[#133E87] text-white text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
            {unreadCount}
          </div>
        )}
      </div>

      {open && (
        <div className="absolute top-12 right-[-10px] w-80 bg-[#F3F3E0] border border-[#608BC1] rounded-xl shadow-2xl z-[1000] overflow-hidden">
          <div className="flex justify-between items-center p-4 border-b border-[#608BC1]/30">
            <h3 className="text-base font-semibold text-[#133E87] m-0">Bildirimler</h3>
            <div className="bg-[#133E87] text-white text-xs px-2 py-0.5 rounded-full">{unreadCount}</div>
          </div>

          <div className="max-h-[300px] overflow-y-auto">
            {notifications.map(n => (
              <div
                key={n.id}
                className={`p-4 border-b border-[#608BC1]/20 cursor-pointer hover:bg-[#133E87]/10 transition-colors duration-200 ${n.read ? '' : 'bg-[#133E87]/5 relative pl-6'}`}
              >
                {!n.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#133E87] rounded-full"></div>}
                <div className="pl-2">
                  <div className="font-medium text-[#133E87] mb-1">{n.title}</div>
                  <div className="text-sm text-[#608BC1] mb-1">{n.description}</div>
                  <div className="text-xs text-[#608BC1]/70">{n.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 text-center">
            <button className="text-[#133E87] hover:text-[#608BC1] text-sm font-medium w-full transition-colors duration-300">
              Tüm Bildirimleri Gör
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;