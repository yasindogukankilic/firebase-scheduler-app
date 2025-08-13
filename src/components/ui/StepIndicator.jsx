// StepIndicator.jsx
import React, { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import { Save, Link } from 'lucide-react';

const StepIndicator = ({ steps, currentStep, onStepClick, onSaveAll, userData, loading }) => {
  const [hoveredStep, setHoveredStep] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleGoogleConnect = async () => {
    if (!userData?.uid) {
      console.warn('❌ Kullanıcı kimliği bulunamadı');
      return;
    }

    const provider = new GoogleAuthProvider();
    provider.addScope('https://www.googleapis.com/auth/calendar');
    provider.addScope('https://www.googleapis.com/auth/calendar.events');
    provider.setCustomParameters({ prompt: 'consent', access_type: 'offline' });

    try {
      const result = await signInWithPopup(auth, provider);
      const googleUser = result.user;
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const accessToken = credential?.accessToken;

      if (!accessToken) {
        alert('❌ Google erişim izni alınamadı.');
        return;
      }

      const userRef = doc(db, 'users', userData.uid);
      await updateDoc(userRef, {
        googleEmail: googleUser.email,
        googleUid: googleUser.uid,
        googleLinked: true,
        googlePhoto: googleUser.photoURL,
        accessToken: accessToken,
        linkedAt: new Date().toISOString()
      });

      alert('✅ Google hesabı başarıyla bağlandı.');
      window.location.reload();
    } catch (error) {
      console.error('❌ Google bağlanamadı:', error.message);
      alert('❌ Google bağlantısı başarısız.');
    }
  };

  const handleGoogleDisconnect = async () => {
    if (!userData?.uid) return;

    const userRef = doc(db, 'users', userData.uid);
    try {
      await updateDoc(userRef, {
        googleLinked: false,
        accessToken: '',
        googleEmail: '',
        googleUid: '',
        googlePhoto: '',
        linkedAt: '',
      });

      alert('🔌 Google bağlantısı kesildi.');
      window.location.reload();
    } catch (err) {
      console.error('❌ Bağlantı kesilemedi:', err.message);
      alert('❌ Bağlantı kesilirken hata oluştu.');
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    await onSaveAll();
    setSaving(false);
  };

  return (
    <div className="flex items-center justify-between h-16">
      {/* Step Navigation */}
      <div className="flex items-center gap-8">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = currentStep === stepNumber;
          const isCompleted = currentStep > stepNumber;
          const isHovered = hoveredStep === stepNumber;

          return (
            <div
              key={index}
              onClick={() => onStepClick(stepNumber)}
              onMouseEnter={() => setHoveredStep(stepNumber)}
              onMouseLeave={() => setHoveredStep(null)}
              className="relative flex items-center cursor-pointer group"
            >
              {/* Step Label */}
              <span
                className={`font-medium text-sm transition-all duration-300 ease-out ${
                  isActive
                    ? 'text-[#133E87] font-semibold'
                    : isCompleted
                    ? 'text-[#608BC1]'
                    : 'text-[#608BC1]'
                } ${isHovered ? 'text-[#133E87] transform scale-105' : ''}`}
              >
                {step.name}
              </span>

              {/* Active Step Underline */}
              {isActive && (
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#133E87] to-[#608BC1]" />
              )}

              {/* Hover Border Animation */}
              <div
                className={`absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#133E87] to-[#608BC1] transition-all duration-300 ease-out ${
                  isHovered && !isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        {/* Google Integration */}
        {!loading && (
          <div className="flex items-center gap-2">
            {userData?.googleLinked ? (
              <button
                onClick={handleGoogleDisconnect}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 border-2 border-red-200 text-red-700 rounded-xl hover:bg-red-100 hover:border-red-300 transition-all duration-300 group"
                title="Google Bağlantısını Kes"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium">Bağlı</span>
              </button>
            ) : (
              <button
                onClick={handleGoogleConnect}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 group"
                title="Google Hesabını Bağla"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium">Google'a Bağla</span>
              </button>
            )}
          </div>
        )}

        {/* Global Save Button */}
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] hover:scale-105 transition-all duration-300 ease-out shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="font-medium">
            {saving ? 'Kaydediliyor...' : 'Tüm Değişiklikleri Kaydet'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default StepIndicator;