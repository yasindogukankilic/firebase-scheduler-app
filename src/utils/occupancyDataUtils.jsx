export const getFilteredOccupancyData = (events, filter) => {
  const data = events.map(event => {
    const sold = event.ticketsSold || 0;
    const total = event.totalTickets || 0;
    const doluluk = total > 0 ? Math.round((sold / total) * 100) : 0;

    return {
      name: event.title || 'Etkinlik',
      doluluk,
      startDate: event.raw?.startDate,
    };
  });

  switch (filter) {
    case 'month':
      return data.slice(0, 3); // örnek: tarih filtrelemesi eklenebilir
    case 'year':
      return data;
    default:
      return data;
  }
};
