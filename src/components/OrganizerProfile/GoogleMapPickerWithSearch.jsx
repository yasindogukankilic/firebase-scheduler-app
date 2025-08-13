// GoogleMapPickerWithSearch.jsx
import { useRef, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';

const GoogleMapPickerWithSearch = ({ initialLocation, onLocationChange }) => {
  const mapRef = useRef(null);
  const searchInputRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!window.google || !mapRef.current) return;

    const map = new window.google.maps.Map(mapRef.current, {
      center: initialLocation,
      zoom: 13,
      styles: [
        {
          featureType: "all",
          elementType: "geometry.fill",
          stylers: [{ color: "#F3F3E0" }]
        },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#608BC1" }]
        },
        {
          featureType: "road",
          elementType: "geometry",
          stylers: [{ color: "#133E87" }]
        }
      ]
    });

    const marker = new window.google.maps.Marker({
      position: initialLocation,
      map,
      draggable: true,
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#133E87',
        fillOpacity: 1,
        strokeColor: '#608BC1',
        strokeWeight: 3,
      }
    });

    markerRef.current = marker;

    const geocoder = new window.google.maps.Geocoder();

    // Haritaya tıklayınca konum güncelle
    map.addListener('click', (e) => {
      const pos = {
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      };
      marker.setPosition(pos);
      updateLocation(pos);
    });

    // Marker sürüklenince
    marker.addListener('dragend', () => {
      const pos = marker.getPosition();
      updateLocation({
        lat: pos.lat(),
        lng: pos.lng(),
      });
    });

    // Autocomplete
    const autocomplete = new window.google.maps.places.Autocomplete(searchInputRef.current);
    autocomplete.bindTo('bounds', map);

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (!place.geometry || !place.geometry.location) return;

      const pos = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };

      map.panTo(pos);
      marker.setPosition(pos);
      updateLocation(pos, place.formatted_address);
    });

    function updateLocation(pos, address = null) {
      if (geocoder && !address) {
        geocoder.geocode({ location: pos }, (results, status) => {
          if (status === 'OK' && results[0]) {
            onLocationChange({ ...pos, address: results[0].formatted_address });
          } else {
            onLocationChange({ ...pos });
          }
        });
      } else {
        onLocationChange({ ...pos, address });
      }
    }
  }, [initialLocation, onLocationChange]);

  return (
    <div className="space-y-6">
      {/* Arama Input'u */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <Search className="w-5 h-5 text-[#608BC1]" />
        </div>
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Adres yazın veya haritadan seçin..."
          className="w-full px-4 py-3 pl-12 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
        />
      </div>

      {/* Harita Container'ı */}
      <div className="bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl overflow-hidden shadow-lg">
        <div className="bg-[#133E87] px-4 py-3 border-b border-[#608BC1]/30">
          <div className="flex items-center gap-2 text-white">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Harita Üzerinde Konum Seçin</span>
          </div>
        </div>
        <div
          ref={mapRef}
          className="w-full bg-[#608BC1]/10"
          style={{ height: '400px' }}
        />
      </div>

      {/* Kullanım Bilgisi */}
      <div className="bg-[#608BC1]/5 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-[#608BC1]/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="w-3 h-3 text-[#133E87]" />
          </div>
          <div className="text-sm text-[#608BC1]">
            <p className="font-medium text-[#133E87] mb-1">Nasıl Kullanılır?</p>
            <ul className="space-y-1 text-xs">
              <li>• Üst arama kutusuna adres yazarak konum arayabilirsiniz</li>
              <li>• Harita üzerine tıklayarak konum seçebilirsiniz</li>
              <li>• Mavi işaretçiyi sürükleyerek konumu değiştirebilirsiniz</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleMapPickerWithSearch;