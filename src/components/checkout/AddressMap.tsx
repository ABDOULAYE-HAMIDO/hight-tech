'use client';

import { useState, useCallback } from 'react';
import {
  GoogleMap,
  LoadScript,
  Marker,
  InfoWindow,
} from '@react-google-maps/api';
import Icon from '@/components/ui/Icons';

const mapContainerStyle = {
  width: '100%',
  height: '400px',
};

const defaultCenter = {
  lat: 14.4974, // Centre de l'Afrique
  lng: 14.4524,
};

// Villes principales d'Afrique
const AFRICAN_CITIES = [
  { name: 'Dakar, Sénégal', lat: 14.7167, lng: -17.4677 },
  { name: "Abidjan, Côte d'Ivoire", lat: 5.3599, lng: -4.0083 },
  { name: 'Bamako, Mali', lat: 12.6392, lng: -8.0029 },
  { name: 'Ouagadougou, Burkina Faso', lat: 12.3714, lng: -1.5197 },
  { name: 'Lagos, Nigeria', lat: 6.5244, lng: 3.3792 },
  { name: 'Accra, Ghana', lat: 5.6037, lng: -0.187 },
  { name: 'Douala, Cameroun', lat: 4.0511, lng: 9.7679 },
  { name: 'Kinshasa, RDC', lat: -4.4419, lng: 15.2663 },
  { name: 'Nairobi, Kenya', lat: -1.2921, lng: 36.8219 },
  { name: 'Addis Ababa, Éthiopie', lat: 9.032, lng: 38.746 },
];

interface AddressMapProps {
  onLocationSelect: (location: {
    lat: number;
    lng: number;
    address: string;
  }) => void;
  selectedLocation?: { lat: number; lng: number; address: string };
}

export default function AddressMap({
  onLocationSelect,
  selectedLocation,
}: AddressMapProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [selectedCity, setSelectedCity] = useState<any>(null);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Géolocalisation de l'utilisateur
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          if (map) {
            map.panTo(location);
            map.setZoom(15);
          }
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
          alert(
            "Impossible d'accéder à votre position. Vérifiez les permissions de localisation."
          );
        }
      );
    }
  };

  // Recherche d'adresse
  const handleSearch = () => {
    if (!searchQuery.trim() || !map) return;

    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: searchQuery }, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        const location = results[0].geometry.location;
        map.panTo(location);
        map.setZoom(15);

        onLocationSelect({
          lat: location.lat(),
          lng: location.lng(),
          address: results[0].formatted_address,
        });
      } else {
        alert('Adresse non trouvée. Essayez une adresse plus spécifique.');
      }
    });
  };

  const handleCityClick = (city: any) => {
    setSelectedCity(city);
    if (map) {
      map.panTo({ lat: city.lat, lng: city.lng });
      map.setZoom(12);
    }

    onLocationSelect({
      lat: city.lat,
      lng: city.lng,
      address: city.name,
    });
  };

  return (
    <div className="space-y-4">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            Sélectionnez votre localisation
          </h3>
          <p className="text-gray-600 text-sm">
            Zoomez et cliquez sur la carte pour définir votre adresse précise
          </p>
        </div>

        <button
          onClick={getUserLocation}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Icon name="mapPin" size={16} />
          <span>Ma position</span>
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Rechercher une adresse..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Icon name="search" size={16} />
        </button>
      </div>

      {/* Villes rapides */}
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-600 mr-2">Villes principales:</span>
        {AFRICAN_CITIES.slice(0, 6).map((city) => (
          <button
            key={city.name}
            onClick={() => handleCityClick(city)}
            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors"
          >
            {city.name.split(',')[0]}
          </button>
        ))}
      </div>

      {/* Carte Google Maps */}
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <LoadScript
          googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''}
        >
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={selectedLocation || defaultCenter}
            zoom={4}
            onLoad={onLoad}
            onUnmount={onUnmount}
            onClick={(e) => {
              if (e.latLng) {
                const geocoder = new google.maps.Geocoder();
                geocoder.geocode({ location: e.latLng }, (results, status) => {
                  if (status === 'OK' && results && results[0]) {
                    onLocationSelect({
                      lat: e.latLng!.lat(),
                      lng: e.latLng!.lng(),
                      address: results[0].formatted_address,
                    });
                  }
                });
              }
            }}
            options={{
              styles: [
                {
                  featureType: 'poi',
                  elementType: 'labels',
                  stylers: [{ visibility: 'on' }],
                },
              ],
              zoomControl: true,
              mapTypeControl: false,
              scaleControl: true,
              streetViewControl: true,
              rotateControl: true,
              fullscreenControl: true,
            }}
          >
            {/* Marqueur de localisation sélectionnée */}
            {selectedLocation && (
              <Marker
                position={{
                  lat: selectedLocation.lat,
                  lng: selectedLocation.lng,
                }}
                animation={google.maps.Animation.DROP}
                icon={{
                  url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNy41ODYgMiA0IDUuNTg2IDQgMTBDNCAxNS4wNzkgOS4zNzUgMjEuODQzIDExLjE4IDIzLjYxN0MxMS40NzIgMjMuODY2IDExLjc0MiAyNCAxMiAyNEMxMi4yNTggMjQgMTIuNTI4IDIzLjg2NiAxMi44MiAyMy42MTdDDE0LjYyNSAyMS44NDMgMjAgMTUuMDc5IDIwIDEwQzIwIDUuNTg2IDE2LjQxNCAyIDEyIDJaTTEyIDEzQzEwLjM0NiAxMyA5IDExLjY1NCA5IDEwQzkgOC4zNDYgMTAuMzQ2IDcgMTIgN0MxMy42NTQgNyAxNSA4LjM0NiAxNSAxMEMxNSAxMS42NTQgMTMuNjU0IDEzIDEyIDEzWiIgZmlsbD0iIzI1NjNlYiIvPgo8L3N2Zz4K',
                  scaledSize: new google.maps.Size(40, 40),
                  anchor: new google.maps.Point(20, 40),
                }}
              />
            )}

            {/* Marqueur de position utilisateur */}
            {userLocation && (
              <Marker
                position={userLocation}
                icon={{
                  url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOCIgZmlsbD0iIzEwYjkyZiIgc3Ryb2tlPSIjMDk4MjJjIiBzdHJva2Utd2lkdGg9IjIiLz4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMyIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4K',
                  scaledSize: new google.maps.Size(30, 30),
                }}
              />
            )}

            {/* InfoWindow pour la ville sélectionnée */}
            {selectedCity && (
              <InfoWindow
                position={{ lat: selectedCity.lat, lng: selectedCity.lng }}
                onCloseClick={() => setSelectedCity(null)}
              >
                <div className="p-2">
                  <h4 className="font-semibold text-gray-900">
                    {selectedCity.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    Cliquez sur la carte pour préciser l'adresse
                  </p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="mapPin" size={20} className="text-blue-500 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">
              Comment utiliser la carte
            </h4>
            <ul className="text-blue-800 text-sm space-y-1">
              <li>
                • Zoomez et déplacez la carte pour trouver votre emplacement
              </li>
              <li>• Cliquez sur un point précis pour définir votre adresse</li>
              <li>
                • Utilisez la recherche pour trouver une adresse spécifique
              </li>
              <li>
                • Cliquez sur "Ma position" pour vous localiser automatiquement
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
