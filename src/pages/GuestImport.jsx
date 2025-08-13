import { useState, useMemo, useEffect } from 'react';
import {
  collection, getDocs, addDoc, doc, updateDoc, deleteDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import { useOrganization } from '../contexts/OrganizationContext';

import Table from '../components/ui/Profile/Table';
import Modal from '../components/ui/Profile/Modal';
import FileImportModal from '../components/modals/FileImportModal';
import AddGuestModal from '../components/modals/AddGuestModal';
import GuestEditableRow from '../components/ui/GuestEditableRow';
import Button from '../components/ui/Button';
import { Users, Plus, Upload, Edit, Trash2, Eye, Calendar, TrendingUp, Clock } from 'lucide-react';
import { useSearchFilter } from '../hooks/useSearchFilter';

const GuestImport = () => {
  const { organizationId } = useOrganization();
  const [guests, setGuests] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [showFileModal, setShowFileModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [guestAppointments, setGuestAppointments] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [guestToDelete, setGuestToDelete] = useState(null);

  useEffect(() => {
    if (!organizationId) return;

    const fetchGuests = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'organizations', organizationId, 'guests'));
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setGuests(list);
      } catch (error) {
        console.error('🚨 Davetliler alınırken hata:', error);
      }
    };

    fetchGuests();
  }, [organizationId]);

  const filteredGuests = useSearchFilter(guests, search, ['name', 'email', 'phone']);

  const filteredAndSortedGuests = useMemo(() => {
    return [...filteredGuests].sort((a, b) => {
      let field, direction;
      if (sortBy.startsWith('name')) {
        field = 'name';
        direction = sortBy.endsWith('asc') ? 1 : -1;
      } else if (sortBy.startsWith('email')) {
        field = 'email';
        direction = sortBy.endsWith('asc') ? 1 : -1;
      } else {
        field = 'createdAt';
        direction = sortBy.endsWith('asc') ? 1 : -1;
      }
      return field === 'createdAt'
        ? (new Date(a[field]) - new Date(b[field])) * direction
        : a[field].localeCompare(b[field]) * direction;
    });
  }, [filteredGuests, sortBy]);

  const addGuest = async (guestData) => {
    try {
      const docRef = await addDoc(collection(db, 'organizations', organizationId, 'guests'), {
        ...guestData,
        createdAt: new Date().toISOString().split('T')[0],
      });
      setGuests(prev => [...prev, { id: docRef.id, ...guestData }]);
    } catch (err) {
      console.error('🚨 Davetli eklenemedi:', err);
    }
  };

  const handleInlineEdit = async (updatedGuest) => {
    try {
      await updateDoc(
        doc(db, 'organizations', organizationId, 'guests', updatedGuest.id),
        updatedGuest
      );
      setGuests(prev =>
        prev.map(g => (g.id === updatedGuest.id ? updatedGuest : g))
      );
      setEditingId(null);
    } catch (err) {
      console.error('🚨 Güncelleme hatası:', err);
    }
  };

  const deleteGuest = async (guest) => {
    setGuestToDelete(guest);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!guestToDelete) return;
    
    try {
      await deleteDoc(doc(db, 'organizations', organizationId, 'guests', guestToDelete.id));
      setGuests(prev => prev.filter(g => g.id !== guestToDelete.id));
      setShowDeleteConfirm(false);
      setGuestToDelete(null);
    } catch (err) {
      console.error('🚨 Silme hatası:', err);
    }
  };

  const handleFileImport = async (importedGuests) => {
    const batchAdditions = importedGuests.map(async (guest) => {
      const docRef = await addDoc(
        collection(db, 'organizations', organizationId, 'guests'),
        {
          ...guest,
          createdAt: new Date().toISOString().split('T')[0],
        }
      );
      return { id: docRef.id, ...guest };
    });

    const newGuests = await Promise.all(batchAdditions);
    setGuests(prev => [...prev, ...newGuests]);
  };

  // Müşteri detaylarını görüntüle
  const handleViewGuest = async (guest) => {
    setSelectedGuest(guest);
    
    // Müşterinin randevularını çek (örnek veri - gerçek uygulamada Firestore'dan çekilecek)
    try {
      // Burada gerçek randevu verilerini çekebilirsiniz
      // const appointmentsSnapshot = await getDocs(collection(db, 'organizations', organizationId, 'appointments'));
      // const userAppointments = appointmentsSnapshot.docs
      //   .map(doc => ({ id: doc.id, ...doc.data() }))
      //   .filter(appointment => appointment.guestId === guest.id);
      
      // Şimdilik örnek veri
      const sampleAppointments = [
        {
          id: '1',
          service: 'Saç Kesimi',
          date: '2024-01-15',
          duration: '45',
          price: '150'
        },
        {
          id: '2', 
          service: 'Saç Boyama',
          date: '2024-02-10',
          duration: '120',
          price: '300'
        },
        {
          id: '3',
          service: 'Makyaj',
          date: '2024-03-05', 
          duration: '60',
          price: '200'
        }
      ];
      
      setGuestAppointments(sampleAppointments);
      setShowGuestModal(true);
    } catch (error) {
      console.error('Randevular yüklenirken hata:', error);
    }
  };

  // Müşteri istatistikleri
  const guestStats = useMemo(() => {
    if (!guestAppointments.length) return null;
    
    const sortedAppointments = [...guestAppointments].sort((a, b) => new Date(b.date) - new Date(a.date));
    const lastAppointment = sortedAppointments[0];
    const totalSpending = guestAppointments.reduce((sum, apt) => sum + parseFloat(apt.price || 0), 0);
    const averageSpending = totalSpending / guestAppointments.length;
    
    return {
      lastService: lastAppointment?.service || '-',
      lastDate: lastAppointment?.date || '-',
      totalSpending,
      averageSpending
    };
  }, [guestAppointments]);

  const columns = [
    { key: 'name', label: 'Ad Soyad' },
    { key: 'email', label: 'E-posta' },
    { key: 'phone', label: 'Telefon' },
    {
      key: 'createdAt',
      label: 'Eklenme Tarihi',
      render: (row) =>
        typeof row.createdAt?.toDate === 'function'
          ? row.createdAt.toDate().toLocaleDateString('tr-TR')
          : typeof row.createdAt === 'string'
            ? row.createdAt
            : ''
    }
  ];

  const actions = [
    {
      label: 'Görüntüle',
      icon: <Eye className="w-4 h-4" />,
      onClick: handleViewGuest,
      className: 'text-[#608BC1] hover:text-[#133E87]'
    },
    {
      label: 'Düzenle',
      icon: <Edit className="w-4 h-4" />,
      onClick: guest => setEditingId(guest.id),
      className: 'text-[#608BC1] hover:text-[#133E87]'
    },
    {
      label: 'Sil',
      icon: <Trash2 className="w-4 h-4" />,
      onClick: deleteGuest,
      className: 'text-red-500 hover:text-red-700'
    }
  ];

  const sortOptions = [
    { label: 'İsim (A-Z)', value: 'name-asc' },
    { label: 'İsim (Z-A)', value: 'name-desc' },
    { label: 'E-posta (A-Z)', value: 'email-asc' },
    { label: 'E-posta (Z-A)', value: 'email-desc' },
    { label: 'Tarih (Eski)', value: 'date-asc' },
    { label: 'Tarih (Yeni)', value: 'date-desc' }
  ];

  // Table için filtre seçenekleri
  const tableFilterOptions = sortOptions.map(option => ({
    label: option.label,
    value: option.value
  }));

  return (
    <div className="flex-1 p-6">
      {/* Tablo */}
      <Table
        title={`Toplam ${filteredAndSortedGuests.length} Davetli`}
        columns={columns}
        data={filteredAndSortedGuests}
        actions={actions}
        onSearch={(searchTerm) => setSearch(searchTerm)}
        searchPlaceholder="İsim, e-posta veya telefon ile ara..."
        filterOptions={tableFilterOptions}
        selectedFilter={sortBy}
        onFilterChange={setSortBy}
        headerAction={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="p-2 rounded-xl bg-[#F3F3E0] border-2 border-[#608BC1]/30 hover:border-[#133E87] hover:bg-[#133E87]/5 transition-all duration-300 text-[#608BC1] hover:text-[#133E87]"
              title="Yeni Davetli"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowFileModal(true)}
              className="p-2 rounded-xl bg-[#F3F3E0] border-2 border-[#608BC1]/30 hover:border-[#133E87] hover:bg-[#133E87]/5 transition-all duration-300 text-[#608BC1] hover:text-[#133E87]"
              title="Dosyadan Aktar"
            >
              <Upload className="w-4 h-4" />
            </button>
          </div>
        }
        // Inline editing props
        editingId={editingId}
        editableRowComponent={GuestEditableRow}
        onSaveEdit={handleInlineEdit}
        onCancelEdit={() => setEditingId(null)}
      />

      {/* Modallar */}
      {showFileModal && (
        <FileImportModal
          onClose={() => setShowFileModal(false)}
          onSubmit={handleFileImport}
        />
      )}

      {showAddModal && (
        <AddGuestModal
          onClose={() => setShowAddModal(false)}
          onSubmit={addGuest}
        />
      )}

      {/* Silme Onay Modalı */}
      {showDeleteConfirm && guestToDelete && (
        <Modal
          title="Davetli Sil"
          size="small"
          onClose={() => {
            setShowDeleteConfirm(false);
            setGuestToDelete(null);
          }}
        >
          <div className="space-y-4">
            <p className="text-[#133E87]">
              <strong>{guestToDelete.name}</strong> adlı kişiyi silmek istediğinizden emin misiniz?
            </p>
            <p className="text-[#608BC1] text-sm">
              Bu işlem geri alınamaz.
            </p>
            <div className="flex gap-3 pt-4">
              <Button
                variant="danger"
                onClick={confirmDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white"
              >
                Evet, Sil
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setGuestToDelete(null);
                }}
                className="flex-1"
              >
                İptal
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Müşteri Detay Modalı */}
      {showGuestModal && selectedGuest && (
        <Modal
          title={`${selectedGuest.name} - Müşteri Detayları`}
          size="large"
          onClose={() => {
            setShowGuestModal(false);
            setSelectedGuest(null);
            setGuestAppointments([]);
          }}
        >
          <div className="space-y-6">
            {/* Müşteri Özet İstatistikleri */}
            {guestStats && (
              <div className="grid md:grid-cols-3 gap-4">
                {/* Son Hizmet */}
                <div className="bg-[#608BC1]/5 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#608BC1]/10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-[#608BC1]" />
                    </div>
                    <span className="font-medium text-[#133E87] text-sm">Son Hizmet</span>
                  </div>
                  <p className="text-[#133E87] font-semibold">{guestStats.lastService}</p>
                  <p className="text-[#608BC1] text-sm">{guestStats.lastDate}</p>
                </div>

                {/* Ortalama Harcama */}
                <div className="bg-[#608BC1]/5 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#608BC1]/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-[#608BC1]" />
                    </div>
                    <span className="font-medium text-[#133E87] text-sm">Ortalama Harcama</span>
                  </div>
                  <p className="text-[#133E87] font-semibold">₺{guestStats.averageSpending.toFixed(0)}</p>
                  <p className="text-[#608BC1] text-sm">Toplam: ₺{guestStats.totalSpending}</p>
                </div>

                {/* Toplam Randevu */}
                <div className="bg-[#608BC1]/5 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-[#608BC1]/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-[#608BC1]" />
                    </div>
                    <span className="font-medium text-[#133E87] text-sm">Toplam Randevu</span>
                  </div>
                  <p className="text-[#133E87] font-semibold">{guestAppointments.length} Randevu</p>
                  <p className="text-[#608BC1] text-sm">Geçmiş hizmetler</p>
                </div>
              </div>
            )}

            {/* Randevular Tablosu */}
            <div>
              <h3 className="text-lg font-semibold text-[#133E87] mb-4">Randevu Geçmişi</h3>
              <Table
                columns={[
                  { key: 'service', label: 'Hizmet' },
                  { 
                    key: 'date', 
                    label: 'Tarih',
                    render: (row) => new Date(row.date).toLocaleDateString('tr-TR')
                  },
                  { 
                    key: 'duration', 
                    label: 'Süre',
                    render: (row) => `${row.duration} dk`
                  },
                  { 
                    key: 'price', 
                    label: 'Ücret',
                    render: (row) => `₺${row.price}`
                  }
                ]}
                data={guestAppointments}
                actions={[]}
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default GuestImport;