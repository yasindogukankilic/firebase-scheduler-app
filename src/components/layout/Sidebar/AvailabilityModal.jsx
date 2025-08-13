import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import ServiceSelector from './ServiceSelector';
import WeeklyAvailability from './WeeklyAvailability';

const AvailabilityModal = ({ isOpen, onClose }) => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [weeklySchedule, setWeeklySchedule] = useState({
    monday: [{ start: '08:00', end: '20:00', enabled: true }],
    tuesday: [{ start: '08:00', end: '20:00', enabled: true }],
    wednesday: [{ start: '08:00', end: '20:00', enabled: true }],
    thursday: [{ start: '08:00', end: '20:00', enabled: true }],
    friday: [{ start: '08:00', end: '20:00', enabled: true }],
    saturday: [{ start: '08:00', end: '20:00', enabled: true }],
    sunday: [{ start: '08:00', end: '20:00', enabled: true }]
  });

  const handleServiceSelect = (service) => {
    setSelectedServices(prev => {
      const isSelected = prev.find(s => s.id === service.id);
      if (isSelected) {
        return prev.filter(s => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  const handleRemoveService = (serviceId) => {
    setSelectedServices(prev => prev.filter(s => s.id !== serviceId));
  };

  const handleScheduleChange = (day, schedules) => {
    setWeeklySchedule(prev => ({
      ...prev,
      [day]: schedules
    }));
  };

  const handleSave = () => {
    console.log('Selected Services:', selectedServices);
    console.log('Weekly Schedule:', weeklySchedule);
    // Burada kaydetme işlemi yapılabilir
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 z-[1200] backdrop-blur-sm transition-all duration-300"
      />
      
      {/* Modal */}
      <div className="fixed top-0 left-0 lg:left-[260px] w-full lg:w-[450px] h-screen bg-black border-l border-gray-800 z-[1201] shadow-2xl transition-all duration-300 ease-in-out overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold text-white">Müsaitlik Planla</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-all duration-200"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        {/* Content */}
        <div className="h-[calc(100vh-140px)] overflow-y-auto">
          <div className="p-6 space-y-8">
            {/* Service Selection */}
            <ServiceSelector 
              selectedServices={selectedServices}
              onServiceSelect={handleServiceSelect}
              onRemoveService={handleRemoveService}
            />

            {/* Weekly Availability */}
            <WeeklyAvailability 
              weeklySchedule={weeklySchedule}
              onScheduleChange={handleScheduleChange}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-800 bg-black">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 text-gray-400 border border-gray-700 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200"
            >
              İptal
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200"
            >
              Kaydet
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AvailabilityModal;