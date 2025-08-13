// components/tickets/TicketListSidebar.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import StatusBadge from '../ui/StatusBadge';
import SearchBar from '../ui/SearchBar';
import { useSearchFilter } from '../../hooks/useSearchFilter';

const TicketListSidebar = ({
  event,
  participants,
  searchQuery,
  statusFilter,
  setSearchQuery,
  setStatusFilter,
  onSelect,
  selectedId
}) => {
  const filtered = useSearchFilter(participants, searchQuery, ['name', 'email', 'ticketType']).filter(
    p => statusFilter === 'all' || p.status.toLowerCase() === statusFilter.toLowerCase()
  );

  return (
    <div className="flex flex-col w-full md:w-1/2 border-r border-gray-800 overflow-y-auto">
      <div className="p-5">
        <div className="text-sm text-gray-300 flex justify-between mb-4">
          <span>Toplam: <span className="text-white font-medium">{participants.length}</span> bilet</span>
          <span>Doluluk: <span className="text-white font-medium">
            {event.totalTickets > 0 ? Math.round((event.ticketsSold / event.totalTickets) * 100) : 0}%
          </span></span>
        </div>

        <div className="flex flex-col gap-4">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="İsim, e-posta veya bilet türü ara..."
          />

          <div className="relative">
            <select
              className="w-full bg-black border border-gray-800 rounded-lg py-2 pl-10 pr-4 text-white focus:border-purple-500 outline-none appearance-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tüm Durumlar</option>
              <option value="Aktif">Aktif</option>
              <option value="İade İsteği">İade İsteği</option>
              <option value="İade Edildi">İade Edildi</option>
            </select>
            <FontAwesomeIcon icon="filter" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 space-y-2 overflow-y-auto">
        {filtered.length > 0 ? (
          filtered.map(participant => (
            <div
              key={participant.id}
              onClick={() => onSelect(participant)}
              className={`p-4 rounded-lg border cursor-pointer transition ${
                selectedId === participant.id
                  ? 'border-purple-500 bg-black'
                  : 'border-gray-800 hover:border-gray-700 hover:bg-black'
              }`}
            >
              <div className="flex justify-between mb-2">
                <h3 className="text-white font-medium">{participant.name}</h3>
                <StatusBadge status={participant.status} />
              </div>
              <p className="text-sm text-gray-400">{participant.email}</p>
              <p className="text-sm text-gray-400">Bilet Türü: <span className="text-gray-300">{participant.ticketType}</span></p>
              <div className="mt-2 flex justify-end">
                <span className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
                  Detay Gör <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-400 text-center py-8">Arama kriterine uygun bilet bulunamadı.</div>
        )}
      </div>
    </div>
  );
};

export default TicketListSidebar;
