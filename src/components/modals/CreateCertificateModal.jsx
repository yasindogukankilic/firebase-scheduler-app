import { useEffect, useState } from 'react';
import {
  collection,
  doc,
  onSnapshot
} from 'firebase/firestore';
import { db } from '../../firebase';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { certificateTypes } from '../../data/certificates';

const CreateCertificateModal = ({
  onClose,
  onSubmit,
  initialData = {},
  organizationId,
}) => {
  const [form, setForm] = useState({
    eventId: initialData.eventId || '',
    type: initialData.type || 'Katılım',
    title: initialData.title || '',
    issuer: initialData.issuer || '',
    description: initialData.description || '',
    logo: initialData.logo || '',
  });

  const [events, setEvents] = useState([]);
  const [errors, setErrors] = useState({});
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    if (!organizationId) {
      console.warn('🚫 organizationId eksik!');
      return;
    }

    const eventRef = collection(db, 'organizations', organizationId, 'events');

    const unsubscribe = onSnapshot(eventRef, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(fetched);
      setLoadingEvents(false);
    }, (error) => {
      console.error('❌ Firestore etkinlik verisi hatası:', error);
      setLoadingEvents(false);
    });

    return () => unsubscribe();
  }, [organizationId]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.eventId) newErrors.eventId = 'Etkinlik seçimi gereklidir';
    if (!form.title.trim()) newErrors.title = 'Sertifika başlığı gereklidir';
    if (!form.issuer.trim()) newErrors.issuer = 'Veren kurum gereklidir';
    if (!form.description.trim()) newErrors.description = 'Açıklama gereklidir';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const certificate = {
      eventId: form.eventId,
      type: form.type,
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      description: form.description.trim(),
      logo: form.logo.trim(),
    };

    onSubmit(certificate);
  };

  const getSelectedEventName = () => {
    const selected = events.find(e => e.id === form.eventId);
    return selected ? selected.name : '';
  };

  const generateTitle = () => {
    const eventName = getSelectedEventName();
    const typeLabel = certificateTypes.find(t => t.value === form.type)?.label || form.type;
    return eventName && typeLabel ? `${eventName} ${typeLabel}` : '';
  };

  const autoFillTitle = () => {
    const title = generateTitle();
    if (title) handleChange('title', title);
  };

  return (
    <Modal
      title={initialData?.id ? 'Sertifikayı Düzenle' : 'Yeni Sertifika Oluştur'}
      onClose={onClose}
    >
      <div className="space-y-3 text-white">
        {/* Etkinlik Seçimi */}
        <div>
          <label className="block text-sm mb-1">Etkinlik <span className="text-red-500">*</span></label>
          <select
            value={form.eventId}
            onChange={(e) => handleChange('eventId', e.target.value)}
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.eventId ? 'border-red-500' : 'border-gray-700'}`}
          >
            <option value="">Etkinlik seçiniz...</option>
            {loadingEvents ? (
              <option disabled value="">Yükleniyor...</option>
            ) : events.length === 0 ? (
              <option disabled value="">Hiç etkinlik bulunamadı</option>
            ) : (
              events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.name} ({event.id})
                </option>
              ))
            )}
          </select>
          {errors.eventId && <p className="text-red-500 text-xs mt-1">{errors.eventId}</p>}
        </div>

        {/* Sertifika Türü */}
        <div>
          <label className="block text-sm mb-1">Sertifika Türü <span className="text-red-500">*</span></label>
          <select
            value={form.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full bg-black border border-gray-700 px-4 py-2 rounded-md"
          >
            {certificateTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sertifika Başlığı */}
        <div>
          <label className="block text-sm mb-1">Sertifika Başlığı <span className="text-red-500">*</span></label>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Örn: React Konferansı 2025 Katılım Sertifikası"
              className={`flex-1 bg-black border px-4 py-2 rounded-md ${errors.title ? 'border-red-500' : 'border-gray-700'}`}
            />
            <Button
              variant="secondary"
              onClick={autoFillTitle}
              disabled={!form.eventId || !form.type}
              className="px-3 text-xs"
            >
              Otomatik
            </Button>
          </div>
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* Veren Kurum */}
        <div>
          <label className="block text-sm mb-1">Veren Kurum <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={form.issuer}
            onChange={(e) => handleChange('issuer', e.target.value)}
            placeholder="Örn: Tech Academy"
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.issuer ? 'border-red-500' : 'border-gray-700'}`}
          />
          {errors.issuer && <p className="text-red-500 text-xs mt-1">{errors.issuer}</p>}
        </div>

        {/* Açıklama */}
        <div>
          <label className="block text-sm mb-1">Açıklama <span className="text-red-500">*</span></label>
          <textarea
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Bu belge etkinliğe katıldığınızı/tamamladığınızı belgelemektedir."
            rows={3}
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.description ? 'border-red-500' : 'border-gray-700'}`}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>

        {/* Logo */}
        <div>
          <label className="block text-sm mb-1">Logo URL (Opsiyonel)</label>
          <input
            type="url"
            value={form.logo}
            onChange={(e) => handleChange('logo', e.target.value)}
            placeholder="https://example.com/logo.jpg"
            className="w-full bg-black border border-gray-700 px-4 py-2 rounded-md"
          />
          <p className="text-gray-400 text-xs mt-1">Sertifikada görünecek kurum logosu</p>
        </div>

        {/* Önizleme */}
        <div className="bg-black border border-gray-700 p-4 rounded-lg">
          <h4 className="text-sm font-semibold mb-2">Önizleme</h4>
          <div className="text-xs text-gray-300 space-y-1">
            <p><strong>Etkinlik:</strong> {getSelectedEventName() || 'Henüz seçilmedi'}</p>
            <p><strong>Tür:</strong> {certificateTypes.find(t => t.value === form.type)?.label}</p>
            <p><strong>Başlık:</strong> {form.title || 'Henüz girilmedi'}</p>
            <p><strong>Veren:</strong> {form.issuer || 'Henüz girilmedi'}</p>
            <p><strong>Açıklama:</strong> {form.description || 'Henüz girilmedi'}</p>
            {form.logo && <p><strong>Logo:</strong> ✓ Mevcut</p>}
          </div>
        </div>

        {/* Butonlar */}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>Vazgeç</Button>
          <Button variant="primary" onClick={handleSubmit}>
            {initialData?.id ? 'Güncelle' : 'Oluştur'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CreateCertificateModal;
  