import { motion } from 'motion/react';
import { ArrowLeft, Search, MapPin, Star, Phone, MessageCircle, Menu } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';

interface GuidesPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

interface Guide {
  id: number;
  name: string;
  city: string;
  experience: number;
  rating: number;
  phone: string;
  image: string;
  specialties?: string[];
}

const guides: Guide[] = [
  {
    id: 1,
    name: 'Kouassi Jean',
    city: 'Man',
    experience: 8,
    rating: 4,
    phone: '07 58 21 44 90',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Abidjan_des_Lagune.jpg/500px-Abidjan_des_Lagune.jpg',
    specialties: ['Cascades', 'Montagnes', 'Culture Dan'],
  },
  {
    id: 2,
    name: 'Yao Marie',
    city: 'Abidjan',
    experience: 5,
    rating: 5,
    phone: '01 42 78 36 11',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/500px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
    specialties: ['Ville', 'Gastronomie', 'Nightlife'],
  },
  {
    id: 3,
    name: 'Koné Ibrahim',
    city: 'Yamoussoukro',
    experience: 12,
    rating: 5,
    phone: '05 77 33 21 08',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Coton_fil%C3%A9e_traditionnellement_01.JPG/500px-Coton_fil%C3%A9e_traditionnellement_01.JPG',
    specialties: ['Basilique', 'Histoire', 'Architecture'],
  },
  {
    id: 4,
    name: 'Adjoua Sylvie',
    city: 'Grand-Bassam',
    experience: 6,
    rating: 4,
    phone: '07 88 99 45 33',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Assinie_en_2025_03.jpg/500px-Assinie_en_2025_03.jpg',
    specialties: ['Patrimoine', 'Musées', 'Plages'],
  },
  {
    id: 5,
    name: 'Bamba Seydou',
    city: 'Bouaké',
    experience: 7,
    rating: 4,
    phone: '01 55 44 22 91',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/The_Dent_de_Man_mountain.jpg/500px-The_Dent_de_Man_mountain.jpg',
    specialties: ['Carnaval', 'Artisanat', 'Marché'],
  },
  {
    id: 6,
    name: 'Diallo Fatoumata',
    city: 'San Pedro',
    experience: 9,
    rating: 5,
    phone: '07 22 11 66 88',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg/500px-Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg',
    specialties: ['Parc Taï', 'Plages', 'Écotourisme'],
  },
  {
    id: 7,
    name: 'Traoré Amadou',
    city: 'Abidjan',
    experience: 10,
    rating: 5,
    phone: '05 99 33 77 44',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Comoe_bushbuck.jpg/500px-Comoe_bushbuck.jpg',
    specialties: ['Lagune', 'Culture', 'Shopping'],
  },
  {
    id: 8,
    name: 'Ouattara Awa',
    city: 'Man',
    experience: 4,
    rating: 4,
    phone: '01 66 88 99 22',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/500px_photo_%28120265387%29.jpeg/500px-500px_photo_%28120265387%29.jpeg',
    specialties: ['Trekking', 'Cascades', 'Villages'],
  },
];

const cities = ['Tout', 'Abidjan', 'Grand-Bassam', 'Yamoussoukro', 'Man', 'Bouaké', 'San Pedro'];

export function GuidesPage({ language, onBack, onNavigate, onOpenMenu }: GuidesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tout');

  // Filtrer par recherche et ville
  const filteredGuides = guides.filter(guide => {
    const matchesSearch = searchQuery === '' || 
      guide.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'Tout' || guide.city === selectedCity;

    // Si recherche active, elle écrase le filtre ville
    if (searchQuery !== '') {
      return matchesSearch;
    }
    
    return matchesCity;
  });

  const handleContact = (guide: Guide) => {
    const message = `Bonjour ${guide.name}, je suis intéressé(e) par vos services de guide touristique à ${guide.city}.`;
    const whatsappUrl = `https://wa.me/${guide.phone.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`;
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
            {language === 'fr' ? 'Trouver un guide' : 'Find a guide'}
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
          {filteredGuides.length} {language === 'fr' ? 'guide(s) trouvé(s)' : 'guide(s) found'}
          {searchQuery && ` pour "${searchQuery}"`}
          {!searchQuery && selectedCity !== 'Tout' && ` à ${selectedCity}`}
        </p>
      </div>

      {/* Guides List */}
      <div className="px-6 pb-6 space-y-4">
        {filteredGuides.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {language === 'fr' ? 'Aucun guide trouvé' : 'No guides found'}
            </p>
          </div>
        ) : (
          filteredGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleContact(guide)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Photo */}
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img
                    src={guide.image}
                    alt={guide.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg text-gray-800 mb-1">{guide.name}</h3>
                  
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-600" />
                    {guide.city}
                  </p>

                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'fr' ? 'Expérience' : 'Experience'}: {guide.experience} {language === 'fr' ? 'ans' : 'years'}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(guide.rating)}
                  </div>

                  {/* Specialties */}
                  {guide.specialties && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {guide.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Phone */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="font-mono">{guide.phone}</span>
                  </div>

                  {/* Contact Button */}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleContact(guide); }}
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
