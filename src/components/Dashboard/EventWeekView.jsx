import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Eye, Ticket, Edit, Trash2, ChevronLeft, ChevronRight, 
  Filter, CalendarDays, Plus, Calendar, List, Clock, MapPin, User
} from 'lucide-react';

/* Kaydırma çubuğunu gizle */
const hideScroll = `
  .scrollbar-hide{ -ms-overflow-style:none; scrollbar-width:none;}
  .scrollbar-hide::-webkit-scrollbar{ display:none;}
`;

/* ————————————————————————— */
const EventWeekView = ({
  events = [],
  currentDate,          // Opsiyonel dış tarih
  setCurrentDate,       // Opsiyonel dış setter
  onFilter,
  onView, onEdit, onDelete, onTickets,
  onNewAppointment,     // Yeni prop
}) => {
  /* İç tarih yedeği → props gelmezse kendi state'ini kullanır */
  const [innerDate, setInnerDate]     = useState(new Date());
  const date      = currentDate     ?? innerDate;
  const setDateFn = setCurrentDate ?? setInnerDate;

  /* Görünüm modu state'i */
  const [viewMode, setViewMode] = useState('week'); // 'week', 'day', 'list'
  const [selectedDay, setSelectedDay] = useState(new Date());

  /* Arama & filtre state'leri */
  const [flt, setFlt]  = useState('all');

  const scrollRef      = useRef(null);

  /* Hafta ileri / geri */
  const navWeek = (dir) => {
    const d = new Date(date);
    d.setDate(d.getDate() + dir * 7);
    setDateFn(d);
  };

  /* Gün ileri / geri */
  const navDay = (dir) => {
    const d = new Date(selectedDay);
    d.setDate(d.getDate() + dir);
    setSelectedDay(d);
  };

  /* Haftanın günleri (Pazartesi–Pazar) */
  const days = useMemo(() => {
    const s = new Date(date);
    const dow = s.getDay();            // 0 (Paz) – 6
    s.setDate(s.getDate() - (dow === 0 ? 6 : dow - 1));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(s); d.setDate(s.getDate() + i); return d;
    });
  }, [date]);

  /* Saat slotları */
  const hours = useMemo(() => Array.from({ length: 24 }, (_, h) => h), []);

  /* 08.00'e kaydır */
  useEffect(() => { 
    if (scrollRef.current && (viewMode === 'week' || viewMode === 'day')) {
      scrollRef.current.scrollTop = 8 * 60;
    }
  }, [date, viewMode, selectedDay]);

  /* Filtrelenmiş etkinlikleri al */
  const filteredEvents = useMemo(() => {
    console.log('🔄 Filtering events:', {
      totalEvents: events.length,
      sampleEvent: events[0] ? {
        id: events[0].id,
        title: events[0].title,
        serviceColor: events[0].serviceColor,
        rawEvent: events[0]
      } : null,
      filter: flt
    });

    return events.filter((ev) => {
      const okFlt =
        flt === 'all' ||
        (flt === 'active'    && ev.status === 'Aktif') ||
        (flt === 'completed' && ev.status === 'Tamamlandı');
      return okFlt;
    });
  }, [events, flt]);

  /* Slot'a düşen etkinlikleri bul */
  const slotEvents = (day, h) =>
    filteredEvents.filter((ev) => {
      if (!ev.raw?.startDate) return false;
      const s = new Date(ev.raw.startDate);
      const e = ev.raw.endDate ? new Date(ev.raw.endDate) : new Date(s.getTime() + 60 * 60 * 1000);
      const slotS = new Date(day); slotS.setHours(h, 0, 0, 0);
      const slotE = new Date(slotS); slotE.setHours(h + 1);
      return s < slotE && e > slotS;
    });

  /* Belirli bir günün etkinliklerini al */
  const getDayEvents = (targetDay) => {
    return filteredEvents.filter((ev) => {
      if (!ev.raw?.startDate) return false;
      const eventDate = new Date(ev.raw.startDate);
      return eventDate.toDateString() === targetDay.toDateString();
    }).sort((a, b) => {
      const aTime = new Date(a.raw.startDate).getTime();
      const bTime = new Date(b.raw.startDate).getTime();
      return aTime - bTime;
    });
  };

  /* Liste görünümü için tüm etkinlikleri al */
  const getAllEvents = () => {
    return filteredEvents
      .sort((a, b) => {
        const aTime = new Date(a.raw.startDate).getTime();
        const bTime = new Date(b.raw.startDate).getTime();
        return aTime - bTime;
      });
  };

  /* Tarih aralığı başlığı */
  const getHeaderTitle = () => {
    if (viewMode === 'week') {
      const s = days[0], e = days[6];
      return `${s.getDate()} ${s.toLocaleDateString('tr-TR',{month:'short'})} - ${
        e.getDate()} ${e.toLocaleDateString('tr-TR',{month:'short'})} ${e.getFullYear()}`;
    } else if (viewMode === 'day') {
      return selectedDay.toLocaleDateString('tr-TR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } else {
      return 'Tüm Randevular';
    }
  };

  /* ————— JSX ————— */
  return (
    <>
      <style>{hideScroll}</style>

      <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-2xl shadow-lg overflow-hidden">
        {/* Üst bar */}
        <div className="p-6 border-b border-[#608BC1]/20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            {/* Sol */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#608BC1]/10 rounded-xl flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-[#608BC1]" />
              </div>
              <h2 className="text-xl font-semibold text-[#133E87]">
                {viewMode === 'week' && 'Haftalık Görünüm'}
                {viewMode === 'day' && 'Günlük Görünüm'}
                {viewMode === 'list' && 'Liste Görünümü'}
              </h2>

              {/* Navigasyon */}
              <div className="flex items-center gap-2">
                {viewMode === 'week' && (
                  <>
                    <button 
                      onClick={() => navWeek(-1)} 
                      className="p-2 text-[#608BC1] hover:bg-[#608BC1]/10 hover:text-[#133E87] rounded-xl transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-medium text-[#133E87] min-w-[240px] text-center px-4 py-2 bg-[#608BC1]/5 rounded-xl">
                      {getHeaderTitle()}
                    </span>
                    <button 
                      onClick={() => navWeek(1)} 
                      className="p-2 text-[#608BC1] hover:bg-[#608BC1]/10 hover:text-[#133E87] rounded-xl transition-all duration-300"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {viewMode === 'day' && (
                  <>
                    <button 
                      onClick={() => navDay(-1)} 
                      className="p-2 text-[#608BC1] hover:bg-[#608BC1]/10 hover:text-[#133E87] rounded-xl transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-medium text-[#133E87] min-w-[280px] text-center px-4 py-2 bg-[#608BC1]/5 rounded-xl">
                      {getHeaderTitle()}
                    </span>
                    <button 
                      onClick={() => navDay(1)} 
                      className="p-2 text-[#608BC1] hover:bg-[#608BC1]/10 hover:text-[#133E87] rounded-xl transition-all duration-300"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {viewMode === 'list' && (
                  <span className="text-lg font-medium text-[#133E87] px-4 py-2 bg-[#608BC1]/5 rounded-xl">
                    {getHeaderTitle()}
                  </span>
                )}
              </div>
            </div>

            {/* Sağ – görünüm seçimi + yeni randevu + filtre */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Görünüm Seçimi */}
              <div className="flex gap-2 p-1 bg-[#608BC1]/10 rounded-xl">
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    viewMode === 'week'
                      ? 'bg-[#133E87] text-white shadow-lg'
                      : 'text-[#608BC1] hover:bg-[#608BC1]/20'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">Hafta</span>
                </button>
                <button
                  onClick={() => {
                    setViewMode('day');
                    setSelectedDay(new Date());
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    viewMode === 'day'
                      ? 'bg-[#133E87] text-white shadow-lg'
                      : 'text-[#608BC1] hover:bg-[#608BC1]/20'
                  }`}
                >
                  <CalendarDays className="w-4 h-4" />
                  <span className="hidden sm:inline">Gün</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    viewMode === 'list'
                      ? 'bg-[#133E87] text-white shadow-lg'
                      : 'text-[#608BC1] hover:bg-[#608BC1]/20'
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span className="hidden sm:inline">Liste</span>
                </button>
              </div>

              {/* Yeni Randevu Butonu */}
              <button
                onClick={onNewAppointment}
                className="px-4 py-3 bg-[#133E87] text-white rounded-xl hover:bg-[#608BC1] hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Yeni</span>
              </button>
              
              {/* Filtre */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-[#608BC1] w-4 h-4" />
                <select
                  className="pl-10 pr-8 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300 appearance-none w-full sm:w-48"
                  value={flt}
                  onChange={(e) => { setFlt(e.target.value); onFilter?.(e.target.value); }}
                >
                  <option value="all">Tüm Randevular</option>
                  <option value="active">Aktif Randevular</option>
                  <option value="completed">Tamamlanan Randevular</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* İçerik Alanı */}
        {viewMode === 'week' && (
          <>
            <DayHeader days={days} />
            <div ref={scrollRef} className="overflow-y-auto scrollbar-hide bg-[#CBDCEB]" style={{ height: 600 }}>
              <div className="relative">
                {hours.map((h) => (
                  <HourRow
                    key={h}
                    hour={h}
                    days={days}
                    eventsFn={(d) => slotEvents(d, h)}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onTickets={onTickets}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {viewMode === 'day' && (
          <>
            <DayViewHeader selectedDay={selectedDay} />
            <div ref={scrollRef} className="overflow-y-auto scrollbar-hide bg-[#CBDCEB]" style={{ height: 600 }}>
              <div className="relative">
                {hours.map((h) => (
                  <DayHourRow
                    key={h}
                    hour={h}
                    day={selectedDay}
                    events={slotEvents(selectedDay, h)}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onTickets={onTickets}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {viewMode === 'list' && (
          <div className="overflow-y-auto scrollbar-hide" style={{ height: 600 }}>
            <ListView
              events={getAllEvents()}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onTickets={onTickets}
            />
          </div>
        )}

        {/* Alt bilgi */}
        <div className="p-3 border-t border-[#608BC1]/20 text-center text-xs text-[#608BC1]">
          {viewMode === 'week' && 'Varsayılan görünüm 08:00-20:00 • Kaydırarak diğer saatleri görebilirsiniz'}
          {viewMode === 'day' && 'Günlük randevu görünümü • Saatlik dilimler halinde'}
          {viewMode === 'list' && `Toplam ${getAllEvents().length} randevu listeleniyor`}
        </div>
      </div>
    </>
  );
};

/* —— Alt parçalar —— */

const DayHeader = ({ days }) => {
  const names = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const shortNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  
  return (
    <div className="flex border-b border-[#608BC1]/20 bg-[#F3F3E0]">
      <div className="w-20 border-r border-[#608BC1]/20 p-3 text-center text-xs text-[#608BC1] font-medium">
        Saat
      </div>
      {days.map((d, i) => {
        const today = d.toDateString() === new Date().toDateString();
        return (
          <div key={i} className="flex-1 border-r border-[#608BC1]/20 p-3 text-center">
            <div className={`text-sm font-medium ${today ? 'text-[#133E87]' : 'text-[#608BC1]'}`}>
              <span className="hidden md:inline">{names[i]}</span>
              <span className="md:hidden">{shortNames[i]}</span>
            </div>
            <div className={`text-lg font-bold mt-1 ${
              today 
                ? 'bg-[#133E87] text-white rounded-full w-8 h-8 mx-auto flex items-center justify-center shadow-lg' 
                : 'text-[#133E87]'
            }`}>
              {d.getDate()}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const DayViewHeader = ({ selectedDay }) => {
  const today = selectedDay.toDateString() === new Date().toDateString();
  
  return (
    <div className="flex border-b border-[#608BC1]/20 bg-[#F3F3E0]">
      <div className="w-20 border-r border-[#608BC1]/20 p-3 text-center text-xs text-[#608BC1] font-medium">
        Saat
      </div>
      <div className="flex-1 p-4 text-center">
        <div className={`text-lg font-semibold ${today ? 'text-[#133E87]' : 'text-[#608BC1]'}`}>
          {selectedDay.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
        {today && (
          <div className="text-sm text-[#133E87]/70 mt-1">Bugün</div>
        )}
      </div>
    </div>
  );
};

const HourRow = ({ hour, days, eventsFn, onView, onEdit, onDelete, onTickets }) => (
  <div className="flex border-b border-[#608BC1]/10 min-h-[60px]">
    {/* Saat etiketi */}
    <div className="w-20 border-r border-[#608BC1]/20 p-2 flex items-start justify-center bg-[#F3F3E0]">
      <span className="text-xs text-[#608BC1] font-medium">
        {hour.toString().padStart(2, '0')}:00
      </span>
    </div>
    {/* Her günün hücresi */}
    {days.map((d, idx) => (
      <div key={idx} className="flex-1 border-r border-[#608BC1]/20 p-1 min-h-[60px] bg-[#CBDCEB]">
        {eventsFn(d).map((ev) => (
          <EventCard
            key={`${ev.id}-${hour}`}
            event={ev}
            viewMode="week"
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onTickets={onTickets}
          />
        ))}
      </div>
    ))}
  </div>
);

const DayHourRow = ({ hour, day, events, onView, onEdit, onDelete, onTickets }) => (
  <div className="flex border-b border-[#608BC1]/10 min-h-[60px]">
    {/* Saat etiketi */}
    <div className="w-20 border-r border-[#608BC1]/20 p-2 flex items-start justify-center bg-[#F3F3E0]">
      <span className="text-xs text-[#608BC1] font-medium">
        {hour.toString().padStart(2, '0')}:00
      </span>
    </div>
    {/* Günün hücresi */}
    <div className="flex-1 p-2 min-h-[60px] bg-[#CBDCEB]">
      {events.map((ev) => (
        <EventCard
          key={`${ev.id}-${hour}`}
          event={ev}
          viewMode="day"
          isExpanded={true}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          onTickets={onTickets}
        />
      ))}
    </div>
  </div>
);

const ListView = ({ events, onView, onEdit, onDelete, onTickets }) => {
  if (events.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center text-[#608BC1]">
          <CalendarDays className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">Randevu bulunamadı</p>
          <p className="text-sm">Filtreleri kontrol edin veya yeni randevu oluşturun</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        {events.map((event) => (
          <ListEventCard
            key={event.id}
            event={event}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onTickets={onTickets}
          />
        ))}
      </div>
    </div>
  );
};

const ListEventCard = ({ event, onView, onEdit, onDelete, onTickets }) => {
  const [hover, setHover] = useState(false);
  
  // Hizmet rengine göre stil belirle
  const serviceColor = event.serviceColor || '#4A9782';

  // Saat formatını düzelt (UTC -> Local)
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'Europe/Istanbul'
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short',
      timeZone: 'Europe/Istanbul'
    });
  };

  // Süre hesapla
  const calculateDuration = () => {
    if (!event.raw?.startDate || !event.raw?.endDate) return '';
    
    const start = new Date(event.raw.startDate);
    const end = new Date(event.raw.endDate);
    const diffMinutes = Math.round((end - start) / (1000 * 60));
    
    if (diffMinutes >= 60) {
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;
      return minutes > 0 ? `${hours}s ${minutes}dk` : `${hours}s`;
    }
    return `${diffMinutes}dk`;
  };

  const timeRange = event.raw?.endDate 
    ? `${formatTime(event.raw.startDate)} - ${formatTime(event.raw.endDate)}`
    : formatTime(event.raw.startDate);

  const duration = calculateDuration();

  return (
    <div
      className="relative rounded-r-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer"
      style={{
        borderLeft: `4px solid ${serviceColor}`,
        backgroundColor: `${serviceColor}20`
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm flex-shrink-0"
              style={{ backgroundColor: serviceColor + ' !important' }}
            ></div>
            <h3 className="font-semibold text-[#133E87] text-lg">{event.title}</h3>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#608BC1]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(event.raw.startDate)}
            </div>
            
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {timeRange}
            </div>

            {duration && (
              <div className="flex items-center gap-1">
                <span className="text-xs">⏱️</span>
                {duration}
              </div>
            )}

            {event.customerName && (
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {event.customerName}
              </div>
            )}
          </div>

          {event.description && (
            <p className="text-[#608BC1] text-sm mt-2 line-clamp-2">
              {event.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 ml-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            event.status === 'Aktif'
              ? 'bg-green-100 text-green-700'
              : event.status === 'Tamamlandı'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-gray-100 text-gray-600'
          }`}>
            {event.status}
          </span>

          {hover && (
            <div className="flex gap-1">
              <IconBtn icon={<Eye className="w-4 h-4" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Görüntüle" onClick={() => onView(event)} />
              <IconBtn icon={<Ticket className="w-4 h-4" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Biletler" onClick={() => onTickets(event)} />
              <IconBtn icon={<Edit className="w-4 h-4" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Düzenle" onClick={() => onEdit(event)} />
              <IconBtn icon={<Trash2 className="w-4 h-4" />} c="text-red-500 hover:text-red-700" tip="Sil" onClick={() => onDelete(event)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EventCard = ({ event, onView, onEdit, onDelete, onTickets, isExpanded = false, viewMode = 'week' }) => {
  const [hover, setHover] = useState(false);
  
  // Hizmet rengine göre stil belirle
  const serviceColor = event.serviceColor || '#4A9782';

  // Saat formatını düzelt (UTC -> Local)
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'Europe/Istanbul'
    });
  };

  // Süre hesapla
  const calculateDuration = () => {
    if (!event.raw?.startDate || !event.raw?.endDate) return '';
    
    const start = new Date(event.raw.startDate);
    const end = new Date(event.raw.endDate);
    const diffMinutes = Math.round((end - start) / (1000 * 60));
    
    if (diffMinutes >= 60) {
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;
      return minutes > 0 ? `${hours}s ${minutes}dk` : `${hours}s`;
    }
    return `${diffMinutes}dk`;
  };

  const timeLabel = event.raw?.endDate
    ? `${formatTime(event.raw.startDate)} - ${formatTime(event.raw.endDate)}`
    : formatTime(event.raw.startDate);

  const duration = calculateDuration();

  return (
    <div
      className="relative group text-xs mb-1"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div 
        className={`p-2 rounded-xl hover:shadow-lg cursor-pointer transition-all duration-300 border-2 hover:border-white/30 ${isExpanded ? 'min-h-[60px]' : 'min-h-[45px]'}`}
        style={{
          backgroundColor: serviceColor + ' !important',
          borderColor: 'transparent !important'
        }}
      >
        {/* Randevu Başlığı */}
        <div 
          className="font-semibold truncate text-sm leading-tight"
          style={{ color: 'white !important', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
          title={event.title}
        >
          {event.title}
        </div>

        {/* Saat Bilgisi */}
        <div 
          className="text-xs mt-1 leading-tight"
          style={{ color: 'rgba(255,255,255,0.9) !important', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
        >
          {timeLabel}
        </div>

        {/* Süre */}
        {duration && (
          <div 
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.8) !important', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
          >
            ⏱️ {duration}
          </div>
        )}

        {/* Gün görünümünde müşteri ismi */}
        {viewMode === 'day' && event.customerName && (
          <div 
            className="text-xs mt-1 truncate"
            style={{ color: 'rgba(255,255,255,0.8) !important', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
            title={event.customerName}
          >
            👤 {event.customerName}
          </div>
        )}
      </div>

      {hover && (
        <div className="absolute top-0 right-0 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl shadow-xl z-20 p-1 flex gap-1">
          <IconBtn icon={<Eye className="w-3 h-3" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Görüntüle" onClick={() => onView(event)} />
          <IconBtn icon={<Ticket className="w-3 h-3" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Biletler" onClick={() => onTickets(event)} />
          <IconBtn icon={<Edit className="w-3 h-3" />} c="text-[#608BC1] hover:text-[#133E87]" tip="Düzenle" onClick={() => onEdit(event)} />
          <IconBtn icon={<Trash2 className="w-3 h-3" />} c="text-red-500 hover:text-red-700" tip="Sil" onClick={() => onDelete(event)} />
        </div>
      )}
    </div>
  );
};

const IconBtn = ({ icon, c, tip, onClick }) => (
  <button 
    className={`p-2 hover:bg-[#608BC1]/10 rounded-lg ${c} transition-all duration-300`} 
    onClick={onClick} 
    title={tip}
  >
    {icon}
  </button>
);

export default EventWeekView;