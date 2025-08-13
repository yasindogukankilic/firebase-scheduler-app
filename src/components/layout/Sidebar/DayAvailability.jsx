import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faCopy, faTimes, faToggleOn, faToggleOff } from '@fortawesome/free-solid-svg-icons';

const DayAvailability = ({ day, label, schedules, onScheduleChange, onCopyToAll }) => {
  const handleAddTimeSlot = () => {
    const newSchedule = [...schedules, { start: '09:00', end: '17:00', enabled: true }];
    onScheduleChange(newSchedule);
  };

  const handleRemoveTimeSlot = (index) => {
    if (schedules.length > 1) {
      const newSchedule = schedules.filter((_, i) => i !== index);
      onScheduleChange(newSchedule);
    }
  };

  const handleTimeChange = (index, field, value) => {
    const newSchedule = schedules.map((schedule, i) => 
      i === index ? { ...schedule, [field]: value } : schedule
    );
    onScheduleChange(newSchedule);
  };

  const handleToggleEnabled = (index) => {
    const newSchedule = schedules.map((schedule, i) => 
      i === index ? { ...schedule, enabled: !schedule.enabled } : schedule
    );
    onScheduleChange(newSchedule);
  };

  const toggleDayAvailability = () => {
    if (schedules.every(s => !s.enabled)) {
      // Eğer tüm slotlar kapalıysa, hepsini aç
      const newSchedule = schedules.map(schedule => ({ ...schedule, enabled: true }));
      onScheduleChange(newSchedule);
    } else {
      // Eğer herhangi bir slot açıksa, hepsini kapat
      const newSchedule = schedules.map(schedule => ({ ...schedule, enabled: false }));
      onScheduleChange(newSchedule);
    }
  };

  const isDayEnabled = schedules.some(s => s.enabled);

  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        options.push(timeString);
      }
    }
    return options;
  };

  const timeOptions = generateTimeOptions();

  return (
    <div className="border border-gray-700 rounded-lg p-4 space-y-3">
      {/* Day Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-white font-medium">{label}</h4>
      </div>

      {/* Time Slots */}
      <div className="space-y-2">
        {schedules.map((schedule, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2">
              <select
                value={schedule.start}
                onChange={(e) => handleTimeChange(index, 'start', e.target.value)}
                disabled={!schedule.enabled}
                className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-sm focus:border-red-600 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {timeOptions.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              
              <span className="text-gray-400 text-sm">-</span>
              
              <select
                value={schedule.end}
                onChange={(e) => handleTimeChange(index, 'end', e.target.value)}
                disabled={!schedule.enabled}
                className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white text-sm focus:border-red-600 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {timeOptions.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleAddTimeSlot}
                className="w-7 h-7 flex items-center justify-center text-green-400 hover:bg-green-400/10 border border-green-400/30 rounded-full transition-colors"
                title="Bu güne yeni müsaitlik ekle"
              >
                <FontAwesomeIcon icon={faPlus} className="text-sm" />
              </button>

              <button
                onClick={() => onCopyToAll()}
                className="w-7 h-7 flex items-center justify-center text-blue-400 hover:bg-blue-400/10 border border-blue-400/30 rounded transition-colors"
                title="Bu günün takvimini tüm günlere kopyala"
              >
                <FontAwesomeIcon icon={faCopy} className="text-sm" />
              </button>

              <button
                onClick={toggleDayAvailability}
                className={`w-7 h-7 flex items-center justify-center border rounded transition-colors ${
                  isDayEnabled 
                    ? 'text-red-400 border-red-600 hover:bg-red-600/10' 
                    : 'text-gray-400 border-gray-600 hover:text-white hover:border-gray-500'
                }`}
                title={isDayEnabled ? 'Müsait değil yap' : 'Müsait yap'}
              >
                <FontAwesomeIcon icon={isDayEnabled ? faToggleOn : faToggleOff} className="text-sm" />
              </button>

              {schedules.length > 1 && (
                <button
                  onClick={() => handleRemoveTimeSlot(index)}
                  className="w-7 h-7 flex items-center justify-center text-red-400 hover:bg-red-400/10 rounded transition-colors ml-1"
                  title="Bu zaman aralığını sil"
                >
                  <FontAwesomeIcon icon={faTimes} className="text-sm" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DayAvailability;