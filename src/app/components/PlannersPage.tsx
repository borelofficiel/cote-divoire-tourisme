import { motion } from 'motion/react';
import { ArrowLeft, Search, MapPin, Star, Phone, MessageCircle, Menu, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';

interface PlannersPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

interface Planner {
  id: number;
  name: string;
  city: string;
  experience: number;
  rating: number;
  phone: string;
  image: string;
  services?: string[];
}

const planners: Planner[] = [
  {
    id: 1,
    name: 'Aurore Planner',
    city: 'Abidjan',
    experience: 6,
    rating: 4,
    phone: '05 33 91 28 44',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Abidjan_Skyline_-_1.jpg/500px-Abidjan_Skyline_-_1.jpg',
    services: ['Circuits personnalisés', 'Budget adapté', 'Conseils experts'],
  },
  {
    id: 2,
    name: 'Africa Trip Planner',
    city: 'Grand-Bassam',
    experience: 10,
    rating: 5,
    phone: '27 21 30 55 60',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bateau-bus_Sotra_sur_la_lagune.jpg/500px-Bateau-bus_Sotra_sur_la_lagune.jpg',
    services: ['Voyages culturels', 'Écotourisme', 'Itinéraires sur-mesure'],
  },
  {
    id: 3,
    name: 'CI Adventure Planning',
    city: 'Yamoussoukro',
    experience: 5,
    rating: 4,
    phone: '05 44 77 88 22',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Comoe_Bushbuck.jpg/500px-Comoe_Bushbuck.jpg',
    services: ['Aventure', 'Nature', 'Séjours thématiques'],
  },
  {
    id: 4,
    name: 'Sublime Trip Designer',
    city: 'Abidjan',
    experience: 8,
    rating: 5,
    phone: '01 88 99 33 55',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Abidjan_H%C3%B4tel_Ivoire.jpg/500px-Abidjan_H%C3%B4tel_Ivoire.jpg',
    services: ['Voyages de luxe', 'Business trips', 'Lune de miel'],
  },
  {
    id: 5,
    name: 'Discover Côte d\'Ivoire',
    city: 'Man',
    experience: 7,
    rating: 5,
    phone: '07 22 55 88 11',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/500px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
    services: ['Trekking', 'Montagnes', 'Cultures locales'],
  },
  {
    id: 6,
    name: 'Ebène Voyages Planning',
    city: 'Bouaké',
    experience: 4,
    rating: 4,
    phone: '05 66 33 99 44',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Mosqu%C3%A9e_Samory_Tour%C3%A9.JPG/500px-Mosqu%C3%A9e_Samory_Tour%C3%A9.JPG',
    services: ['Séjours courts', 'Week-end', 'Groupes'],
  },
  {
    id: 7,
    name: 'West Coast Planners',
    city: 'San Pedro',
    experience: 9,
    rating: 5,
    phone: '07 11 44 77 22',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a1/Embouchure_rivi%C3%A8re_N%C3%A9ro_Hotel_LA_FLOTTE.jpg',
    services: ['Plages', 'Parcs nationaux', 'Safari'],
  },
  {
    id: 8,
    name: 'Ivoir Travel Experts',
    city: 'Abidjan',
    experience: 11,
    rating: 5,
    phone: '01 99 22 66 88',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Abissa_2016_1.jpg/500px-Abissa_2016_1.jpg',
    services: ['Tout inclus', 'Multi-destinations', 'VIP'],
  },
];

const cities = ['Tout', 'Abidjan', 'Grand-Bassam', 'Yamoussoukro', 'Man', 'Bouaké', 'San Pedro'];

export function PlannersPage({ language, onBack, onNavigate, onOpenMenu }: PlannersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tout');

  // Filtrer par recherche et ville
  const filteredPlanners = planners.filter(planner => {
    const matchesSearch = searchQuery === '' || 
      planner.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'Tout' || planner.city === selectedCity;

    // Si recherche active, elle écrase le filtre ville
    if (searchQuery !== '') {
      return matchesSearch;
    }
    
    return matchesCity;
  });

  const handleContact = (planner: Planner) => {
    const message = `Bonjour, je suis intéressé(e) par vos services de planification de voyage.`;
    const whatsappUrl = `https://wa.me/${planner.phone.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl">
            {language === 'fr' ? 'Trouver un travel planner' : 'Find a travel planner'}
          </h1>
          <button
            onClick={onOpenMenu}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={language === 'fr' ? 'Rechercher par ville (ex: Abidjan, Yamoussoukro...)' : 'Search by city...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-gray-800 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* City Filter */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => {
                setSelectedCity(city);
                setSearchQuery(''); // Reset search when clicking filter
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                selectedCity === city && searchQuery === ''
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="px-6 py-4">
        <p className="text-sm text-gray-600">
          {filteredPlanners.length} {language === 'fr' ? 'planner(s) trouvé(s)' : 'planner(s) found'}
          {searchQuery && ` pour "${searchQuery}"`}
          {!searchQuery && selectedCity !== 'Tout' && ` à ${selectedCity}`}
        </p>
      </div>

      {/* Planners List */}
      <div className="px-6 pb-6 space-y-4">
        {filteredPlanners.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {language === 'fr' ? 'Aucun travel planner trouvé' : 'No travel planners found'}
            </p>
          </div>
        ) : (
          filteredPlanners.map((planner, index) => (
            <motion.div
              key={planner.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleContact(planner)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Photo */}
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img
                    src={planner.image}
                    alt={planner.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute -top-2 -right-2 bg-orange-600 p-2 rounded-full">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg text-gray-800 mb-1">{planner.name}</h3>
                  
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-600" />
                    {planner.city}
                  </p>

                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'fr' ? 'Expérience' : 'Experience'}: {planner.experience} {language === 'fr' ? 'ans' : 'years'}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(planner.rating)}
                  </div>

                  {/* Services */}
                  {planner.services && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {planner.services.map((service, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Phone */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="font-mono">{planner.phone}</span>
                  </div>

                  {/* Contact Button */}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleContact(planner); }}
                    className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {language === 'fr' ? 'Contacter' : 'Contact'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="trips" onNavigate={onNavigate} language={language} />
    </div>
  );
}
