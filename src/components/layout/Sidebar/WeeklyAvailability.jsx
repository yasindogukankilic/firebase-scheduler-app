import React from 'react';
import DayAvailability from './DayAvailability';

const WeeklyAvailability = ({ weeklySchedule, onScheduleChange }) => {
  const daysOfWeek = [
    { key: 'monday', label: 'Pazartesi' },
    { key: 'tuesday', label: 'Salı' },
    { key: 'wednesday', label: 'Çarşamba' },
    { key: 'thursday', label: 'Perşembe' },
    { key: 'friday', label: 'Cuma' },
    { key: 'saturday', label: 'Cumartesi' },
    { key: 'sunday', label: 'Pazar' }
  ];

  const handleCopyToAll = (sourceDay) => {
    const sourceSchedule = weeklySchedule[sourceDay];
    const updatedSchedule = {};
    
    daysOfWeek.forEach(day => {
      updatedSchedule[day.key] = [...sourceSchedule];
    });

    // Her gün için schedule'u güncelle
    daysOfWeek.forEach(day => {
      onScheduleChange(day.key, updatedSchedule[day.key]);
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-white mb-2">Genel Müsaitlik Durumu</h3>
        <p className="text-sm text-gray-400 mb-6">
          Randevular için düzenli olarak müsait olduğunuz zamanları belirtin
        </p>
      </div>

      <div className="space-y-4">
        {daysOfWeek.map((day) => (
          <DayAvailability
            key={day.key}
            day={day.key}
            label={day.label}
            schedules={weeklySchedule[day.key]}
            onScheduleChange={(schedules) => onScheduleChange(day.key, schedules)}
            onCopyToAll={() => handleCopyToAll(day.key)}
          />
        ))}
      </div>
    </div>
  );
};

export default WeeklyAvailability;