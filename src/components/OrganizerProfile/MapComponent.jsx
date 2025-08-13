// MapComponent.jsx
import React, { useEffect, useRef } from 'react';

export default function MapComponent({ 
  coordinates, 
  address,
  onMapLoad, 
  onAddressChange,
  onCoordinatesChange
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const autocompleteRef = useRef(null);
  const isMapInitialized = useRef(false);
  
  // Load Google Maps script
  useEffect(() => {
    if (window.google && window.google.maps) {
      initializeMap();
      return;
    }
    
    // Load script only if it's not already loaded
    if (!document.getElementById('google-maps-script')) {
      const googleMapsScript = document.createElement('script');
      googleMapsScript.id = 'google-maps-script';
      googleMapsScript.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places`;
      googleMapsScript.async = true;
      googleMapsScript.defer = true;
      
      googleMapsScript.addEventListener('load', initializeMap);
      
      document.body.appendChild(googleMapsScript);
    }
    
    return () => {
      // Clean up if needed
      const script = document.getElementById('google-maps-script');
      if (script && script.parentNode && script.getAttribute('data-loaded') === 'true') {
        script.parentNode.removeChild(script);
      }
    };
  }, []);
  
  const initializeMap = () => {
    if (!mapContainerRef.current || isMapInitialized.current) return;
    isMapInitialized.current = true;
    
    try {
      // Initialize Google Map
      const googleMap = new window.google.maps.Map(mapContainerRef.current, {
        center: { lat: coordinates.lat, lng: coordinates.lng },
        zoom: 15,
        styles: [
          // Dark theme map styles (shortened for brevity)
          {
            "elementType": "geometry",
            "stylers": [{ "color": "#212121" }]
          },
          {
            "elementType": "labels.text.fill",
            "stylers": [{ "color": "#757575" }]
          },
          {
            "featureType": "water",
            "elementType": "geometry",
            "stylers": [{ "color": "#000000" }]
          }
        ],
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true
      });
      
      // Add custom marker
      const customMarker = new window.google.maps.Marker({
        position: { lat: coordinates.lat, lng: coordinates.lng },
        map: googleMap,
        draggable: true,
        animation: window.google.maps.Animation.DROP,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          fillColor: '#dc2626',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
          scale: 10
        }
      });
      
      // Initialize Places Autocomplete if address input exists
      const addressInput = document.getElementById('address-input');
      if (addressInput) {
        const autocompleteInstance = new window.google.maps.places.Autocomplete(
          addressInput,
          { types: ['address'] }
        );
        
        // Bind the map's bounds to the autocomplete object
        autocompleteInstance.bindTo('bounds', googleMap);
        
        // Listen for place selection
        autocompleteInstance.addListener('place_changed', () => {
          const place = autocompleteInstance.getPlace();
          
          if (!place.geometry || !place.geometry.location) {
            console.log("Returned place contains no geometry");
            return;
          }
          
          // Update map, marker and address state
          googleMap.setCenter(place.geometry.location);
          customMarker.setPosition(place.geometry.location);
          
          const newLat = place.geometry.location.lat();
          const newLng = place.geometry.location.lng();
          
          onCoordinatesChange({
            lat: newLat,
            lng: newLng
          });
          
          onAddressChange(place.formatted_address);
        });
        
        autocompleteRef.current = autocompleteInstance;
      }
      
      // Add event listener for marker drag end
      customMarker.addListener('dragend', () => {
        const newPosition = customMarker.getPosition();
        const newLat = newPosition.lat();
        const newLng = newPosition.lng();
        
        onCoordinatesChange({
          lat: newLat,
          lng: newLng
        });
        
        // Reverse geocode to get address
        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ location: { lat: newLat, lng: newLng } }, (results, status) => {
          if (status === 'OK' && results[0]) {
            onAddressChange(results[0].formatted_address);
          }
        });
      });
      
      // Store references
      mapRef.current = googleMap;
      markerRef.current = customMarker;
      
      // Notify parent component that map is loaded
      onMapLoad(googleMap, customMarker);
      
    } catch (error) {
      console.error("Error initializing Google Maps:", error);
    }
  };
  
  // Update marker position when coordinates change
  useEffect(() => {
    if (markerRef.current && mapRef.current) {
      const position = new window.google.maps.LatLng(coordinates.lat, coordinates.lng);
      markerRef.current.setPosition(position);
      mapRef.current.setCenter(position);
    }
  }, [coordinates]);
  
  return (
    <div className="relative w-full h-96 rounded-lg overflow-hidden border border-gray-700">
      {!mapRef.current ? (
        // Loading state
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
        </div>
      ) : null}
      
      {/* Map container */}
      <div ref={mapContainerRef} className="absolute inset-0"></div>
      
      {/* Map instructions overlay */}
      <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 p-2 rounded-lg border border-gray-700 text-xs text-gray-300">
        <span>İşaretçiyi sürükleyerek konumu ayarlayabilirsiniz</span>
      </div>
    </div>
  );
}