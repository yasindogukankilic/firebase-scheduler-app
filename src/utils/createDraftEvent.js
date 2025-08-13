import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Yeni bir "taslak" etkinlik oluşturur ve Firestore'a ekler.
 * 
 * @param {string} orgId - Organizasyonun Firestore ID'si
 * @returns {Promise<string>} - Oluşturulan etkinliğin Firestore ID'si
 */
export const createDraftEvent = async (orgId) => {
  try {
    const eventRef = await addDoc(collection(db, `organizations/${orgId}/events`), {
      name: '',
      description: '',
      status: 'taslak', // 🟡 İlk aşamada "taslak" olarak işaretlenir
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),

      // Opsiyonel alanlar - başlangıç boşluğu için
      ticketCategories: [],
      tags: [],
      capacity: 0,
      soldTickets: 0,
      ticketRequired: false,
      reservationRequired: false,
      repeatable: false,

      // Medya alanları
      icon: '',
      coverPhoto: '',
      gallery: [],

      // Zaman bilgileri
      date: null,
      isRepeating: false,
      selectedDays: [],
      selectedTimes: [],
    });

    return eventRef.id;
  } catch (err) {
    console.error('❌ Taslak etkinlik oluşturulamadı:', err);
    throw err;
  }
};
