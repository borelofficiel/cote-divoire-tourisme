import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, MapPin, Star, Menu, X, Navigation, Hotel, Utensils, Car, Users, Compass as CompassIcon } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { toBookable } from '../lib/bookable';

interface AroundMePageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

type Category = 'Tout' | 'Activités à découvrir' | 'Hébergements' | 'Restauration' | 'Locations de véhicules' | 'Facilitateurs de voyages';

interface LocationItem {
  id: number;
  name: string;
  city: string;
  category: Category;
  description: string;
  image: string;
  rating: number;
  price: string;
  mapX: number; // Position X sur la carte (0-100%)
  mapY: number; // Position Y sur la carte (0-100%)
}

const cities = [
  { name: 'Abidjan', centerX: 45, centerY: 75 },
  { name: 'Yamoussoukro', centerX: 50, centerY: 50 },
  { name: 'Man', centerX: 15, centerY: 35 },
  { name: 'Grand-Bassam', centerX: 55, centerY: 80 },
  { name: 'San-Pédro', centerX: 20, centerY: 85 },
  { name: 'Korhogo', centerX: 50, centerY: 15 },
  { name: 'Bouaké', centerX: 50, centerY: 40 },
];

const locationItems: LocationItem[] = [
  // Abidjan
  { id: 1, name: 'Plateau Business District', city: 'Abidjan', category: 'Activités à découvrir', description: 'Centre d\'affaires moderne', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Abidjan_des_Lagune.jpg/500px-Abidjan_des_Lagune.jpg', rating: 4.5, price: 'Gratuit', mapX: 43, mapY: 73 },
  { id: 2, name: 'Golden Tulip', city: 'Abidjan', category: 'Hébergements', description: 'Hôtel 4 étoiles', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/B%C3%A2timents_sur_le_Plateau_d%27Abidjan_12.jpg/500px-B%C3%A2timents_sur_le_Plateau_d%27Abidjan_12.jpg', rating: 4.6, price: '45000 FCFA/nuit', mapX: 46, mapY: 75 },
  { id: 3, name: 'Maquis du Val', city: 'Abidjan', category: 'Restauration', description: 'Cuisine locale authentique', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Dans_un_maquis_a_Abidjan.jpg/500px-Dans_un_maquis_a_Abidjan.jpg', rating: 4.9, price: '4000 FCFA', mapX: 45, mapY: 77 },
  { id: 4, name: 'Location 4x4 Premium', city: 'Abidjan', category: 'Locations de véhicules', description: 'Toyota Land Cruiser', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Autoroute_principale_%C3%A0_Bouak%C3%A9.jpg/500px-Autoroute_principale_%C3%A0_Bouak%C3%A9.jpg', rating: 4.6, price: '50000 FCFA/jour', mapX: 47, mapY: 74 },
  { id: 5, name: 'Ivoire Voyages', city: 'Abidjan', category: 'Facilitateurs de voyages', description: 'Agence de voyage complète', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Bateau_bus_sur_la_lagune_%C3%A9bri%C3%A9.JPG/500px-Bateau_bus_sur_la_lagune_%C3%A9bri%C3%A9.JPG', rating: 4.8, price: 'Sur devis', mapX: 44, mapY: 76 },
  
  // Yamoussoukro
  { id: 6, name: 'Basilique Notre-Dame de la Paix', city: 'Yamoussoukro', category: 'Activités à découvrir', description: 'Plus grande basilique au monde', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg/500px-Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg', rating: 5, price: '2000 FCFA', mapX: 49, mapY: 49 },
  { id: 7, name: 'Hôtel Président', city: 'Yamoussoukro', category: 'Hébergements', description: 'Hôtel 5 étoiles luxueux', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Cihotelprsidt3.JPG/500px-Cihotelprsidt3.JPG', rating: 4.8, price: '75000 FCFA/nuit', mapX: 51, mapY: 50 },
  { id: 8, name: 'Restaurant Le Lac', city: 'Yamoussoukro', category: 'Restauration', description: 'Vue sur le lac aux crocodiles', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Cooking_Attieke_poisson_in_Yamoussoukro_C%C3%B4te_d%27Ivoire.JPG/500px-Cooking_Attieke_poisson_in_Yamoussoukro_C%C3%B4te_d%27Ivoire.JPG', rating: 4.7, price: '7000 FCFA', mapX: 50, mapY: 52 },
  { id: 9, name: 'Mini Car Confort', city: 'Yamoussoukro', category: 'Locations de véhicules', description: 'Mini-bus 12 places', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Autoroute_principale_%C3%A0_Bouak%C3%A9.jpg/500px-Autoroute_principale_%C3%A0_Bouak%C3%A9.jpg', rating: 4.5, price: '35000 FCFA/jour', mapX: 52, mapY: 51 },
  
  // Man
  { id: 10, name: 'Cascades de Man', city: 'Man', category: 'Activités à découvrir', description: 'Cascades majestueuses', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Les_cascades_de_Man.jpg/500px-Les_cascades_de_Man.jpg', rating: 4.9, price: '5000 FCFA', mapX: 14, mapY: 34 },
  { id: 11, name: 'Résidence touristique Man', city: 'Man', category: 'Hébergements', description: 'Vue sur les montagnes', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/The_Dent_de_Man_mountain.jpg/500px-The_Dent_de_Man_mountain.jpg', rating: 4.5, price: '18000 FCFA/nuit', mapX: 16, mapY: 35 },
  { id: 12, name: 'Maquis Man Village', city: 'Man', category: 'Restauration', description: 'Cuisine montagnarde', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Concours_culinaire_%C3%A0_Bonoua_pendant_le_popocarnaval_09.jpg/500px-Concours_culinaire_%C3%A0_Bonoua_pendant_le_popocarnaval_09.jpg', rating: 4.7, price: '3500 FCFA', mapX: 15, mapY: 36 },
  { id: 13, name: 'Guide local Man', city: 'Man', category: 'Facilitateurs de voyages', description: 'Expert des cascades', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Cascade_in_Man_%2833403152205%29.jpg/500px-Cascade_in_Man_%2833403152205%29.jpg', rating: 5, price: '15000 FCFA/jour', mapX: 17, mapY: 33 },
  
  // Grand-Bassam
  { id: 14, name: 'Musée national du Costume', city: 'Grand-Bassam', category: 'Activités à découvrir', description: 'Histoire coloniale', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Brassage_Culturel.jpg/500px-Brassage_Culturel.jpg', rating: 4.5, price: '1500 FCFA', mapX: 54, mapY: 79 },
  { id: 15, name: 'Chez Ambroise', city: 'Grand-Bassam', category: 'Restauration', description: 'Fruits de mer frais', image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Poisson_in_Yamoussoukro_C%C3%B4te_d%27Ivoire.JPG/500px-Poisson_in_Yamoussoukro_C%C3%B4te_d%27Ivoire.JPG', rating: 4.8, price: '8000 FCFA', mapX: 56, mapY: 81 },
];

const categories: Category[] = ['Tout', 'Activités à découvrir', 'Hébergements', 'Restauration', 'Locations de véhicules', 'Facilitateurs de voyages'];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Activités à découvrir': return '#10b981'; // green
    case 'Hébergements': return '#3b82f6'; // blue
    case 'Restauration': return '#f59e0b'; // amber
    case 'Locations de véhicules': return '#8b5cf6'; // violet
    case 'Facilitateurs de voyages': return '#ec4899'; // pink
    default: return '#ef4444'; // red
  }
};

export function AroundMePage({ language, onBack, onNavigate, onOpenMenu }: AroundMePageProps) {
  const [searchQuery, setSearchQuery] = useState('Abidjan');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Tout');
  const [selectedItem, setSelectedItem] = useState<LocationItem | null>(null);
  
  // Find city coordinates
  const currentCity = cities.find(c => c.name.toLowerCase() === searchQuery.toLowerCase()) || cities[0];
  
  // Filter items by city and category
  const filteredItems = locationItems.filter(item => {
    const matchesCity = item.city.toLowerCase() === searchQuery.toLowerCase();
    const matchesCategory = selectedCategory === 'Tout' || item.category === selectedCategory;
    return matchesCity && matchesCategory;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-3 h-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl">{language === 'fr' ? 'Autour de moi' : 'Around me'}</h1>
          <button onClick={onOpenMenu} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={language === 'fr' ? 'Rechercher une ville (Abidjan, Man, Yamoussoukro...)' : 'Search a city...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-gray-800 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setSelectedItem(null);
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Google Maps Container */}
      <div className="flex-1 relative bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 overflow-hidden">
        {/* Google Maps Iframe */}
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3977.0!2d-3.875!3d5.345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xabcdef123456789!2sBoutique+Glamour+attitude!5e0!3m2!1sfr!2sci!4v1690000000000"
          width="100%" 
          height="100%" 
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        />

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-white rounded-xl p-4 shadow-lg z-[40]">
          <h3 className="text-xs font-semibold text-gray-700 mb-2">Légende</h3>
          <div className="space-y-2">
            {categories.filter(c => c !== 'Tout').map((category) => {
              const color = getCategoryColor(category);
              return (
                <div key={category} className="flex items-center gap-2">
                  <div style={{ backgroundColor: color }} className="w-3 h-3 rounded-full" />
                  <span className="text-xs text-gray-600">{category}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Item Popup */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-2xl overflow-hidden z-[40]"
            >
              <div className="flex gap-4 p-4">
                <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-orange-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    {selectedItem.rating}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-gray-800 mb-1 font-semibold">{selectedItem.name}</h3>
                  <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-600" />
                    {selectedItem.city}
                  </p>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-1">{selectedItem.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-600 font-semibold text-sm">{selectedItem.price}</span>
                    <button
                      onClick={() => onNavigate('booking-detail', { item: toBookable(selectedItem), fromPage: 'around-me' })}
                      className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-3 py-1.5 rounded-lg text-xs hover:shadow-lg transition-all active:scale-95"
                    >
                      Voir détails
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-2 right-2 bg-gray-100 p-1.5 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* List of items when category is selected (not "Tout") */}
      {selectedCategory !== 'Tout' && filteredItems.length > 0 && (
        <div className="bg-white border-t border-gray-200 px-6 py-4 max-h-64 overflow-y-auto">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            {filteredItems.length} résultat(s) à {searchQuery}
          </h3>
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedItem(item)}
                className="flex gap-3 bg-gray-50 rounded-xl p-3 cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-800 truncate">{item.name}</h4>
                  <div className="flex items-center gap-1 mb-1">
                    {renderStars(item.rating)}
                  </div>
                  <p className="text-xs text-orange-600 font-semibold">{item.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}