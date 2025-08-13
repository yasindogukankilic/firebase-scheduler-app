/* =========================================================================
   src/components/Dashboard/Dashboard.jsx
   ========================================================================= */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { db } from '../../firebase';
import { Calendar, Plus } from 'lucide-react';

import EventDeletePopup   from '../../components/modals/EventDeletePopup';
import EventTicketsPopup  from '../../components/tickets/EventTicketsPopup';
import EventWeekView      from './EventWeekView';
import Button             from '../ui/Button';
import { usePopup }       from '../../hooks/usePopup';
import { useOrganization } from '../../contexts/OrganizationContext';

import AppointmentModal   from './AppointmentModal';
import {
  getEventsFromGoogleCalendar,
} from '../../utils/googleCalendar';      // Google API fonksiyonu

/* ========================================================================= */

const Dashboard = () => {
  /* ——————————————————— react hooks / context ——————————————————— */
  const navigate                     = useNavigate();
  const { popup, open, close }       = usePopup();
  const { organizationId, userData } = useOrganization();   // accessToken burada

  /* ——————————————————— local state ——————————————————— */
  const [events, setEvents]          = useState([]);        // EventWeekView'e gidecek dizi
  const [selectedEvent, setSelected] = useState(null);      // Popup'lar için seçilen
  const [isModalOpen, setModalOpen]  = useState(false);     // Randevu modalı
  const [currentDate, setCurrentDate]= useState(new Date());/* Haftanın ilk günü kontrol */

  /* ——————————————————— Google Calendar fetch ——————————————————— */
  useEffect(() => {
    const fetchGoogleWeek = async () => {
      /* Henüz Google bağlanmadıysa çık */
      if (!userData?.accessToken) {
        setEvents([]);
        return;
      }

      /* Haftanın Pazartesi – Pazar tarihleri */
      const monday = new Date(currentDate);
      const dow    = monday.getDay();                       // 0=Sun  … 6=Sat
      monday.setDate(monday.getDate() - (dow === 0 ? 6 : dow - 1));
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 7);

      /* Google Calendar'dan çek */
      const googleEvents = await getEventsFromGoogleCalendar({
        accessToken: userData.accessToken,
        timeMin: monday,
        timeMax: sunday,
        calendarSummary: 'Randevu Takvimi',                 // Özel takvim adı
      });

      setEvents(googleEvents);
    };

    fetchGoogleWeek();
  }, [userData?.accessToken, currentDate]);

  /* ——————————————————— (Opsiyonel) Firestore silme örneği ———————————————————
       Sadece hâlâ组织 Firestore verisi tutuyorsanız kullanın; aksi durumda silebilirsiniz. */
  const deleteEventWithSubcollections = async (orgId, eventId) => {
    /* Alt koleksiyon isimleri */
    const subs = ['participants', 'tickets', 'discountCoupons'];

    /* Paralel silme */
    for (const sub of subs) {
      const snap = await getDocs(
        collection(db, `organizations/${orgId}/events/${eventId}/${sub}`)
      );
      await Promise.all(snap.docs.map((s) => deleteDoc(s.ref)));
    }

    /* Ana dokümanlar */
    await deleteDoc(doc(db, `organizations/${orgId}/events/${eventId}`));
    await deleteDoc(doc(db, `events/${eventId}`));
  };

  /* ——————————————————— Popup helper ——————————————————— */
  const openPopup = (type, ev = null) => {
    setSelected(ev);
    open(type);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEvent) return;
    try {
      if (organizationId) {
        await deleteEventWithSubcollections(organizationId, selectedEvent.id);
      }
      /* Google Calendar'dan silme gerekiyorsa burada ek API çağrısı yapabilirsiniz. */
      setEvents((prev) => prev.filter((e) => e.id !== selectedEvent.id));
      close();
    } catch (err) {
      console.error('❌ Silme hatası:', err);
    }
  };

  /* ====================================================================== */
  /* --------------------------------- JSX -------------------------------- */
  /* ====================================================================== */
  return (
    <div className="flex-1 p-6">
      {/* Haftalık takvim görünümü */}
      <EventWeekView
        events={events}
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}    /* ↔ hafta butonları senkron */
        onView={(e)   => navigate('/empty-page')}
        onEdit={(e)   => console.log('Edit', e)}
        onDelete={(e) => openPopup('delete', e)}
        onTickets={(e)=> openPopup('tickets', e)}
        onNewAppointment={() => setModalOpen(true)}
      />

      {/* Silme popup'ı */}
      {popup === 'delete' && selectedEvent && (
        <EventDeletePopup
          event={selectedEvent}
          onClose={close}
          onDelete={handleDeleteConfirm}
        />
      )}

      {/* Bilet popup'ı */}
      {popup === 'tickets' && selectedEvent && (
        <EventTicketsPopup
          event={selectedEvent}
          onClose={close}
          onStatusChange={(eventId, ticketId, status) =>
            console.log(eventId, ticketId, status)
          }
        />
      )}

      {/* Randevu oluştur modalı */}
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;