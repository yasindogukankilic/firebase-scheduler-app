import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';

const DeleteConfirmPopup = ({ certificate, onConfirm, onCancel }) => {
  return (
    <Modal
      title="Sertifikayı Sil"
      onClose={onCancel}
    >
      <div className="text-white space-y-6">
        <div className="flex items-start">
          <div className="p-3 bg-red-900 rounded-lg mr-4">
            <FontAwesomeIcon icon={faTrashAlt} className="text-red-400 text-2xl" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-1">Emin misiniz?</h2>
            <p className="text-gray-300 text-sm">
              <strong className="text-red-400">{certificate.title}</strong> adlı sertifika silinecek.
              Bu işlem geri alınamaz.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>
            Vazgeç
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Evet, Sil
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmPopup;
