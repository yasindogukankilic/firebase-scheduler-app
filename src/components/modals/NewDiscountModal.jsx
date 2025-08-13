import { useEffect, useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { db } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { useOrganization } from '../../contexts/OrganizationContext';

const NewDiscountModal = ({ onClose, onSubmit }) => {
  const { organizationId } = useOrganization();

  const [form, setForm] = useState({
    eventId: '',
    code: '',
    discountRate: '',
    validUntil: '',
    usageLimit: '',
  });

  const [events, setEvents] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchEvents = async () => {
      if (!organizationId) return;
      try {
        const snapshot = await getDocs(collection(db, `organizations/${organizationId}/events`));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          name: doc.data().name || 'Adsız Etkinlik',
        }));
        setEvents(data);
      } catch (err) {
        console.error('Etkinlikler alınamadı:', err);
      }
    };
    fetchEvents();
  }, [organizationId]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.eventId) newErrors.eventId = 'Etkinlik seçimi gereklidir';
    if (!form.code.trim()) newErrors.code = 'İndirim kodu gereklidir';
    else if (form.code.length < 3) newErrors.code = 'En az 3 karakter olmalı';
    if (!form.discountRate) newErrors.discountRate = 'İndirim oranı gerekli';
    else if (form.discountRate < 1 || form.discountRate > 100) newErrors.discountRate = '1-100 arasında olmalı';
    if (!form.validUntil) newErrors.validUntil = 'Geçerlilik tarihi gerekli';
    else if (new Date(form.validUntil) <= new Date()) newErrors.validUntil = 'Tarih gelecekte olmalı';
    if (!form.usageLimit) newErrors.usageLimit = 'Kullanım limiti gerekli';
    else if (form.usageLimit < 1) newErrors.usageLimit = 'En az 1 olmalı';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const validUntilISO = new Date(form.validUntil + 'T23:59:59').toISOString();

    const newDiscount = {
      id: Date.now(),
      eventId: form.eventId,
      code: form.code.trim().toUpperCase(),
      discountRate: parseInt(form.discountRate),
      validUntil: validUntilISO,
      usageLimit: parseInt(form.usageLimit),
      usedCount: 0,
      status: 'active',
    };

    onSubmit(newDiscount);
    onClose();
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <Modal title="Yeni İndirim Kodu" onClose={onClose}>
      <div className="space-y-3 text-white">
        <div>
          <label className="block text-sm mb-1">
            Etkinlik <span className="text-red-500">*</span>
          </label>
          <select
            value={form.eventId}
            onChange={(e) => handleChange('eventId', e.target.value)}
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.eventId ? 'border-red-500' : 'border-gray-700'}`}
          >
            <option value="">Etkinlik seçiniz...</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name} ({event.id})
              </option>
            ))}
          </select>
          {errors.eventId && <p className="text-red-500 text-xs mt-1">{errors.eventId}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">İndirim Kodu <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={form.code}
            onChange={(e) => handleChange('code', e.target.value.toUpperCase())}
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.code ? 'border-red-500' : 'border-gray-700'}`}
            placeholder="Örn: YAZ2025"
          />
          {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">İndirim Oranı (%) <span className="text-red-500">*</span></label>
            <input
              type="number"
              value={form.discountRate}
              onChange={(e) => handleChange('discountRate', e.target.value)}
              min={1}
              max={100}
              className={`w-full bg-black border px-4 py-2 rounded-md ${errors.discountRate ? 'border-red-500' : 'border-gray-700'}`}
            />
            {errors.discountRate && <p className="text-red-500 text-xs mt-1">{errors.discountRate}</p>}
          </div>

          <div>
            <label className="block text-sm mb-1">Kullanım Limiti <span className="text-red-500">*</span></label>
            <input
              type="number"
              value={form.usageLimit}
              onChange={(e) => handleChange('usageLimit', e.target.value)}
              min={1}
              className={`w-full bg-black border px-4 py-2 rounded-md ${errors.usageLimit ? 'border-red-500' : 'border-gray-700'}`}
            />
            {errors.usageLimit && <p className="text-red-500 text-xs mt-1">{errors.usageLimit}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Geçerlilik Tarihi <span className="text-red-500">*</span></label>
          <input
            type="date"
            value={form.validUntil}
            onChange={(e) => handleChange('validUntil', e.target.value)}
            min={getTomorrowDate()}
            className={`w-full bg-black border px-4 py-2 rounded-md ${errors.validUntil ? 'border-red-500' : 'border-gray-700'}`}
          />
          {errors.validUntil && <p className="text-red-500 text-xs mt-1">{errors.validUntil}</p>}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>Vazgeç</Button>
          <Button variant="primary" onClick={handleSubmit}>Kaydet</Button>
        </div>
      </div>
    </Modal>
  );
};

export default NewDiscountModal;
