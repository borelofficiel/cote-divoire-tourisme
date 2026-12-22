import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, Navigation } from 'lucide-react';
import { CustomItinerary } from './CreateItineraryPage';

interface ItineraryMapViewProps {
  language: 'fr' | 'en' | 'de' | 'es';
  itinerary: CustomItinerary;
  onBack: () => void;
}

export function ItineraryMapView({ language, itinerary, onBack }: ItineraryMapViewProps) {
  const texts = {
    fr: {
      title: 'Itinéraire sur la carte',
      viewOnMap: 'Vue d\'ensemble du parcours',
      day: 'Jour',
      openInMaps: 'Ouvrir dans Google Maps',
      routeInfo: 'Informations du parcours',
      totalDays: 'Durée totale',
      cities: 'Villes visitées',
      days: 'jours',
    },
    en: {
      title: 'Itinerary on map',
      viewOnMap: 'Route overview',
      day: 'Day',
      openInMaps: 'Open in Google Maps',
      routeInfo: 'Route information',
      totalDays: 'Total duration',
      cities: 'Cities visited',
      days: 'days',
    },
    de: {
      title: 'Reiseroute auf der Karte',
      viewOnMap: 'Routenübersicht',
      day: 'Tag',
      openInMaps: 'In Google Maps öffnen',
      routeInfo: 'Routeninformationen',
      totalDays: 'Gesamtdauer',
      cities: 'Besuchte Städte',
      days: 'Tage',
    },
    es: {
      title: 'Itinerario en el mapa',
      viewOnMap: 'Vista general de la ruta',
      day: 'Día',
      openInMaps: 'Abrir en Google Maps',
      routeInfo: 'Información de la ruta',
      totalDays: 'Duración total',
      cities: 'Ciudades visitadas',
      days: 'días',
    },
  };

  const t = texts[language];

  // Extraire toutes les villes de l'itinéraire
  const allCities = Array.from(new Set(itinerary.days.map(day => day.city).filter(city => city)));
  
  // Créer une URL Google Maps avec toutes les destinations
  const createMapsUrl = () => {
    const citiesParam = allCities.join('/');
    return `https://www.google.com/maps/dir/${citiesParam.replace(/ /g, '+')}`;
  };

  // Coordonnées approximatives des villes de Côte d'Ivoire pour l'affichage
  const cityCoordinates: { [key: string]: { lat: number; lng: number } } = {
    'Abidjan': { lat: 5.3600, lng: -4.0083 },
    'Yamoussoukro': { lat: 6.8276, lng: -5.2893 },
    'Man': { lat: 7.4125, lng: -7.5547 },
    'Grand-Bassam': { lat: 5.2111, lng: -3.7378 },
    'Assinie': { lat: 5.1333, lng: -3.3167 },
    'San-Pédro': { lat: 4.7485, lng: -6.6363 },
    'Korhogo': { lat: 9.4580, lng: -5.6294 },
    'Bouaké': { lat: 7.6944, lng: -5.0303 },
    'Taï': { lat: 5.8667, lng: -7.4667 },
  };

  // Créer l'URL de l'iframe Google Maps avec les marqueurs
  const createMapEmbedUrl = () => {
    if (allCities.length === 0) return '';
    
    const origin = allCities[0];
    const destination = allCities[allCities.length - 1];
    const waypoints = allCities.slice(1, -1).join('|');
    
    let url = `https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=${encodeURIComponent(origin + ', Côte d\'Ivoire')}&destination=${encodeURIComponent(destination + ', Côte d\'Ivoire')}`;
    
    if (waypoints) {
      url += `&waypoints=${encodeURIComponent(waypoints)}`;
    }
    
    url += '&mode=driving&language=fr';
    
    return url;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white px-6 pt-6 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">{t.title}</h1>
            <p className="text-sm text-white/90">{itinerary.title}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {/* Route Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-5"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t.routeInfo}</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-[#FF8C00]" />
                <span className="text-xs text-gray-600">{t.totalDays}</span>
              </div>
              <p className="text-xl font-bold text-[#FF8C00]">{itinerary.days.length} {t.days}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-gray-600">{t.cities}</span>
              </div>
              <p className="text-xl font-bold text-blue-600">{allCities.length}</p>
            </div>
          </div>
        </motion.div>

        {/* Cities List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-md p-5"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Parcours</h3>
          <div className="space-y-2">
            {itinerary.days.map((day, index) => (
              <div key={day.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="bg-[#FF8C00] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{day.city || 'Ville non définie'}</p>
                  <p className="text-xs text-gray-500">{t.day} {day.dayNumber} • {day.date}</p>
                </div>
                <MapPin className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Google Maps Iframe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-3">
            <p className="font-semibold">{t.viewOnMap}</p>
          </div>
          
          {allCities.length > 0 ? (
            <div className="relative" style={{ height: '400px' }}>
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={createMapEmbedUrl()}
              ></iframe>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center bg-gray-100">
              <p className="text-gray-500 text-center px-6">
                Aucune ville définie dans l'itinéraire
              </p>
            </div>
          )}
        </motion.div>

        {/* Open in Google Maps Button */}
        {allCities.length > 0 && (
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            href={createMapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-md"
          >
            <Navigation className="w-5 h-5" />
            {t.openInMaps}
          </motion.a>
        )}
      </div>
    </div>
  );
}
