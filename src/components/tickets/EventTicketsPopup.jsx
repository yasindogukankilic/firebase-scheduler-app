// components/tickets/EventTicketsPopup.jsx
import { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';

import Modal from '../ui/Modal';
import TicketListSidebar from './TicketListSidebar';
import TicketDetailPanel from './TicketDetailPanel';

const EventTicketsPopup = ({ event, onClose }) => {
  const [participants, setParticipants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Firestore'dan biletleri çek
  useEffect(() => {
    const fetchParticipants = async () => {
      const orgId = 'HQv47or98jGgTdzrAJug'; // 🔁 senin organizasyon ID'n buraya
      const ref = collection(db, `organizations/${orgId}/events/${event.id}/participants`);
      const snapshot = await getDocs(ref);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setParticipants(data);
    };

    fetchParticipants();
  }, [event.id]);

  // Bilet durumu güncelleme (hem UI hem Firestore)
  const handleStatusChange = async (participantId, newStatus) => {
    const orgId = 'HQv47or98jGgTdzrAJug';
    const participantRef = doc(db, `organizations/${orgId}/events/${event.id}/participants/${participantId}`);
    await updateDoc(participantRef, { status: newStatus });

    const updated = participants.map(p =>
      p.id === participantId ? { ...p, status: newStatus } : p
    );
    setParticipants(updated);
  };

  return (
    <Modal onClose={onClose} title={`${event.title} - Biletler`}>
      <div className="flex flex-col md:flex-row overflow-hidden h-[80vh]">
        <TicketListSidebar
          event={event}
          participants={participants}
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          setSearchQuery={setSearchQuery}
          setStatusFilter={setStatusFilter}
          onSelect={setSelectedTicket}
          selectedId={selectedTicket?.id}
        />
        {selectedTicket && (
          <TicketDetailPanel
            event={event}
            ticket={selectedTicket}
            onClose={() => setSelectedTicket(null)}
            onStatusChange={handleStatusChange}
          />
        )}
      </div>
    </Modal>
  );
};

export default EventTicketsPopup;
