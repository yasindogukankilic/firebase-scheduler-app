import axios from 'axios';
export async function createGoogleMeetEvent(accessToken, formState) {
  const startDate = new Date(formState.startDate);
  const endDate = new Date(formState.endDate);

  const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      summary: formState.eventName || 'Etkinlik',
      description: formState.description || '',
      start: {
        dateTime: startDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'Europe/Istanbul'
      },
      conferenceData: {
        createRequest: {
          requestId: Math.random().toString(36).substring(2, 15),
          conferenceSolutionKey: {
            type: 'hangoutsMeet'
          }
        }
      }
    })
  });

  if (!response.ok) {
    const errData = await response.json();
    throw new Error(errData.error?.message || 'Etkinlik oluşturulamadı');
  }

  return await response.json();
}
/* ─── Belirli takvim özetine göre ID döndür (varsa) ─── */
export async function findCalendarIdBySummary(accessToken, summary) {
  const res = await axios.get(
    'https://www.googleapis.com/calendar/v3/users/me/calendarList',
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const found = res.data.items.find((c) => c.summary === summary);
  return found ? found.id : null;
}

/* ─── Haftalık etkinlikleri al (takvim adı verilebilir) ─── */
export async function getEventsFromGoogleCalendar({
  accessToken,
  timeMin,
  timeMax,
  calendarSummary = 'Randevu Takvimi',   // varsayılan özel takvim
}) {
  // İstenen özet yoksa 'primary' kullan
  const calendarId =
    (await findCalendarIdBySummary(accessToken, calendarSummary)) || 'primary';

  try {
    const { data } = await axios.get(
      `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        params: {
          timeMin: timeMin.toISOString(),
          timeMax: timeMax.toISOString(),
          singleEvents: true,
          orderBy: 'startTime',
        },
      }
    );

    return data.items.map((ev) => ({
      id: ev.id,
      title: ev.summary || 'Başlıksız',
      location: ev.location || '',
      raw: {
        startDate: ev.start?.dateTime || ev.start?.date,
        endDate:   ev.end?.dateTime   || ev.end?.date,
      },
      status: 'Aktif',
      ticketsSold: 0,
      totalTickets: 0,
    }));
  } catch (err) {
    console.error('Google etkinlikleri alınamadı:', err.response?.data || err.message);
    return [];
  }
}