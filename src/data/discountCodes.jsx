// data/discountCodes.js

// Önce etkinlik verilerini tanımlayalım
export const events = [
  { id: "EVENT001", name: "React Konferansı 2025" },
  { id: "EVENT002", name: "JavaScript Workshop" },
  { id: "EVENT003", name: "Frontend Bootcamp" },
  { id: "EVENT004", name: "Vue.js Eğitimi" },
  { id: "EVENT005", name: "Node.js Masterclass" },
  { id: "EVENT006", name: "Web Development Summit" },
  { id: "EVENT007", name: "UI/UX Design Workshop" },
  { id: "EVENT008", name: "DevOps Fundamentals" },
  { id: "EVENT009", name: "Python Programlama" },
  { id: "EVENT010", name: "Mobile App Development" },
  { id: "EVENT011", name: "Data Science Bootcamp" },
  { id: "EVENT012", name: "Cyber Security Workshop" },
  { id: "EVENT013", name: "AI & Machine Learning" },
  { id: "EVENT014", name: "Cloud Computing Essentials" },
  { id: "EVENT015", name: "Blockchain Technology" },
  { id: "EVENT016", name: "Digital Marketing Seminar" },
  { id: "EVENT017", name: "E-commerce Strategies" },
  { id: "EVENT018", name: "Product Management" },
  { id: "EVENT019", name: "Agile & Scrum Training" },
  { id: "EVENT020", name: "Leadership Development" }
];

export const discountCodes = [
  {
    id: 1,
    eventId: "EVENT001",
    code: "WELCOME20",
    discountRate: 20,
    validUntil: "2025-12-31T23:59:59.000Z",
    usageLimit: 100,
    usedCount: 45,
    status: "active",
  },
  {
    id: 2,
    eventId: "EVENT002",
    code: "SUMMER15",
    discountRate: 15,
    validUntil: "2025-08-31T23:59:59.000Z",
    usageLimit: 200,
    usedCount: 180,
    status: "active",
  },
  {
    id: 3,
    eventId: "EVENT003",
    code: "STUDENT50",
    discountRate: 50,
    validUntil: "2025-09-15T23:59:59.000Z",
    usageLimit: 50,
    usedCount: 35,
    status: "active",
  },
  {
    id: 4,
    eventId: "EVENT004",
    code: "EARLY10",
    discountRate: 10,
    validUntil: "2025-06-30T23:59:59.000Z",
    usageLimit: 500,
    usedCount: 250,
    status: "active",
  },
  {
    id: 5,
    eventId: "EVENT005",
    code: "FLASH25",
    discountRate: 25,
    validUntil: "2025-05-30T23:59:59.000Z",
    usageLimit: 25,
    usedCount: 25,
    status: "inactive",
  },
  {
    id: 6,
    eventId: "EVENT006",
    code: "VIP30",
    discountRate: 30,
    validUntil: "2025-11-30T23:59:59.000Z",
    usageLimit: 75,
    usedCount: 12,
    status: "active",
  },
  {
    id: 7,
    eventId: "EVENT007",
    code: "FAMILY40",
    discountRate: 40,
    validUntil: "2025-07-15T23:59:59.000Z",
    usageLimit: 30,
    usedCount: 8,
    status: "active",
  },
  {
    id: 8,
    eventId: "EVENT008",
    code: "EXPIRED5",
    discountRate: 5,
    validUntil: "2025-05-20T23:59:59.000Z",
    usageLimit: 1000,
    usedCount: 400,
    status: "inactive",
  },
  {
    id: 9,
    eventId: "EVENT009",
    code: "WEEKEND35",
    discountRate: 35,
    validUntil: "2025-12-25T23:59:59.000Z",
    usageLimit: 150,
    usedCount: 0,
    status: "active",
  },
  {
    id: 10,
    eventId: "EVENT010",
    code: "NEWUSER60",
    discountRate: 60,
    validUntil: "2025-10-31T23:59:59.000Z",
    usageLimit: 100,
    usedCount: 67,
    status: "active",
  },
  {
    id: 11,
    eventId: "EVENT011",
    code: "HOLIDAY45",
    discountRate: 45,
    validUntil: "2025-12-31T23:59:59.000Z",
    usageLimit: 200,
    usedCount: 150,
    status: "active",
  },
  {
    id: 12,
    eventId: "EVENT012",
    code: "BRONZE15",
    discountRate: 15,
    validUntil: "2025-08-15T23:59:59.000Z",
    usageLimit: 300,
    usedCount: 275,
    status: "active",
  },
  {
    id: 13,
    eventId: "EVENT013",
    code: "SILVER25",
    discountRate: 25,
    validUntil: "2025-09-30T23:59:59.000Z",
    usageLimit: 150,
    usedCount: 89,
    status: "active",
  },
  {
    id: 14,
    eventId: "EVENT014",
    code: "GOLD35",
    discountRate: 35,
    validUntil: "2025-11-15T23:59:59.000Z",
    usageLimit: 100,
    usedCount: 45,
    status: "active",
  },
  {
    id: 15,
    eventId: "EVENT015",
    code: "PLATINIUM50",
    discountRate: 50,
    validUntil: "2025-12-15T23:59:59.000Z",
    usageLimit: 50,
    usedCount: 12,
    status: "active",
  },
  {
    id: 16,
    eventId: "EVENT016",
    code: "BIRTHDAY70",
    discountRate: 70,
    validUntil: "2025-06-15T23:59:59.000Z",
    usageLimit: 20,
    usedCount: 20,
    status: "inactive",
  },
  {
    id: 17,
    eventId: "EVENT017",
    code: "LOYALTY20",
    discountRate: 20,
    validUntil: "2025-12-31T23:59:59.000Z",
    usageLimit: 500,
    usedCount: 234,
    status: "active",
  },
  {
    id: 18,
    eventId: "EVENT018",
    code: "SPRING30",
    discountRate: 30,
    validUntil: "2025-06-21T23:59:59.000Z",
    usageLimit: 80,
    usedCount: 65,
    status: "active",
  },
  {
    id: 19,
    eventId: "EVENT019",
    code: "AUTUMN25",
    discountRate: 25,
    validUntil: "2025-09-22T23:59:59.000Z",
    usageLimit: 120,
    usedCount: 0,
    status: "inactive",
  },
  {
    id: 20,
    eventId: "EVENT020",
    code: "WINTER40",
    discountRate: 40,
    validUntil: "2025-12-21T23:59:59.000Z",
    usageLimit: 60,
    usedCount: 28,
    status: "active",
  }
];

// Yardımcı fonksiyonlar
export const getEventById = (eventId) => {
  return events.find(event => event.id === eventId);
};

export const getEventName = (eventId) => {
  const event = getEventById(eventId);
  return event ? event.name : eventId;
};

export const getActiveDiscounts = () => {
  return discountCodes.filter(discount => 
    discount.status === 'active' && 
    new Date(discount.validUntil) > new Date()
  );
};

export const getExpiredDiscounts = () => {
  return discountCodes.filter(discount => 
    new Date(discount.validUntil) <= new Date()
  );
};

export const getFullyUsedDiscounts = () => {
  return discountCodes.filter(discount => 
    discount.usedCount >= discount.usageLimit
  );
};

export const getDiscountById = (id) => {
  return discountCodes.find(discount => discount.id === id);
};

export const getDiscountByCode = (code) => {
  return discountCodes.find(discount => 
    discount.code.toLowerCase() === code.toLowerCase()
  );
};

export const getDiscountsByEventId = (eventId) => {
  return discountCodes.filter(discount => discount.eventId === eventId);
};

export const generateDiscountLink = (eventId, code) => {
  return `https://etkinlik.com/event/${eventId}?discount=${code}`;
};

// İstatistik fonksiyonları
export const getDiscountStats = () => {
  const total = discountCodes.length;
  const active = getActiveDiscounts().length;
  const expired = getExpiredDiscounts().length;
  const fullyUsed = getFullyUsedDiscounts().length;
  const totalUsage = discountCodes.reduce((sum, discount) => sum + discount.usedCount, 0);
  const totalLimit = discountCodes.reduce((sum, discount) => sum + discount.usageLimit, 0);
  
  return {
    total,
    active,
    expired,
    fullyUsed,
    inactive: discountCodes.filter(d => d.status === 'inactive').length,
    usagePercentage: totalLimit > 0 ? Math.round((totalUsage / totalLimit) * 100) : 0,
    totalUsage,
    totalLimit
  };
};