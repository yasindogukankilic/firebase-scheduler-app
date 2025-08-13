// BranchLocationModal.jsx
import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import GoogleMapPickerWithSearch from './GoogleMapPickerWithSearch';

const BranchLocationModal = ({ current, onSelect }) => {
  const [loc, setLoc] = useState(
    current || { lat: 39.92, lng: 32.85, address: '' }
  );

  /* Konum her değiştiğinde üst bileşene aktar */
  useEffect(() => {
    onSelect(loc);
  }, [loc, onSelect]);

  return (
    <div className="space-y-8">
      {/* Harita Alanı */}
      <div className="bg-[#608BC1]/5 rounded-2xl p-6">
        <GoogleMapPickerWithSearch
          initialLocation={loc}
          onLocationChange={setLoc}
        />
      </div>

      {/* Seçilen Adres Bilgisi */}
      {loc.address && (
        <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-green-800 mb-1">
                Seçilen Adres
              </h4>
              <p className="text-green-700 text-sm leading-relaxed">
                {loc.address}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchLocationModal;