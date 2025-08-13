// BranchForm.jsx
import { useState } from 'react';
import Button from '../ui/Button';
import InputGroup from '../ui/Profile/InputGroup';
import StepIndicator from '../ui/StepIndicator';
import StepWrapper from '../ui/StepWrapper';

import BranchArtistsModal from './BranchArtistsModal';
import BranchLocationModal from './BranchLocationModal';

const BranchForm = ({ branch, onSave, onCancel }) => {
  const [step, setStep] = useState(1);

  const [data, setData] = useState({
    id: branch?.id || null,
    name: branch?.name || '',
    phone: branch?.phone || '',
    address: branch?.address || '',
    location: branch?.location || null, // {lat,lng}
    artistCount: branch?.artistCount || 0
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const steps = [
    { name: 'Temel Bilgiler' },
    { name: 'Eğitmenler' },
    { name: 'Konum' }
  ];

  /* ---------------- Field change & validation ------------------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!data.name.trim()) e.name = 'Şube ismi gereklidir';
      if (!data.phone.trim()) e.phone = 'Telefon gereklidir';
      else if (!/^[0-9\s()+-]+$/.test(data.phone))
        e.phone = 'Geçerli telefon giriniz';
    }
    if (step === 3 && !data.address.trim()) e.address = 'Adres gereklidir';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---------------- Location seçimi ----------------------------------- */
  const handleLocationSelect = (loc) => {
    setData((p) => ({
      ...p,
      address: loc.address,
      location: { lat: loc.lat, lng: loc.lng }
    }));
  };

  /* ---------------- Kaydet -------------------------------------------- */
  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    await onSave(data);
    setSaving(false);
  };

  /* ---------------- UI ------------------------------------------------ */
  return (
    <div className="space-y-8">
      <StepIndicator 
        steps={steps} 
        currentStep={step} 
        onStepClick={setStep} 
      />

      {step === 1 && (
        <StepWrapper>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <InputGroup
                  name="name"
                  label="Şube İsmi"
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Şube ismi giriniz"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>
              <div>
                <InputGroup
                  name="phone"
                  label="Telefon"
                  value={data.phone}
                  onChange={handleChange}
                  placeholder="0212 345 67 89"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>
          </div>
        </StepWrapper>
      )}

      {step === 2 && (
        <StepWrapper>
          <BranchArtistsModal branchId={data.id} onClose={() => {}} />
        </StepWrapper>
      )}

      {step === 3 && (
        <StepWrapper>
          <BranchLocationModal
            current={
              data.location
                ? { ...data.location, address: data.address }
                : undefined
            }
            onSelect={handleLocationSelect}
          />
        </StepWrapper>
      )}

      <div className="flex justify-between pt-6 border-t border-[#608BC1]/20">
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onCancel}>
            İptal
          </Button>
        </div>
        
        <div className="flex gap-3">
          {step > 1 && (
            <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
              Geri
            </Button>
          )}
          {step < 3 ? (
            <Button variant="primary" onClick={() => validate() && setStep((s) => s + 1)}>
              İleri
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? 'Kaydediliyor…' : 'Kaydet'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BranchForm;