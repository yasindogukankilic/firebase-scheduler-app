// BranchArtistsModal.jsx
import { useEffect, useState } from 'react';
import { Edit, Trash2, Plus, Clock, Shield } from 'lucide-react';

import Button from '../ui/Button';
import InputGroup from '../ui/Profile/InputGroup';
import Modal from '../ui/Profile/Modal';
import Table from '../ui/Profile/Table';

import { useOrganization } from '../../contexts/OrganizationContext';
import {
  listenBranchArtists,
  addBranchArtist,
  updateBranchArtist,
  deleteBranchArtist,
} from '../../lib/firebaseHelpers.ts';

const BranchArtistsModal = ({ branchId, onClose }) => {
  const { organizationId } = useOrganization();

  const [artists, setArtists] = useState([]);
  const [filteredArtists, setFiltered] = useState([]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [askDelete, setAskDelete] = useState(false);

  const defaultForm = {
    name: '',
    phone: '',
    specialty: '',
    workingHours: {
      monday: { enabled: true, start: '09:00', end: '18:00' },
      tuesday: { enabled: true, start: '09:00', end: '18:00' },
      wednesday: { enabled: true, start: '09:00', end: '18:00' },
      thursday: { enabled: true, start: '09:00', end: '18:00' },
      friday: { enabled: true, start: '09:00', end: '18:00' },
      saturday: { enabled: false, start: '09:00', end: '18:00' },
      sunday: { enabled: false, start: '09:00', end: '18:00' }
    },
    permissions: {
      enabled: false,
      email: '',
      password: '',
      modules: {
        appointments: 'hidden',
        payments: 'hidden',
        services: 'hidden',
        packages: 'hidden',
        employees: 'hidden',
        statistics: 'hidden',
        settings: 'hidden'
      }
    }
  };

  const [form, setForm] = useState(defaultForm);
  const [err, setErr] = useState({});

  const days = [
    { key: 'monday', label: 'Pazartesi' },
    { key: 'tuesday', label: 'Salı' },
    { key: 'wednesday', label: 'Çarşamba' },
    { key: 'thursday', label: 'Perşembe' },
    { key: 'friday', label: 'Cuma' },
    { key: 'saturday', label: 'Cumartesi' },
    { key: 'sunday', label: 'Pazar' }
  ];

  const modules = [
    { key: 'appointments', label: 'Randevular' },
    { key: 'payments', label: 'Ödemeler' },
    { key: 'services', label: 'Hizmetler' },
    { key: 'packages', label: 'Paketler' },
    { key: 'employees', label: 'Çalışanlar' },
    { key: 'statistics', label: 'İstatistikler' },
    { key: 'settings', label: 'Ayarlar' }
  ];

  /* --------- Firestore dinleyici ------------------------------------- */
  useEffect(() => {
    if (!organizationId || !branchId) return;
    const unsub = listenBranchArtists(organizationId, branchId, (data) => {
      setArtists(data);
      setFiltered(data);
    });
    return unsub;
  }, [organizationId, branchId]);

  /* --------- Arama ---------------------------------------------------- */
  const handleSearch = (term) => {
    const q = term.toLowerCase();
    setFiltered(
      artists.filter(
        (a) =>
          (a.name || '').toLowerCase().includes(q) ||
          (a.specialty || '').toLowerCase().includes(q) ||
          (a.phone || '').includes(term)
      )
    );
  };

  /* --------- Form helpers -------------------------------------------- */
  const openNew = () => {
    setSelected(null);
    setForm(defaultForm);
    setErr({});
    setIsFormOpen(true);
  };

  const openEdit = (artist) => {
    setSelected(artist);
    setForm({ ...defaultForm, ...artist });
    setErr({});
    setIsFormOpen(true);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'İsim gerekli';
    if (!form.phone.trim()) e.phone = 'Telefon gerekli';
    if (!form.specialty.trim()) e.specialty = 'Uzmanlık gerekli';
    
    if (form.permissions.enabled) {
      if (!form.permissions.email.trim()) e.email = 'E-posta gerekli';
      if (!form.permissions.password.trim()) e.password = 'Şifre gerekli';
    }
    
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const saveArtist = async () => {
    if (!validate()) return;

    if (selected) {
      await updateBranchArtist(organizationId, branchId, selected.id, form);
    } else {
      await addBranchArtist(organizationId, branchId, form);
    }
    setIsFormOpen(false);
  };

  const confirmDelete = async () => {
    await deleteBranchArtist(organizationId, branchId, selected.id);
    setAskDelete(false);
  };

  const updateWorkingHours = (day, field, value) => {
    setForm(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: {
          ...prev.workingHours[day],
          [field]: value
        }
      }
    }));
  };

  const updatePermissions = (field, value) => {
    setForm(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [field]: value
      }
    }));
  };

  const updateModulePermission = (module, permission) => {
    setForm(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        modules: {
          ...prev.permissions.modules,
          [module]: permission
        }
      }
    }));
  };

  /* --------- Tablo kolon ve aksiyonları ------------------------------ */
  const columns = [
    { key: 'name', label: 'İsim' },
    { key: 'specialty', label: 'Uzmanlık' },
    { key: 'phone', label: 'Telefon' },
    {
      key: 'permissions',
      label: 'Yetki',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          row.permissions?.enabled 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {row.permissions?.enabled ? 'Aktif' : 'Pasif'}
        </span>
      )
    }
  ];

  const tableActions = (row) => [
    {
      label: 'Düzenle',
      icon: <Edit className="w-4 h-4" />,
      onClick: () => openEdit(row),
    },
    {
      label: 'Sil',
      icon: <Trash2 className="w-4 h-4" />,
      className: 'text-red-500 hover:text-red-400',
      onClick: () => {
        setSelected(row);
        setAskDelete(true);
      },
    },
  ];

  /* --------- UI ------------------------------------------------------- */
  if (!branchId) {
    return (
      <div className="py-8 text-center space-y-3">
        <p className="text-yellow-600">Eğitmen eklemek için önce şubeyi kaydedin.</p>
        <Button variant="secondary" onClick={onClose}>Kapat</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Table
        title="Eğitmenler"
        columns={columns}
        data={filteredArtists}
        actions={tableActions}
        searchPlaceholder="Eğitmen ara..."
        onSearch={handleSearch}
        headerAction={
          <button
            onClick={openNew}
            className="w-10 h-10 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] hover:scale-105 transition-all duration-300 ease-out flex items-center justify-center shadow-lg"
            title="Yeni Eğitmen"
          >
            <Plus className="w-5 h-5" />
          </button>
        }
      />

      {/* ---------- Artist Form Modal ----------------------------------- */}
      {isFormOpen && (
        <Modal
          title={selected ? 'Eğitmen Düzenle' : 'Yeni Eğitmen'}
          onClose={() => setIsFormOpen(false)}
          size="large"
        >
          <div className="space-y-8">
            {/* Temel Bilgiler */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2">
                Temel Bilgiler
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <InputGroup
                    name="name"
                    label="İsim"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Eğitmen adı"
                  />
                  {err.name && <p className="text-red-500 text-sm mt-1">{err.name}</p>}
                </div>
                <div>
                  <InputGroup
                    name="phone"
                    label="Telefon"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+90 555 123 45 67"
                  />
                  {err.phone && <p className="text-red-500 text-sm mt-1">{err.phone}</p>}
                </div>
              </div>
              <InputGroup
                name="specialty"
                label="Uzmanlık"
                value={form.specialty}
                onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                placeholder="Örn: Keman Eğitmeni"
              />
              {err.specialty && <p className="text-red-500 text-sm mt-1">{err.specialty}</p>}
            </div>

            {/* Çalışma Saatleri */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Çalışma Saatleri
              </h3>
              <div className="space-y-4">
                {days.map(day => (
                  <div key={day.key} className="flex items-center gap-4 p-4 bg-[#608BC1]/5 rounded-xl">
                    <div className="w-24">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={form.workingHours[day.key].enabled}
                          onChange={(e) => updateWorkingHours(day.key, 'enabled', e.target.checked)}
                          className="rounded border-[#608BC1] text-[#133E87]"
                        />
                        <span className="text-sm font-medium text-[#133E87]">{day.label}</span>
                      </label>
                    </div>
                    {form.workingHours[day.key].enabled && (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={form.workingHours[day.key].start}
                          onChange={(e) => updateWorkingHours(day.key, 'start', e.target.value)}
                          className="px-3 py-1 bg-[#F3F3E0] border border-[#608BC1]/30 rounded-lg text-[#133E87] text-sm"
                        />
                        <span className="text-[#608BC1]">-</span>
                        <input
                          type="time"
                          value={form.workingHours[day.key].end}
                          onChange={(e) => updateWorkingHours(day.key, 'end', e.target.value)}
                          className="px-3 py-1 bg-[#F3F3E0] border border-[#608BC1]/30 rounded-lg text-[#133E87] text-sm"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Yetki Yönetimi */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-[#133E87] border-b border-[#608BC1]/20 pb-2 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Yetki Yönetimi
              </h3>
              
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.permissions.enabled}
                    onChange={(e) => updatePermissions('enabled', e.target.checked)}
                    className="rounded border-[#608BC1] text-[#133E87]"
                  />
                  <span className="text-sm font-medium text-[#133E87]">Yetki Ver</span>
                </label>
              </div>

              {form.permissions.enabled && (
                <div className="space-y-6 p-4 bg-[#608BC1]/5 rounded-xl">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <InputGroup
                        name="email"
                        label="E-posta"
                        type="email"
                        value={form.permissions.email}
                        onChange={(e) => updatePermissions('email', e.target.value)}
                        placeholder="egitmen@example.com"
                      />
                      {err.email && <p className="text-red-500 text-sm mt-1">{err.email}</p>}
                    </div>
                    <div>
                      <InputGroup
                        name="password"
                        label="Şifre"
                        type="password"
                        value={form.permissions.password}
                        onChange={(e) => updatePermissions('password', e.target.value)}
                        placeholder="Güvenli şifre"
                      />
                      {err.password && <p className="text-red-500 text-sm mt-1">{err.password}</p>}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-[#133E87]">Modül İzinleri</h4>
                    <div className="grid gap-3">
                      {modules.map(module => (
                        <div key={module.key} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                          <span className="text-sm font-medium text-[#133E87]">{module.label}</span>
                          <select
                            value={form.permissions.modules[module.key]}
                            onChange={(e) => updateModulePermission(module.key, e.target.value)}
                            className="px-3 py-1 bg-[#F3F3E0] border border-[#608BC1]/30 rounded-lg text-[#133E87] text-sm"
                          >
                            <option value="hidden">Gizli</option>
                            <option value="view">Görebilir</option>
                            <option value="edit">Düzenleyebilir</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t border-[#608BC1]/20">
              <Button variant="secondary" onClick={() => setIsFormOpen(false)}>
                İptal
              </Button>
              <Button variant="primary" onClick={saveArtist}>
                Kaydet
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* ---------- Delete Confirm Modal -------------------------------- */}
      {askDelete && (
        <Modal
          title="Eğitmeni Sil"
          onClose={() => setAskDelete(false)}
          size="small"
        >
          <div className="text-center space-y-6">
            <div className="w-12 h-12 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#133E87] mb-2">
                Eğitmeni Silmek İstediğinize Emin Misiniz?
              </h3>
              <p className="text-[#608BC1]">
                <strong>{selected?.name}</strong> adlı eğitmen kalıcı olarak silinecektir.
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={() => setAskDelete(false)}>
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
};

export default BranchArtistsModal;