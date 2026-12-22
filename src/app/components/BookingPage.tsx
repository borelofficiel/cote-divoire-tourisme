import { motion } from 'motion/react';
import { ArrowLeft, Hotel, Car, User as UserIcon, Calendar as CalendarIcon, MapPin, Menu } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { toBookable } from '../lib/bookable';

interface BookingPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

const bookingCategories = [
  {
    id: 'hotels',
    icon: Hotel,
    nameFr: 'Hébergements',
    nameEn: 'Accommodations',
    nameAr: 'الإقامة',
    color: 'from-orange-500 to-orange-600',
  },
  {
    id: 'transport',
    icon: Car,
    nameFr: 'Transport',
    nameEn: 'Transport',
    nameAr: 'النقل',
    color: 'from-red-500 to-red-600',
  },
  {
    id: 'guides',
    icon: UserIcon,
    nameFr: 'Guides locaux',
    nameEn: 'Local Guides',
    nameAr: 'أدلة محلية',
    color: 'from-orange-600 to-red-500',
  },
  {
    id: 'activities',
    icon: CalendarIcon,
    nameFr: 'Activités',
    nameEn: 'Activities',
    nameAr: 'أنشطة',
    color: 'from-red-600 to-orange-500',
  },
];

const hotels = [
  {
    id: 1,
    name: 'Hôtel Ivoire',
    location: 'Abidjan - Cocody',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Abidjan_H%C3%B4tel_Ivoire.jpg/500px-Abidjan_H%C3%B4tel_Ivoire.jpg',
    rating: 4.8,
    price: '65,000 CFA',
    amenities: ['Piscine', 'Restaurant', 'Wifi'],
    certified: true,
  },
  {
    id: 2,
    name: 'Ecolodge Nature',
    location: 'Assinie',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Centropus_Nationalpark_Tai.jpg/500px-Centropus_Nationalpark_Tai.jpg',
    rating: 4.6,
    price: '45,000 CFA',
    amenities: ['Plage privée', 'Spa', 'Eco-friendly'],
    certified: true,
  },
  {
    id: 3,
    name: 'Résidence Grand-Bassam',
    location: 'Grand-Bassam',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/500px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
    rating: 4.7,
    price: '38,000 CFA',
    amenities: ['Vue mer', 'Petit déjeuner', 'Parking'],
    certified: true,
  },
];

const guides = [
  {
    id: 1,
    name: 'Kouadio Yao',
    specialty: 'Culture & Histoire',
    languages: ['Français', 'Anglais', 'Baoulé'],
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Historic_town_of_Grand-Bassam_24092023_001.jpg/500px-Historic_town_of_Grand-Bassam_24092023_001.jpg',
    rating: 4.9,
    price: '25,000 CFA/jour',
    experience: '8 ans',
  },
  {
    id: 2,
    name: 'Aminata Touré',
    specialty: 'Nature & Randonnée',
    languages: ['Français', 'Anglais'],
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Bambou_-_for%C3%AAt_du_banco.JPG/500px-Bambou_-_for%C3%AAt_du_banco.JPG',
    rating: 4.8,
    price: '30,000 CFA/jour',
    experience: '5 ans',
  },
];

export function BookingPage({ language, onBack, onNavigate, onOpenMenu }: BookingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('hotels');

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
              {language === 'fr' ? 'Réservation' : language === 'en' ? 'Booking' : 'حجز'}
            </h1>
            <p className="text-white/80 text-sm">
              {language === 'fr' ? 'Services officiels certifiés' : language === 'en' ? 'Certified official services' : 'خدمات رسمية معتمدة'}
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-4 gap-2">
          {bookingCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                selectedCategory === category.id
                  ? 'bg-white text-orange-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <category.icon className="w-5 h-5" />
              <span className="text-xs text-center leading-tight">
                {language === 'fr' ? category.nameFr : language === 'en' ? category.nameEn : category.nameAr}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {selectedCategory === 'hotels' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl text-gray-800">
                {language === 'fr' ? 'Hébergements disponibles' : language === 'en' ? 'Available accommodations' : 'أماكن الإقامة المتاحة'}
              </h2>
              <span className="text-sm text-gray-600">{hotels.length} résultats</span>
            </div>

            <div className="space-y-4">
              {hotels.map((hotel, index) => (
                <motion.div
                  key={hotel.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
                >
                  <div className="relative h-48">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                    {hotel.certified && (
                      <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                        ✓ Certifié
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg text-gray-800 mb-1">{hotel.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{hotel.location}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-600">⭐ {hotel.rating}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {hotel.amenities.map((amenity, idx) => (
                        <span key={idx} className="bg-orange-50 text-orange-700 px-2 py-1 rounded-full text-xs">
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500">À partir de</p>
                        <p className="text-lg text-gray-800">{hotel.price}</p>
                        <p className="text-xs text-gray-500">par nuit</p>
                      </div>
                      <button
                        onClick={() => onNavigate('booking-detail', { item: toBookable(hotel), fromPage: 'booking' })}
                        className="bg-[#FF8C00] text-white px-6 py-3 rounded-full hover:shadow-lg transition-all"
                      >
                        {language === 'fr' ? 'Réserver' : language === 'en' ? 'Book' : 'احجز'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {selectedCategory === 'guides' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl text-gray-800">
                {language === 'fr' ? 'Guides certifiés' : language === 'en' ? 'Certified guides' : 'أدلة معتمدة'}
              </h2>
              <span className="text-sm text-gray-600">{guides.length} guides</span>
            </div>

            <div className="space-y-4">
              {guides.map((guide, index) => (
                <motion.div
                  key={guide.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-2xl flex-shrink-0">
                      {guide.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg text-gray-800">{guide.name}</h3>
                          <p className="text-sm text-orange-600">{guide.specialty}</p>
                        </div>
                        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                          ⭐ {guide.rating}
                        </span>
                      </div>

                      <div className="mb-3">
                        <p className="text-xs text-gray-500 mb-1">Langues:</p>
                        <div className="flex flex-wrap gap-1">
                          {guide.languages.map((lang, idx) => (
                            <span key={idx} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs">
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500">Expérience: {guide.experience}</p>
                          <p className="text-sm text-gray-800">{guide.price}</p>
                        </div>
                        <button onClick={() => onNavigate('guides')} className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-700 transition-colors">
                          {language === 'fr' ? 'Contacter' : language === 'en' ? 'Contact' : 'اتصل'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {(selectedCategory === 'transport' || selectedCategory === 'activities') && (
          <div className="text-center py-12">
            <div className="bg-gradient-to-br from-orange-100 to-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              {selectedCategory === 'transport' ? (
                <Car className="w-10 h-10 text-orange-600" />
              ) : (
                <CalendarIcon className="w-10 h-10 text-red-600" />
              )}
            </div>
            <h3 className="text-lg text-gray-800 mb-2">
              {language === 'fr' ? 'Bientôt disponible' : language === 'en' ? 'Coming soon' : 'قريبا'}
            </h3>
            <p className="text-gray-600 text-sm">
              {language === 'fr' 
                ? 'Nous ajoutons de nouveaux services réguli��rement' 
                : language === 'en' 
                ? 'We regularly add new services' 
                : 'نضيف خدمات جديدة بانتظام'}
            </p>
          </div>
        )}
      </div>

      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}