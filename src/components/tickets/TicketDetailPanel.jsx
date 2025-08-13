// components/tickets/TicketDetailPanel.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCheck, faExchangeAlt, faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import StatusBadge from '../ui/StatusBadge';

const TicketDetailPanel = ({ event, ticket, onClose, onStatusChange }) => {
  return (
    <div className="flex flex-col w-full md:w-1/2 overflow-y-auto">
      <div className="md:hidden p-3 border-b border-gray-800">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Listeye Dön
        </button>
      </div>

      <div className="p-5">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white">{ticket.name}</h3>
          <p className="text-gray-400">{ticket.email}</p>
        </div>

        <div className="bg-black border border-gray-800 rounded-lg p-4 mb-6 grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-400 mb-1">Bilet Türü</p>
            <p className="text-white font-medium">{ticket.ticketType}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Durum</p>
            <StatusBadge status={ticket.status} />
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Etkinlik</p>
            <p className="text-white font-medium">{event.title}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Tarih</p>
            <p className="text-white font-medium">{event.date}</p>
          </div>
        </div>

        <div className="bg-black border border-gray-800 rounded-lg p-4 mb-6">
          <h4 className="text-white font-medium mb-3">Durumu Güncelle</h4>
          <div className="flex flex-wrap gap-3">
            {ticket.status !== 'Aktif' && (
              <button
                onClick={() => onStatusChange(ticket.id, 'Aktif')}
                className="flex items-center gap-2 bg-green-900/20 text-green-500 px-3 py-2 rounded hover:bg-green-900/30 transition"
              >
                <FontAwesomeIcon icon={faCheck} />
                Aktif
              </button>
            )}
            {ticket.status !== 'İade İsteği' && (
              <button
                onClick={() => onStatusChange(ticket.id, 'İade İsteği')}
                className="flex items-center gap-2 bg-yellow-900/20 text-yellow-500 px-3 py-2 rounded hover:bg-yellow-900/30 transition"
              >
                <FontAwesomeIcon icon={faExchangeAlt} />
                İade İsteği
              </button>
            )}
            {ticket.status !== 'İade Edildi' && (
              <button
                onClick={() => onStatusChange(ticket.id, 'İade Edildi')}
                className="flex items-center gap-2 bg-red-900/20 text-red-500 px-3 py-2 rounded hover:bg-red-900/30 transition"
              >
                <FontAwesomeIcon icon={faTimesCircle} />
                İade Edildi
              </button>
            )}
          </div>
        </div>

        <div className="bg-black border border-gray-800 rounded-lg p-4">
          <h4 className="text-white font-medium mb-3">Bilet Bilgileri</h4>
          <p className="text-sm text-gray-400">
            Bu bilet <span className="text-white">{event.date}</span> tarihinde gerçekleşecek olan
            <span className="text-white"> {event.title}</span> etkinliği için
            <span className="text-white"> {ticket.ticketType}</span> tipinde alınmıştır.
            Etkinlik Konumu: <span className="text-white">{event.location}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailPanel;
