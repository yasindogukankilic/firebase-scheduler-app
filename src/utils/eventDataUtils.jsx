export const getFilteredEventData = (events, filter) => {
  const data = events.map(event => ({
    name: event.name || event.title || 'Etkinlik',
    katılımcı: Number(event.katılımcı || 0),
  }));

  switch (filter) {
    case 'month':
      return data.slice(0, 5); // ileride gerçek filtre uygulanabilir
    case 'year':
      return data;
    default:
      return data;
  }
};
