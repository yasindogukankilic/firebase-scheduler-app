// OrganizerProfileEdit.jsx
import React, { useState, useRef } from 'react';
import { useOrganization } from '../contexts/OrganizationContext';

import ProfileInfoForm from '../components/OrganizerProfile/ProfileInfoForm';
import BusinessInfoForm from '../components/OrganizerProfile/BusinessInfoForm';
import NotificationsForm from '../components/OrganizerProfile/NotificationsForm';
import OnlineStoreForm from '../components/OrganizerProfile/OnlineStoreForm';
import BranchManagement from '../components/OrganizerProfile/BranchManagement';

import StepIndicator from '../components/ui/StepIndicator';
import StepWrapper from '../components/ui/StepWrapper';

function OrganizerProfileEdit() {
  const [currentStep, setCurrentStep] = useState(1);
  const { userData, loading } = useOrganization();

  // Her form için ref'ler
  const profileFormRef = useRef(null);
  const businessFormRef = useRef(null);
  const notificationsFormRef = useRef(null);
  const onlineStoreFormRef = useRef(null);

  const steps = [
    { name: 'Profil Bilgileri' },
    { name: 'İşletme Bilgileri' },
    { name: 'Bilgilendirmeler' },
    { name: 'Online Mağaza' },
    { name: 'Şube Ayarları' }
  ];

  const handleStepClick = (step) => setCurrentStep(step);

  // Global kaydet fonksiyonu
  const handleSaveAll = async () => {
    try {
      // Tüm form'ların save fonksiyonlarını çağır
      if (profileFormRef.current) await profileFormRef.current();
      if (businessFormRef.current) await businessFormRef.current();
      if (notificationsFormRef.current) await notificationsFormRef.current();
      if (onlineStoreFormRef.current) await onlineStoreFormRef.current();
      
      alert('✅ Tüm değişiklikler başarıyla kaydedildi!');
    } catch (error) {
      console.error('❌ Kaydetme hatası:', error);
      alert('❌ Kaydetme sırasında bir hata oluştu.');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <ProfileInfoForm onSaveRef={profileFormRef} />;
      case 2:
        return <BusinessInfoForm onSaveRef={businessFormRef} />;
      case 3:
        return <NotificationsForm onSaveRef={notificationsFormRef} />;
      case 4:
        return <OnlineStoreForm onSaveRef={onlineStoreFormRef} />;
      case 5:
        return <BranchManagement />;
      default:
        return <ProfileInfoForm onSaveRef={profileFormRef} />;
    }
  };

  return (
    <>
      {/* Step Indicator - Breadcrumb'ın hemen altında */}
      <div className="bg-[#F3F3E0] px-5 md:px-8 -mt-1">
        <StepIndicator
          steps={steps}
          currentStep={currentStep}
          onStepClick={handleStepClick}
          onSaveAll={handleSaveAll}
          userData={userData}
          loading={loading}
        />
      </div>

      {/* Ana İçerik */}
      <div className="flex-1 bg-[#F3F3E0] text-[#133E87] font-['Poppins'] p-5 md:p-8">
        <StepWrapper>{renderStepContent()}</StepWrapper>
      </div>
    </>
  );
}

export default OrganizerProfileEdit;