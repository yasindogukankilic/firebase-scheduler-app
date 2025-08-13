import { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

import { PageLayout, ContentSection } from '../ui/Profile/PageLayout';
import EventBasicInfo from './EventBasicInfo';
import EventDateTime from './EventDateTime';
import { useEventForm } from '../../hooks/useEventForm';

import { useOrganization } from '../../contexts/OrganizationContext';
import { createGoogleMeetEvent } from '../../utils/googleCalendar';

export default function EventDetailsForm({
  organizationId,
  eventId,
  formData = {},
  updateFormData,
}) {
  const { userData } = useOrganization();
  console.log('🪪 userData.accessToken:', userData?.accessToken);

  const {
    formState,
    updateFormData: internalUpdate,
    formErrors,
    validateForm,
  } = useEventForm(formData);

  const [touched, setTouched] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const parseDate = (value) => {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d) ? null : d.toISOString();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setTouched(true);

    if (!validateForm()) return;

    console.log('✅ formState kaydetmeden önce:', formState);

    // 1️⃣ Temel payload hazırlanıyor
    const payload = {
      name: formState.eventName || '',
      eventName: formState.eventName,
      description: formState.description || '',
      category: formState.category || '',
      location: formState.location || '',
      buttonType: formState.buttonType || 'ticket',
      ticketRequired: formState.ticketRequired,
      reservationRequired: formState.reservationRequired,
      type: formState.type || 'Ücretsiz',
      tags: formState.tags || [],
      startDate: parseDate(formState.startDate),
      endDate: parseDate(formState.endDate),
      updatedAt: new Date().toISOString(),
    };

    console.log('📝 İlk payload:', payload);

    // 2️⃣ Eğer etkinlik online ise ve kullanıcı Google erişimi verdiyse
    const isOnline =
      formState.type === 'Online' &&
      userData?.accessToken &&
      formState.startDate &&
      formState.endDate;

    if (isOnline) {
      try {
        console.log('📡 Google Meet oluşturuluyor...');
        const meetEvent = await createGoogleMeetEvent(userData.accessToken, formState);

        if (meetEvent?.hangoutLink) {
          payload.meetingLink = meetEvent.hangoutLink;
          payload.calendarEventId = meetEvent.id;
          payload.calendarSummary = meetEvent.summary;

          console.log('✅ Google Meet başarıyla oluşturuldu:', {
            meetingLink: meetEvent.hangoutLink,
            calendarEventId: meetEvent.id,
            calendarSummary: meetEvent.summary,
          });
        } else {
          console.warn('⚠️ Meet bilgisi alınamadı');
        }
      } catch (err) {
        console.error('❌ Google Meet oluşturulamadı:', err.message);
        setSaveMessage('❌ Meet bağlantısı oluşturulamadı');
      }
    } else {
      console.log('ℹ️ Etkinlik online değil veya Google erişimi yok, Meet atlanıyor.');
    }

    // 3️⃣ Firestore’a kaydet
    try {
      await setDoc(
        doc(db, `organizations/${organizationId}/events/${eventId}`),
        payload,
        { merge: true }
      );
      console.log('📦 Firestore güncellendi:', payload);

      updateFormData(payload);
      setSaveMessage('✔ Veriler başarıyla kaydedildi');
    } catch (err) {
      console.error('❌ Firestore güncellenemedi:', err);
      setSaveMessage('❌ Kaydetme sırasında hata oluştu');
    } finally {
      setTimeout(() => setSaveMessage(''), 3500);
    }
  };

  return (
    <PageLayout title="Etkinlik Detayları" description="Temel bilgiler ve takvim ayarları">
      <form onSubmit={handleSave} className="space-y-6 md:space-y-8">
        <ContentSection>
          <EventBasicInfo formData={formState} updateFormData={internalUpdate} />
        </ContentSection>
        <ContentSection>
          <EventDateTime formData={formState} updateFormData={internalUpdate} />
        </ContentSection>

        {touched && Object.keys(formErrors).length > 0 && (
          <ContentSection className="border-red-600 bg-red-600/10">
            <h3 className="text-red-600 font-medium mb-2">Lütfen formdaki hataları düzeltin:</h3>
            <ul className="list-disc list-inside text-red-100 space-y-0.5">
              {Object.values(formErrors).map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </ContentSection>
        )}

        {saveMessage && (
          <p className="text-sm font-medium text-green-400">{saveMessage}</p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-8 rounded-lg transition-colors"
          >
            Kaydet
          </button>
        </div>
      </form>
    </PageLayout>
  );
}
