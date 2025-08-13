// components/analytics/EventDeletePopup.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import EventInfoBox from '../ui/EventInfoBox';

const EventDeletePopup = ({ event, onClose, onDelete }) => {
  return (
    <Modal onClose={onClose} title="">
      <div className="text-center">
        <div className="text-red-600 text-5xl mb-5">
          <FontAwesomeIcon icon={faExclamationTriangle} />
        </div>

        <h2 className="text-white text-2xl font-semibold mb-5 leading-relaxed">
          Etkinliği Silmek İstediğinizden Emin misiniz?
        </h2>

        <p className="text-gray-400 mb-6 leading-relaxed">
          <strong className="text-white">{event.title}</strong> etkinliğini silmek üzeresiniz. Bu işlem geri alınamaz.
        </p>

        <EventInfoBox event={event} />

        <div className="flex justify-center gap-4 flex-col md:flex-row">
          <Button variant="secondary" onClick={onClose}>İptal</Button>
          <Button variant="primary" onClick={() => onDelete(event.id)}>Evet, Etkinliği Sil</Button>
        </div>
      </div>
    </Modal>
  );
};

export default EventDeletePopup;
