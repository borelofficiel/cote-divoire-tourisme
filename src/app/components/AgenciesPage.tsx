import { motion } from 'motion/react';
import { ArrowLeft, Search, MapPin, Star, Phone, MessageCircle, Menu, Building2 } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';

interface AgenciesPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

interface Agency {
  id: number;
  name: string;
  city: string;
  experience: number;
  rating: number;
  phone: string;
  image: string;
  services?: string[];
}

const agencies: Agency[] = [
  {
    id: 1,
    name: 'Ivoire Voyages',
    city: 'Abidjan',
    experience: 15,
    rating: 4,
    phone: '20 21 22 23 24',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Abidjan_des_Lagune.jpg/500px-Abidjan_des_Lagune.jpg',
    services: ['Billets d\'avion', 'Circuits', 'Hôtels', 'Visa'],
  },
  {
    id: 2,
    name: 'Sublime Travel CI',
    city: 'Yamoussoukro',
    experience: 7,
    rating: 4,
    phone: '30 64 90 12 35',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bateau-bus_Sotra_sur_la_lagune.jpg/500px-Bateau-bus_Sotra_sur_la_lagune.jpg',
    services: ['Voyages organisés', 'Séjours tout inclus', 'Transferts'],
  },
  {
    id: 3,
    name: 'Afrique Découverte',
    city: 'Abidjan',
    experience: 12,
    rating: 5,
    phone: '01 45 67 89 12',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Comoe_bushbuck.jpg/500px-Comoe_bushbuck.jpg',
    services: ['Safari', 'Écotourisme', 'Groupes'],
  },
  {
    id: 4,
    name: 'Grand-Bassam Tours',
    city: 'Grand-Bassam',
    experience: 9,
    rating: 5,
    phone: '27 88 99 33 44',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/500px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
    services: ['Patrimoine', 'Plages', 'Culture'],
  },
  {
    id: 5,
    name: 'Lagunes Voyages',
    city: 'Abidjan',
    experience: 8,
    rating: 4,
    phone: '05 22 33 44 55',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Bateau_bus_sur_la_lagune_%C3%A9bri%C3%A9.JPG/500px-Bateau_bus_sur_la_lagune_%C3%A9bri%C3%A9.JPG',
    services: ['Croisières lagune', 'City tours', 'Événements'],
  },
  {
    id: 6,
    name: 'Man Évasion',
    city: 'Man',
    experience: 6,
    rating: 5,
    phone: '07 11 22 88 99',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/The_Dent_de_Man_mountain.jpg/500px-The_Dent_de_Man_mountain.jpg',
    services: ['Cascades', 'Trekking', 'Hébergement'],
  },
  {
    id: 7,
    name: 'Bouaké Express',
    city: 'Bouaké',
    experience: 5,
    rating: 4,
    phone: '31 55 66 77 88',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/March%C3%A9_de_Treichville_3.jpg/500px-March%C3%A9_de_Treichville_3.jpg',
    services: ['Transport', 'Hébergement', 'Carnaval'],
  },
  {
    id: 8,
    name: 'San Pedro Seaside',
    city: 'San Pedro',
    experience: 10,
    rating: 5,
    phone: '34 77 88 99 11',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Plage_%C3%A0_San-P%C3%A9dro_en_2024_01.jpg/500px-Plage_%C3%A0_San-P%C3%A9dro_en_2024_01.jpg',
    services: ['Plages', 'Parc Taï', 'Pêche'],
  },
  {
    id: 9,
    name: 'CI Prestige Travel',
    city: 'Abidjan',
    experience: 14,
    rating: 5,
    phone: '01 99 88 77 66',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Abidjan_H%C3%B4tel_Ivoire.jpg/500px-Abidjan_H%C3%B4tel_Ivoire.jpg',
    services: ['Luxe', 'Business', 'VIP'],
  },
  {
    id: 10,
    name: 'Horizon Voyages',
    city: 'Yamoussoukro',
    experience: 11,
    rating: 4,
    phone: '30 22 33 55 77',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Abidjan_Skyline_-_1.jpg/500px-Abidjan_Skyline_-_1.jpg',
    services: ['Basilique', 'Lac aux caïmans', 'Visites guidées'],
  },
];

const cities = ['Tout', 'Abidjan', 'Grand-Bassam', 'Yamoussoukro', 'Man', 'Bouaké', 'San Pedro'];

export function AgenciesPage({ language, onBack, onNavigate, onOpenMenu }: AgenciesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Tout');

  // Filtrer par recherche et ville
  const filteredAgencies = agencies.filter(agency => {
    const matchesSearch = searchQuery === '' || 
      agency.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'Tout' || agency.city === selectedCity;

    // Si recherche active, elle écrase le filtre ville
    if (searchQuery !== '') {
      return matchesSearch;
    }
    
    return matchesCity;
  });

  const handleContact = (agency: Agency) => {
    const message = `Bonjour, je suis intéressé(e) par vos services d'agence de voyage.`;
    const whatsappUrl = `https://wa.me/${agency.phone.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`;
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
            {language === 'fr' ? 'Trouver une agence de voyage' : 'Find a travel agency'}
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
          {filteredAgencies.length} {language === 'fr' ? 'agence(s) trouvée(s)' : 'agency/agencies found'}
          {searchQuery && ` pour "${searchQuery}"`}
          {!searchQuery && selectedCity !== 'Tout' && ` à ${selectedCity}`}
        </p>
      </div>

      {/* Agencies List */}
      <div className="px-6 pb-6 space-y-4">
        {filteredAgencies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {language === 'fr' ? 'Aucune agence trouvée' : 'No agencies found'}
            </p>
          </div>
        ) : (
          filteredAgencies.map((agency, index) => (
            <motion.div
              key={agency.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleContact(agency)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Photo */}
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img
                    src={agency.image}
                    alt={agency.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute -top-2 -right-2 bg-orange-600 p-2 rounded-full">
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg text-gray-800 mb-1">{agency.name}</h3>
                  
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-600" />
                    {agency.city}
                  </p>

                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'fr' ? 'Expérience' : 'Experience'}: {agency.experience} {language === 'fr' ? 'ans' : 'years'}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(agency.rating)}
                  </div>

                  {/* Services */}
                  {agency.services && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {agency.services.map((service, idx) => (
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
                    <span className="font-mono">{agency.phone}</span>
                  </div>

                  {/* Contact Button */}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleContact(agency); }}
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
