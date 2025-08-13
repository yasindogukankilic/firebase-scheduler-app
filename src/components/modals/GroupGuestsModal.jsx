import { useState, useMemo } from 'react';
import Modal from '../ui/Modal';
import Table from '../ui/Table';
import TimeFilterButtons from '../ui/TimeFilterButtons';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import {useSearchFilter} from '../../hooks/useSearchFilter';

const GroupGuestsModal = ({ group, onClose }) => {
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [sortBy, setSortBy] = useState('name-asc');
  const filtered = useSearchFilter(group.guests, search, ['name', 'email', 'phone']);

  const sortedGuests = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const field = sortBy.startsWith('name') ? 'name' : 'email';
      const direction = sortBy.endsWith('asc') ? 1 : -1;
      return a[field].localeCompare(b[field]) * direction;
    });
  }, [filtered, sortBy]);

  const sortOptions = [
    { label: 'İsim (A-Z)', value: 'name-asc' },
    { label: 'İsim (Z-A)', value: 'name-desc' },
    { label: 'E-posta (A-Z)', value: 'email-asc' },
    { label: 'E-posta (Z-A)', value: 'email-desc' },
  ];

  const handleSave = (updatedRow) => {
    const index = group.guests.findIndex((g) => g.email === editingId);
    if (index > -1) {
      group.guests[index] = updatedRow;
    }
    setEditingId(null);
  };

  const columns = [
    { key: 'name', label: 'Ad Soyad' },
    { key: 'email', label: 'E-posta' },
    { key: 'phone', label: 'Telefon' },
  ];

  const actions = (row) => [
    {
      label: 'Düzenle',
      icon: faPen,
      onClick: () => setEditingId(row.email),
      className: 'text-yellow-400',
    },
  ];

  return (
    <Modal title={`Grup: ${group.name}`} onClose={onClose}>
      <div className="mb-6 space-y-3">
        <input
          type="text"
          value={search}
          placeholder="İsim, e-posta veya telefon ara..."
          className="w-full bg-black border border-gray-700 text-white px-4 py-2 rounded-md"
          onChange={(e) => setSearch(e.target.value)}
        />
        <TimeFilterButtons selected={sortBy} onChange={setSortBy} options={sortOptions} />
      </div>

      <Table
        title={`Toplam ${sortedGuests.length} kişi`}
        columns={columns}
        data={sortedGuests}
        actions={actions}
        editingId={editingId}
        onSaveEdit={handleSave}
        onCancelEdit={() => setEditingId(null)}
        onSearch={() => {}}
      />
    </Modal>
  );
};

export default GroupGuestsModal;
