import { motion } from 'motion/react';
import { ArrowLeft, Clock, MapPin, Plus, Download, Menu, Trash2, Calendar, Map } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { CustomItinerary } from './CreateItineraryPage';
import { BRAND_NAME } from './BrandLogo';

interface ItinerariesPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
  customItineraries?: CustomItinerary[];
  onDeleteItinerary?: (id: string) => void;
}

const predefinedItineraries = [
  {
    id: 1,
    title: 'Week-end à Assinie',
    duration: '3 jours',
    destinations: ['Assinie', 'Île Boulay', 'Plage Assouindé'],
    theme: 'Détente',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Assinie_en_2025_03.jpg/500px-Assinie_en_2025_03.jpg',
    activities: ['Plage', 'Sports nautiques', 'Gastronomie locale'],
    price: 'À partir de 80,000 CFA',
    priceAmount: 80000,
  },
  {
    id: 2,
    title: 'Circuit culturel - 5 jours',
    duration: '5 jours',
    destinations: ['Yamoussoukro', 'Grand-Bassam', 'Korhogo'],
    theme: 'Culture',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg/500px-Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg',
    activities: ['Basilique', 'Musées', 'Artisanat'],
    price: 'À partir de 150,000 CFA',
    priceAmount: 150000,
  },
  {
    id: 3,
    title: 'Aventure dans l\'Ouest',
    duration: '7 jours',
    destinations: ['Man', 'Danané', 'Mont Tonkoui'],
    theme: 'Aventure',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/The_Dent_de_Man_mountain.jpg/500px-The_Dent_de_Man_mountain.jpg',
    activities: ['Randonnée', 'Cascades', 'Danses masquées'],
    price: 'À partir de 200,000 CFA',
    priceAmount: 200000,
  },
];

const customItineraryDays = [
  {
    day: 1,
    title: 'Arrivée à Abidjan',
    activities: [
      { time: '10:00', activity: 'Visite du Plateau (centre des affaires)', location: 'Plateau' },
      { time: '14:00', activity: 'Déjeuner au marché de Cocody', location: 'Cocody' },
      { time: '17:00', activity: 'Coucher de soleil à la Corniche', location: 'Marcory' },
    ],
  },
  {
    day: 2,
    title: 'Grand-Bassam',
    activities: [
      { time: '09:00', activity: 'Route vers Grand-Bassam', location: 'Autoroute' },
      { time: '11:00', activity: 'Visite du musée du costume', location: 'Grand-Bassam' },
      { time: '15:00', activity: 'Plage et détente', location: 'Plage' },
    ],
  },
  {
    day: 3,
    title: 'Assinie',
    activities: [
      { time: '08:00', activity: 'Départ pour Assinie', location: 'Route' },
      { time: '11:00', activity: 'Sports nautiques', location: 'Assinie' },
      { time: '19:00', activity: 'Dîner de fruits de mer', location: 'Restaurant local' },
    ],
  },
];

// Transforme un itinéraire recommandé au format utilisé par le détail et le paiement.
function toPayable(itinerary: (typeof predefinedItineraries)[number]) {
  return {
    id: `predefined-${itinerary.id}`,
    title: itinerary.title,
    startDate: new Date().toISOString().split('T')[0],
    destinations: itinerary.destinations,
    days: itinerary.destinations.map((destination, idx) => ({
      id: `day-${idx + 1}`,
      day: idx + 1,
      title: destination,
      activities: itinerary.activities.map((activity, actIdx) => ({
        id: `activity-${idx}-${actIdx}`,
        time: `${9 + actIdx * 2}:00`,
        activity,
        location: destination,
        // Le montant du forfait est porté par la première activité.
        price: idx === 0 && actIdx === 0 ? itinerary.priceAmount : 0,
      })),
    })),
  };
}

function downloadItinerary(itinerary: CustomItinerary) {
  const lines = [
    `${BRAND_NAME} - ${itinerary.title}`,
    '',
    ...itinerary.days.flatMap(day => [
      `Jour ${day.dayNumber} - ${day.city || ''}`.trim(),
      ...day.activities.map(a => `  • ${a.name} - ${a.price.toLocaleString()} FCFA`),
      '',
    ]),
    `Total: ${itinerary.totalPrice.toLocaleString()} FCFA`,
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `Itineraire_${itinerary.title.replace(/\s+/g, '_')}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export function ItinerariesPage({ language, onBack, onNavigate, onOpenMenu, customItineraries, onDeleteItinerary }: ItinerariesPageProps) {
  const [view, setView] = useState<'predefined' | 'custom'>('predefined');

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-[#FF8C00] text-white px-6 py-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl">
              {language === 'fr' ? 'Itinéraires' : language === 'en' ? 'Itineraries' : 'مسارات'}
            </h1>
            <p className="text-white/80 text-sm">
              {language === 'fr' ? 'Planifiez votre voyage' : language === 'en' ? 'Plan your trip' : 'خطط رحلتك'}
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex bg-white/20 rounded-full p-1">
          <button
            onClick={() => setView('predefined')}
            className={`flex-1 py-2 px-4 rounded-full text-sm transition-all ${
              view === 'predefined' ? 'bg-white text-[#FF8C00]' : 'text-white'
            }`}
          >
            {language === 'fr' ? 'Itinéraires suggérés' : language === 'en' ? 'Suggested routes' : 'طرق مقترحة'}
          </button>
          <button
            onClick={() => setView('custom')}
            className={`flex-1 py-2 px-4 rounded-full text-sm transition-all ${
              view === 'custom' ? 'bg-white text-[#FF8C00]' : 'text-white'
            }`}
          >
            {language === 'fr' ? 'Mon itinéraire' : language === 'en' ? 'My itinerary' : 'مساري'}
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {view === 'predefined' ? (
          <>
            {/* Create Custom Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onNavigate('create-itinerary')}
              className="w-full bg-[#FF8C00] text-white rounded-2xl p-6 mb-6 shadow-lg hover:shadow-xl transition-all active:scale-98"
            >
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-lg mb-1">
                    {language === 'fr' ? 'Créer mon itinéraire' : language === 'en' ? 'Create my itinerary' : 'إنشاء مساري'}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {language === 'fr' ? 'Personnalisez votre voyage' : language === 'en' ? 'Customize your trip' : 'خصص رحلتك'}
                  </p>
                </div>
                <Plus className="w-8 h-8" />
              </div>
            </motion.button>

            {/* Predefined Itineraries */}
            <h2 className="text-xl text-gray-800 mb-4">
              {language === 'fr' ? 'Itinéraires recommandés' : language === 'en' ? 'Recommended itineraries' : 'مسارات موصى بها'}
            </h2>

            <div className="space-y-4">
              {predefinedItineraries.map((itinerary, index) => (
                <motion.div
                  key={itinerary.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  onClick={() => onNavigate('view-itinerary', toPayable(itinerary))}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="relative h-40">
                    <img
                      src={itinerary.image}
                      alt={itinerary.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#FF8C00] text-white px-3 py-1 rounded-full text-xs">
                        {itinerary.theme}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="text-lg mb-1">{itinerary.title}</h3>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{itinerary.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                      <p className="text-sm text-gray-600 flex-1">
                        {itinerary.destinations.join(' → ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {itinerary.activities.map((activity, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                          {activity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-sm text-gray-800">{itinerary.price}</span>
                      <button 
                        onClick={() => {
                          onNavigate('direct-payment', toPayable(itinerary));
                        }}
                        className="bg-[#FF8C00] text-white px-4 py-2 rounded-full text-sm hover:bg-[#FF8C00]/90 transition-colors"
                      >
                        {language === 'fr' ? 'Choisir et payer' : language === 'en' ? 'Choose & pay' : 'اختر وادفع'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Custom Itineraries List */}
            {!customItineraries || customItineraries.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg text-gray-800 mb-2">
                  {language === 'fr' ? 'Aucun itinéraire créé' : 'No itinerary created'}
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  {language === 'fr' ? 'Créez votre premier itinéraire personnalisé' : 'Create your first custom itinerary'}
                </p>
                <button
                  onClick={() => onNavigate('create-itinerary')}
                  className="bg-[#FF8C00] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  {language === 'fr' ? 'Créer mon itinéraire' : 'Create my itinerary'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {customItineraries.map((itinerary, index) => {
                  const dayCount = itinerary.days.length;
                  const totalActivities = itinerary.days.reduce((sum, day) => sum + day.activities.length, 0);
                  
                  return (
                    <motion.div
                      key={itinerary.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden"
                    >
                      <div className="bg-[#FF8C00] p-5 text-white">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg mb-2">{itinerary.title}</h3>
                            <div className="flex items-center gap-3 text-sm text-white/90">
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{dayCount} {language === 'fr' ? 'jours' : 'days'}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(itinerary.startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                              </div>
                            </div>
                          </div>
                          {onDeleteItinerary && (
                            <button
                              onClick={() => {
                                if (confirm(language === 'fr' ? 'Supprimer cet itinéraire ?' : 'Delete this itinerary?')) {
                                  onDeleteItinerary(itinerary.id);
                                }
                              }}
                              className="bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {itinerary.destinations.slice(0, 3).map((dest, idx) => (
                            <span key={idx} className="bg-white/20 px-2 py-1 rounded-full text-xs">
                              {dest}
                            </span>
                          ))}
                          {itinerary.destinations.length > 3 && (
                            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
                              +{itinerary.destinations.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5">
                        <div className="space-y-3">
                          {itinerary.days.slice(0, 2).map((day) => (
                            <div key={day.id} className="flex gap-3">
                              <div className="bg-orange-100 text-[#FF8C00] w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                                {day.dayNumber}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-800">{day.city || `Jour ${day.dayNumber}`}</p>
                                <p className="text-xs text-gray-500">{day.activities.length} activité(s)</p>
                              </div>
                            </div>
                          ))}
                          {dayCount > 2 && (
                            <p className="text-xs text-gray-500 text-center">+{dayCount - 2} {language === 'fr' ? 'jours supplémentaires' : 'more days'}</p>
                          )}
                        </div>

                        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                          <button
                            onClick={() => onNavigate('view-itinerary', itinerary)}
                            className="flex-1 bg-[#FF8C00] text-white px-4 py-2 rounded-lg text-sm hover:shadow-lg transition-all"
                          >
                            {language === 'fr' ? 'Voir détails' : 'View details'}
                          </button>
                          <button 
                            onClick={() => onNavigate('itinerary-map', itinerary)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center gap-1"
                          >
                            <Map className="w-4 h-4" />
                            {language === 'fr' ? 'Carte' : 'Map'}
                          </button>
                          <button
                            onClick={() => downloadItinerary(itinerary)}
                            aria-label={language === 'fr' ? 'Télécharger' : 'Download'}
                            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 transition-colors flex items-center gap-1"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="trips" onNavigate={onNavigate} language={language} />
    </div>
  );
}