import axios from 'axios';

/**
 * Google Calendar API yardımcı fonksiyonları
 * Randevu sistemi için optimize edilmiş
 */

// 🔧 API Base URL
const CALENDAR_API_BASE = 'https://www.googleapis.com/calendar/v3';

// 🎨 Google Calendar renk ID'leri (hizmet renklerimizle eşleştirme için)
const GOOGLE_CALENDAR_COLORS = {
  '#004030': '10', // Koyu Yeşil → Koyu Yeşil
  '#4A9782': '2',  // Deniz Yeşili → Sage
  '#A16D28': '5',  // Altın Sarısı → Sarı
  '#320A6B': '1',  // Mor → Lavanta
  '#3E5F44': '2',  // Orman Yeşili → Sage
  '#640D5F': '4',  // Bordo → Flamingo
  '#0A400C': '10', // Çimen Yeşili → Basil
  '#B12C00': '11', // Kırmızı → Domates
  '#D92C54': '4',  // Pembe → Flamingo
  '#932F67': '3'   // Vişne → Üzüm
};

/**
 * 📅 Belirtilen isimde takvim oluşturur veya mevcut takvimin ID'sini döner
 */
export async function ensureAppointmentCalendar(accessToken, calendarName = 'Randevu Takvimi') {
  try {
    console.log(`🔍 Searching for calendar: "${calendarName}"`);

    // Mevcut takvimleri listele
    const listResponse = await axios.get(`${CALENDAR_API_BASE}/users/me/calendarList`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    // Belirtilen isimde takvim var mı kontrol et
    const existingCalendar = listResponse.data.items.find(
      cal => cal.summary === calendarName
    );

    if (existingCalendar) {
      console.log(`✅ Calendar found: ${calendarName} (ID: ${existingCalendar.id})`);
      return existingCalendar.id;
    }

    // Takvim yoksa yeni oluştur
    console.log(`🆕 Creating new calendar: "${calendarName}"`);
    
    const createResponse = await axios.post(`${CALENDAR_API_BASE}/calendars`, {
      summary: calendarName,
      description: 'Otomatik oluşturulan randevu takvimi',
      timeZone: 'Europe/Istanbul'
    }, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    const newCalendarId = createResponse.data.id;
    console.log(`✅ Calendar created successfully: ${newCalendarId}`);
    
    return newCalendarId;

  } catch (error) {
    console.error('❌ Calendar operation failed:', {
      status: error.response?.status,
      message: error.response?.data?.error?.message || error.message
    });
    
    throw new Error(
      error.response?.status === 401 
        ? 'Google Calendar erişim yetkisi geçersiz'
        : `Takvim işlemi başarısız: ${error.response?.data?.error?.message || error.message}`
    );
  }
}

/**
 * 🗓️ Google Calendar'a yeni randevu etkinliği ekler
 */
export async function createEventOnGoogleCalendar({
  title,
  description = '',
  location = '',
  start,
  end,
  attendeeEmail = '',
  serviceColor = '#4A9782',
  accessToken,
  calendarName = 'Randevu Takvimi'
}) {
  try {
    // Input validation
    if (!accessToken) throw new Error('Access token gerekli');
    if (!title?.trim()) throw new Error('Etkinlik başlığı gerekli');
    if (!start || !end) throw new Error('Başlangıç ve bitiş tarihi gerekli');

    console.log('📅 Creating appointment event:', {
      title,
      location,
      start: start instanceof Date ? start.toISOString() : start,
      end: end instanceof Date ? end.toISOString() : end,
      attendeeEmail,
      serviceColor
    });

    // Takvim ID'sini al veya oluştur
    const calendarId = await ensureAppointmentCalendar(accessToken, calendarName);

    // Tarihleri Date objesine çevir ve validate et
    const startDate = start instanceof Date ? start : new Date(start);
    const endDate = end instanceof Date ? end : new Date(end);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error('Geçersiz tarih formatı');
    }

    if (endDate <= startDate) {
      throw new Error('Bitiş tarihi başlangıç tarihinden sonra olmalı');
    }

    // Google Calendar renk ID'sini belirle
    const colorId = GOOGLE_CALENDAR_COLORS[serviceColor] || '2';

    // Event verilerini hazırla
    const eventData = {
      summary: title,
      description: `${description}\n\n[serviceColor:${serviceColor}]`, // Renk bilgisini description'a gömme
      location: location || undefined,
      start: {
        dateTime: startDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      colorId: colorId,
      status: 'confirmed',
      transparency: 'opaque',
      visibility: 'default',
      attendees: attendeeEmail ? [{
        email: attendeeEmail,
        responseStatus: 'needsAction'
      }] : undefined,
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 1440 }, // 24 saat önce
          { method: 'popup', minutes: 15 }    // 15 dakika önce
        ]
      }
    };

    console.log('📤 Sending event to Google Calendar:', {
      calendarId,
      colorId,
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString()
    });

    // API'ye gönder
    const response = await axios.post(
      `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events`,
      eventData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        params: {
          sendNotifications: true
        }
      }
    );

    const createdEvent = response.data;
    
    console.log('✅ Event created successfully:', {
      eventId: createdEvent.id,
      htmlLink: createdEvent.htmlLink,
      status: createdEvent.status
    });

    return {
      eventId: createdEvent.id,
      htmlLink: createdEvent.htmlLink,
      calendarId: calendarId,
      status: createdEvent.status,
      created: createdEvent.created,
      updated: createdEvent.updated
    };

  } catch (error) {
    console.error('❌ Event creation failed:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      message: error.response?.data?.error?.message || error.message,
      details: error.response?.data?.error?.details
    });

    // Kullanıcı dostu hata mesajları
    if (error.response?.status === 401) {
      throw new Error('Google Calendar yetkilendirmesi geçersiz. Lütfen yeniden giriş yapın.');
    } else if (error.response?.status === 403) {
      throw new Error('Google Calendar erişim izni yok.');
    } else if (error.response?.status === 400) {
      const apiError = error.response?.data?.error?.message;
      throw new Error(`Etkinlik bilgileri geçersiz: ${apiError}`);
    } else if (error.response?.status === 409) {
      throw new Error('Bu zamanda çakışan bir etkinlik mevcut.');
    } else {
      throw new Error(error.message || 'Randevu oluşturulamadı');
    }
  }
}

/**
 * 🗑️ Google Calendar'dan etkinlik siler
 */
export async function deleteEventFromGoogleCalendar({
  eventId,
  accessToken,
  calendarName = 'Randevu Takvimi'
}) {
  try {
    if (!eventId || !accessToken) {
      throw new Error('Event ID ve access token gerekli');
    }

    console.log(`🗑️ Deleting event: ${eventId}`);

    const calendarId = await ensureAppointmentCalendar(accessToken, calendarName);

    await axios.delete(
      `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events/${eventId}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: { sendNotifications: true }
      }
    );

    console.log(`✅ Event deleted successfully: ${eventId}`);
    return true;

  } catch (error) {
    console.error('❌ Event deletion failed:', {
      eventId,
      status: error.response?.status,
      message: error.response?.data?.error?.message || error.message
    });

    // 410 = Already deleted, 404 = Not found - her ikisi de başarılı sayılabilir
    if (error.response?.status === 410 || error.response?.status === 404) {
      console.log('⚠️ Event already deleted or not found');
      return true;
    }

    throw new Error(`Randevu silinemedi: ${error.response?.data?.error?.message || error.message}`);
  }
}

/**
 * ✏️ Google Calendar'da etkinlik günceller
 */
export async function updateEventOnGoogleCalendar({
  eventId,
  title,
  description = '',
  location = '',
  start,
  end,
  attendeeEmail = '',
  serviceColor = '#4A9782',
  accessToken,
  calendarName = 'Randevu Takvimi'
}) {
  try {
    if (!eventId || !accessToken) {
      throw new Error('Event ID ve access token gerekli');
    }

    console.log(`✏️ Updating event: ${eventId}`);

    const calendarId = await ensureAppointmentCalendar(accessToken, calendarName);

    const startDate = start instanceof Date ? start : new Date(start);
    const endDate = end instanceof Date ? end : new Date(end);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error('Geçersiz tarih formatı');
    }

    const colorId = GOOGLE_CALENDAR_COLORS[serviceColor] || '2';

    const eventData = {
      summary: title,
      description: `${description}\n\n[serviceColor:${serviceColor}]`,
      location: location || undefined,
      start: {
        dateTime: startDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      colorId: colorId,
      attendees: attendeeEmail ? [{
        email: attendeeEmail,
        responseStatus: 'needsAction'
      }] : undefined
    };

    const response = await axios.put(
      `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events/${eventId}`,
      eventData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        params: { sendNotifications: true }
      }
    );

    console.log(`✅ Event updated successfully: ${eventId}`);
    return response.data;

  } catch (error) {
    console.error('❌ Event update failed:', {
      eventId,
      status: error.response?.status,
      message: error.response?.data?.error?.message || error.message
    });

    throw new Error(`Randevu güncellenemedi: ${error.response?.data?.error?.message || error.message}`);
  }
}

/**
 * 🔍 Takvim adına göre ID bulur
 */
export async function findCalendarIdBySummary(accessToken, summary) {
  try {
    const response = await axios.get(`${CALENDAR_API_BASE}/users/me/calendarList`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const calendar = response.data.items.find(cal => cal.summary === summary);
    return calendar ? calendar.id : null;

  } catch (error) {
    console.error('❌ Calendar search failed:', error.response?.data || error.message);
    return null;
  }
}

/**
 * 📅 Google Calendar'dan etkinlikleri alır
 */
export async function getEventsFromGoogleCalendar({
  accessToken,
  timeMin,
  timeMax,
  calendarSummary = 'Randevu Takvimi'
}) {
  try {
    if (!accessToken) {
      console.warn('⚠️ Access token not provided');
      return [];
    }

    console.log(`📅 Fetching events from: ${calendarSummary}`, {
      timeMin: timeMin?.toISOString(),
      timeMax: timeMax?.toISOString()
    });

    // Takvim ID'sini bul
    let calendarId = await findCalendarIdBySummary(accessToken, calendarSummary);

    if (!calendarId) {
      console.log(`⚠️ Calendar "${calendarSummary}" not found, using primary`);
      calendarId = 'primary';
    }

    // Query parametreleri
    const params = {
      singleEvents: true,
      orderBy: 'startTime',
      maxResults: 500
    };

    if (timeMin) params.timeMin = timeMin.toISOString();
    if (timeMax) params.timeMax = timeMax.toISOString();

    const response = await axios.get(
      `${CALENDAR_API_BASE}/calendars/${encodeURIComponent(calendarId)}/events`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        params
      }
    );

    const events = response.data.items || [];
    console.log(`✅ Retrieved ${events.length} events from Google Calendar`);

    // Events'i uygun formata çevir
    return events.map(event => {
      const now = new Date();
      const eventStart = new Date(event.start?.dateTime || event.start?.date);
      const eventEnd = new Date(event.end?.dateTime || event.end?.date);

      // Status belirleme
      let status = 'Aktif';
      if (event.status === 'cancelled') {
        status = 'İptal';
      } else if (eventEnd < now) {
        status = 'Tamamlandı';
      }

      // Service color'ı description'dan çıkar
      const serviceColor = extractServiceColorFromDescription(event.description) || '#4A9782';

      return {
        id: event.id,
        title: event.summary || 'Başlıksız Randevu',
        description: cleanDescription(event.description),
        location: event.location || '',
        status,
        serviceColor,
        raw: {
          startDate: event.start?.dateTime || event.start?.date,
          endDate: event.end?.dateTime || event.end?.date
        },
        attendees: event.attendees || [],
        created: event.created,
        updated: event.updated,
        htmlLink: event.htmlLink,
        googleEventId: event.id,
        // Randevu sistemi için varsayılan değerler
        ticketsSold: 0,
        totalTickets: 1
      };
    });

  } catch (error) {
    console.error('❌ Failed to fetch events:', {
      status: error.response?.status,
      message: error.response?.data?.error?.message || error.message,
      calendarSummary
    });

    if (error.response?.status === 401) {
      throw new Error('Google Calendar erişim yetkisi geçersiz');
    }

    return [];
  }
}

/**
 * 📊 Randevu istatistiklerini hesaplar
 */
export async function getAppointmentStats({
  accessToken,
  calendarSummary = 'Randevu Takvimi',
  timeMin,
  timeMax
}) {
  try {
    // Varsayılan: Bu ayın istatistikleri
    const now = new Date();
    const defaultTimeMin = timeMin || new Date(now.getFullYear(), now.getMonth(), 1);
    const defaultTimeMax = timeMax || new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const events = await getEventsFromGoogleCalendar({
      accessToken,
      timeMin: defaultTimeMin,
      timeMax: defaultTimeMax,
      calendarSummary
    });

    // Bu haftanın başlangıcı (Pazartesi)
    const startOfWeek = new Date();
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    // Bugünün başlangıcı ve sonu
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

    const stats = {
      total: events.length,
      active: events.filter(e => e.status === 'Aktif').length,
      completed: events.filter(e => e.status === 'Tamamlandı').length,
      cancelled: events.filter(e => e.status === 'İptal').length,
      thisWeek: events.filter(e => {
        const eventDate = new Date(e.raw.startDate);
        return eventDate >= startOfWeek && eventDate <= endOfWeek;
      }).length,
      today: events.filter(e => {
        const eventDate = new Date(e.raw.startDate);
        return eventDate >= startOfToday && eventDate <= endOfToday;
      }).length,
      upcomingToday: events.filter(e => {
        const eventDate = new Date(e.raw.startDate);
        return eventDate >= now && eventDate <= endOfToday && e.status === 'Aktif';
      }).length
    };

    console.log('📊 Appointment statistics calculated:', stats);
    return stats;

  } catch (error) {
    console.error('❌ Stats calculation failed:', error.message);
    return {
      total: 0,
      active: 0,
      completed: 0,
      cancelled: 0,
      thisWeek: 0,
      today: 0,
      upcomingToday: 0
    };
  }
}

/**
 * 🎨 Event description'dan service color çıkarır
 */
function extractServiceColorFromDescription(description) {
  if (!description) return null;
  
  const colorMatch = description.replace(/<[^>]+>/g,'').match(/\[serviceColor:(#[0-9A-Fa-f]{6})\]/);
  return colorMatch ? colorMatch[1] : null;
}

/**
 * 🧹 Description'dan service color tag'ini temizler
 */
function cleanDescription(description) {
  if (!description) return '';
  
  return description.replace(/\[serviceColor:#[0-9A-Fa-f]{6}\]\s*/g, '').trim();
}

// Default export - tüm fonksiyonları içeren obje
export default {
  ensureAppointmentCalendar,
  createEventOnGoogleCalendar,
  deleteEventFromGoogleCalendar,
  updateEventOnGoogleCalendar,
  findCalendarIdBySummary,
  getEventsFromGoogleCalendar,
  getAppointmentStats
};