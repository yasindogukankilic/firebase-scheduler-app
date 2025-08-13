// BranchManagement.jsx
import { useEffect, useState } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';

import Button from '../ui/Button';
import Modal from '../ui/Profile/Modal';
import Table from '../ui/Profile/Table';
import BranchForm from './BranchForm';

import { useOrganization } from '../../contexts/OrganizationContext';
import {
  listenBranches,
  addBranch,
  updateBranch,
  deleteBranch
} from '../../lib/firebaseHelpers.ts';

export default function BranchManagement() {
  const { organizationId } = useOrganization();

  const [branches, setBranches] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [modal, setModal] = useState(null); // 'add' | 'edit' | 'delete'
  const [selected, setSelected] = useState(null);

  /* ---------- Dinleyici ----------------------------------------------- */
  useEffect(() => {
    if (!organizationId) return;
    const unsub = listenBranches(organizationId, (d) => {
      setBranches(d);
      setFiltered(d);
    });
    return unsub;
  }, [organizationId]);

  /* ---------- Arama ---------------------------------------------------- */
  const search = (term) => {
    const q = term.toLowerCase();
    setFiltered(
      branches.filter((b) =>
        (b.name || '').toLowerCase().includes(q) ||
        (b.phone || '').includes(term) ||
        (b.address || '').toLowerCase().includes(q)
      )
    );
  };

  /* ---------- Kolonlar ------------------------------------------------- */
  const columns = [
    { key: 'name', label: 'Şube İsmi' },
    { key: 'phone', label: 'Telefon' },
    {
      key: 'address',
      label: 'Adres',
      render: (r) => {
        const adr = r.address || '';
        return adr.length > 50 ? adr.slice(0, 50) + '…' : adr;
      }
    },
  ];

  /* ---------- Aksiyonlar ---------------------------------------------- */
  const actions = (row) => [
    {
      label: 'Düzenle',
      icon: <Edit className="w-4 h-4" />,
      onClick: () => { setSelected(row); setModal('edit'); }
    },
    {
      label: 'Sil',
      icon: <Trash2 className="w-4 h-4" />,
      className: 'text-red-500 hover:text-red-400',
      onClick: () => { setSelected(row); setModal('delete'); }
    }
  ];

  /* ---------- Firestore CRUD ------------------------------------------ */
  const saveBranch = async (b) => {
    if (b.id) {
      await updateBranch(organizationId, b.id, b);
    } else {
      await addBranch(organizationId, {
        name: b.name,
        phone: b.phone,
        address: b.address,
        location: b.location ?? null,
      });
    }
    setModal(null);
  };

  const confirmDelete = async () => {
    await deleteBranch(organizationId, selected.id);
    setModal(null);
  };

  /* ---------- JSX ------------------------------------------------------ */
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Table */}
      <Table
        title="Şubeler"
        columns={columns}
        data={filtered}
        actions={actions}
        searchPlaceholder="Şube ara..."
        onSearch={search}
        headerAction={
          <button
            onClick={() => { setSelected(null); setModal('add'); }}
            className="w-10 h-10 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] hover:scale-105 transition-all duration-300 ease-out flex items-center justify-center shadow-lg"
            title="Yeni Şube"
          >
            <Plus className="w-5 h-5" />
          </button>
        }
      />

      {/* Add/Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <Modal
          title={modal === 'add' ? 'Yeni Şube Ekle' : `Şube Düzenle: ${selected?.name}`}
          onClose={() => setModal(null)}
          size="large"
        >
          <BranchForm
            branch={modal === 'edit' ? selected : null}
            onSave={saveBranch}
            onCancel={() => setModal(null)}
          />
        </Modal>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && (
        <Modal title="Şubeyi Sil" onClose={() => setModal(null)} size="small">
          <div className="text-center space-y-6">
            <div className="w-12 h-12 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#133E87] mb-2">
                Şubeyi Silmek İstediğinize Emin Misiniz?
              </h3>
              <p className="text-[#608BC1]">
                <strong>{selected?.name}</strong> şubesi kalıcı olarak silinecektir.
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={() => setModal(null)}>
                İptal
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Evet, Sil
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}