// utils/revenueDataUtils.js
export const getFilteredRevenueData = (events, filter) => {
  const data = events.map((event) => ({
    name: event.title || 'Etkinlik',
    gelir: event.revenue || 0,
    startDate: event.raw?.startDate,
  }));

  switch (filter) {
    case 'month':
      return data.slice(0, 5);
    case 'year':
      return data;
    default:
      return data;
  }
};
