import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faCheck } from '@fortawesome/free-solid-svg-icons';

const ServiceSelector = ({ selectedServices, onServiceSelect, onRemoveService }) => {
  // Mock hizmet verileri - gerçek uygulamada API'den gelecek
  const availableServices = [
    { id: 1, name: 'Saç Kesimi', duration: 30, price: 150 },
    { id: 2, name: 'Saç Boyama', duration: 120, price: 400 },
    { id: 3, name: 'Makyaj', duration: 60, price: 200 },
    { id: 4, name: 'Manikür', duration: 45, price: 100 },
    { id: 5, name: 'Pedikür', duration: 60, price: 120 },
    { id: 6, name: 'Kaş Dizaynı', duration: 20, price: 80 },
    { id: 7, name: 'Masaj', duration: 90, price: 300 },
    { id: 8, name: 'Cilt Bakımı', duration: 75, price: 250 }
  ];

  const isServiceSelected = (serviceId) => {
    return selectedServices.some(s => s.id === serviceId);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium text-white mb-2">Hizmet Seçin</h3>
        <p className="text-sm text-gray-400 mb-4">
          Müsaitlik takvimi için hangi hizmetleri sunacağınızı seçin
        </p>
      </div>

      {/* Selected Services Tags */}
      {selectedServices.length > 0 && (
        <div className="space-y-2">
          <span className="text-sm font-medium text-gray-300">Seçilen Hizmetler:</span>
          <div className="flex flex-wrap gap-2">
            {selectedServices.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-2 bg-red-600/20 border border-red-600/30 text-red-400 px-3 py-1.5 rounded-full text-sm"
              >
                <span>{service.name}</span>
                <button
                  onClick={() => onRemoveService(service.id)}
                  className="w-4 h-4 flex items-center justify-center hover:bg-red-600/30 rounded-full transition-colors"
                >
                  <FontAwesomeIcon icon={faTimes} className="text-xs" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Services */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-gray-300">Mevcut Hizmetler:</span>
        <select
          onChange={(e) => {
            const serviceId = parseInt(e.target.value);
            if (serviceId) {
              const service = availableServices.find(s => s.id === serviceId);
              if (service && !isServiceSelected(serviceId)) {
                onServiceSelect(service);
              }
            }
            e.target.value = '';
          }}
          className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-red-600 focus:outline-none"
          defaultValue=""
        >
          <option value="" disabled>Hizmet seçin...</option>
          {availableServices
            .filter(service => !isServiceSelected(service.id))
            .map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
        </select>
      </div>
    </div>
  );
};

export default ServiceSelector;