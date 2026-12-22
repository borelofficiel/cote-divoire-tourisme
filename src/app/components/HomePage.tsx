import { motion } from 'motion/react';
import { Map, Compass, MapPin, Users, BookOpen, Plus, Settings, Menu, ChevronDown, Star } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { BrandLogo } from './BrandLogo';
import { useState, useEffect } from 'react';
import { CITIES, FESTIVALS, MAQUIS, getCity } from '../data/catalog';
import { photo } from '../data/photos';

interface HomePageProps {
  language: 'fr' | 'en' | 'ar';
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
  onLanguageChange: (language: 'fr' | 'en' | 'ar') => void;
}

const content = {
  fr: {
    greeting: 'Bienvenue en Côte d\'Ivoire',
    hero1: 'Laissez-vous sublimer à chaque étape de votre voyage',
    hero2: 'Bienvenue en Côte d\'Ivoire, terre de diversité et de merveilles',
    explore: 'Explorer les destinations →',
    services: 'Services',
    events: 'Festivals en Côte d’Ivoire – Le cœur battant de notre art de vivre',
    destinations: 'Destinations populaires',
    maquis: 'Maquis Étoilés – A la découverte de la gastronomie ivoirienne ',
  },
  en: {
    greeting: 'Welcome to Ivory Coast',
    hero1: 'Let yourself be amazed at every step of your journey',
    hero2: 'Welcome to Ivory Coast, land of diversity and wonders',
    explore: 'Explore destinations →',
    services: 'Services',
    events: 'Must-see events',
    destinations: 'Popular destinations',
    maquis: 'Maquis Étoilés – A la découverte de la gastronomie ivoirienne ',
  },
  ar: {
    greeting: 'مرحبا بكم في ساحل العاج',
    hero1: 'دع نفسك تندهش في كل خطوة من رحلتك',
    hero2: 'مرحبا بك في ساحل العاج ، أرض التنوع والعجائب',
    explore: 'استكشف الوجهات →',
    services: 'خدمات',
    events: 'أحداث لا بد من مشاهدتها',
    destinations: 'الوجهات الشعبية',
    maquis: 'المطاعم المميزة',
  },
};

const carouselImages = [
  {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg/960px-Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg',
    title: 'Basilique Notre-Dame de la Paix',
    location: 'Yamoussoukro',
  },
  {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Assinie_en_2025_03.jpg/960px-Assinie_en_2025_03.jpg',
    title: 'Plage d\'Assinie',
    location: 'Assinie',
  },
  {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Les_cascades_de_Man.jpg/960px-Les_cascades_de_Man.jpg',
    title: 'Cascades de Man',
    location: 'Man',
  },
  {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/960px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
    title: 'Quartier colonial',
    location: 'Grand-Bassam',
  },
];

const services = [
  {
    icon: Map,
    labelFr: 'Explorer les destinations',
    labelEn: 'Explore destinations',
    labelAr: 'استكشف الوجهات',
    page: 'explore',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
  {
    icon: Compass,
    labelFr: 'Trouver autour de moi',
    labelEn: 'Find around me',
    labelAr: 'ابحث حولي',
    page: 'around-me',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
  {
    icon: MapPin,
    labelFr: 'Trouver un travel planner',
    labelEn: 'Find a travel planner',
    labelAr: 'ابحث عن مخطط رحلات',
    page: 'planners',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
  {
    icon: BookOpen,
    labelFr: 'Trouver un guide',
    labelEn: 'Find a guide',
    labelAr: 'ابحث عن دليل',
    page: 'guides',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
  {
    icon: Users,
    labelFr: 'Agence de voyage',
    labelEn: 'Travel agency',
    labelAr: 'وكالة سفر',
    page: 'agencies',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
  {
    icon: Plus,
    labelFr: 'Créer mon itinéraire',
    labelEn: 'Create my itinerary',
    labelAr: 'إنشاء مسار رحلتي',
    page: 'itineraries',
    gradient: 'from-[#FF8C00] to-[#FF8C00]',
  },
];

// Données issues du catalogue commun (mêmes noms, villes et dates que le reste de l'app)
const festivals = FESTIVALS.map(f => ({
  id: f.id,
  name: f.name,
  location: f.city,
  description: f.description,
  image: f.image,
  month: f.month ?? '',
  date: f.date ?? '',
}));

const destinations = ['Abidjan', 'Assinie', 'Grand-Bassam', 'Yamoussoukro', 'Man', 'Korhogo', 'San-Pédro', 'Taï', 'Sassandra', 'Bondoukou']
  .map(name => getCity(name)!)
  .map(c => ({ id: c.name, name: c.name, description: c.tagline, image: c.image }));

const maquis = [...MAQUIS]
  .filter(m => (m.stars ?? 0) >= 2)
  .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0) || b.rating - a.rating)
  .slice(0, 10)
  .map(m => ({
    id: m.id,
    name: m.name,
    location: m.city === 'Abidjan' ? m.address : m.city,
    stars: m.stars ?? 1,
    rating: m.rating,
    speciality: m.features.slice(0, 2).join(', '),
    image: m.image,
    city: m.city,
  }));

const languages = [
  { code: 'fr' as const, name: 'Français', flag: '🇫🇷' },
  { code: 'en' as const, name: 'English', flag: '🇬🇧' },
  { code: 'ar' as const, name: 'العربية', flag: '🇸🇦' },
];

export function HomePage({ language, onNavigate, onOpenMenu, onLanguageChange }: HomePageProps) {
  const t = content[language];
  const [currentSlide, setCurrentSlide] = useState(0);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [festivalSlides, setFestivalSlides] = useState<{ [key: string]: number }>({});

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance festival carousels (10 seconds)
  useEffect(() => {
    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    const timer = setInterval(() => {
      setFestivalSlides((prev) => {
        const newSlides: { [key: string]: number } = {};
        months.forEach((month) => {
          const monthFestivals = festivals.filter(f => f.month === month);
          if (monthFestivals.length > 0) {
            const currentIndex = prev[month] || 0;
            newSlides[month] = (currentIndex + 1) % monthFestivals.length;
          }
        });
        return newSlides;
      });
    }, 10000); // 10 secondes
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#FF8C00] px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={onOpenMenu}
            aria-label="Menu"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white/20 text-white hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0 text-center">
            <h1><BrandLogo className="mx-auto w-40" /></h1>
            <p className="mt-0.5 text-xs font-medium text-white">{t.greeting}</p>
          </div>
          <button
            onClick={() => onNavigate('settings')}
            aria-label={language === 'fr' ? 'Paramètres' : language === 'en' ? 'Settings' : 'الإعدادات'}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white/20 text-white hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Settings className="w-5 h-5" />
          </button>
          {languageDropdownOpen && (
            <div className="absolute right-6 top-14 bg-white shadow-lg rounded-md z-50">
              <div className="p-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onLanguageChange(lang.code);
                      setLanguageDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                      lang.code === language ? 'font-bold' : ''
                    }`}
                  >
                    {lang.flag} {lang.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hero Carousel */}
      <div className="relative h-80 overflow-hidden">
        {carouselImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: index === currentSlide ? 1 : 0 }}
                transition={{ delay: 0.2 }}
                className="text-white text-2xl mb-2"
              >
                {index === 0 ? t.hero1 : t.hero2}
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: index === currentSlide ? 1 : 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/90 text-sm mb-4"
              >
                {image.title} • {image.location}
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: index === currentSlide ? 1 : 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => onNavigate('explore')}
                className="bg-[#FF8C00] hover:bg-[#FF8C00]/90 text-white px-6 py-3 rounded-xl mx-auto w-full max-w-xs hover:shadow-lg transition-all active:scale-95"
              >
                {t.explore}
              </motion.button>
            </div>
          </motion.div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-2 z-10">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* Services Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl text-gray-800 mb-4">{t.services}</h2>
          <div className="flex flex-col gap-3">
            {/* First row - 3 buttons */}
            <div className="grid grid-cols-3 gap-3">
              {services.slice(0, 3).map((service, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                  onClick={() => onNavigate(service.page)}
                  className="bg-white rounded-xl p-3 shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <div className={`bg-gradient-to-br ${service.gradient} w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-800 text-center leading-tight">
                    {language === 'fr' ? service.labelFr : language === 'en' ? service.labelEn : service.labelAr}
                  </p>
                </motion.button>
              ))}
            </div>
            {/* Second row - 3 buttons */}
            <div className="grid grid-cols-3 gap-3">
              {services.slice(3, 6).map((service, index) => (
                <motion.button
                  key={index + 3}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  onClick={() => onNavigate(service.page)}
                  className="bg-white rounded-xl p-3 shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <div className={`bg-gradient-to-br ${service.gradient} w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <service.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-800 text-center leading-tight">
                    {language === 'fr' ? service.labelFr : language === 'en' ? service.labelEn : service.labelAr}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Les trois univers : Destinations, Festivals, Maquis */}
        <section className="grid grid-cols-2 gap-3">
          {[
            { page: 'destinations', title: 'Destinations', sub: `${CITIES.length} villes`, img: photo('dentMan', 960), span: 'col-span-2 h-40' },
            { page: 'events', title: 'Festivals', sub: `${FESTIVALS.length} rendez-vous`, img: photo('abissa', 500), span: 'h-36' },
            { page: 'maquis', title: 'Maquis Étoilés', sub: `${MAQUIS.length} adresses`, img: photo('grillNight', 500), span: 'h-36' },
          ].map(tile => (
            <button
              key={tile.page}
              onClick={() => onNavigate(tile.page)}
              className={`group relative overflow-hidden rounded-2xl text-left text-white shadow-md ${tile.span}`}
            >
              <img src={tile.img} alt={tile.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#C25E00]/90 via-[#FF8C00]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85">{tile.sub}</p>
                <p className="text-xl leading-tight">{tile.title} →</p>
              </div>
            </button>
          ))}
        </section>

        {/* Events Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl text-gray-800">{t.events}</h2>
            <button onClick={() => onNavigate('events')} className="text-[#FF8C00] text-sm">Voir tout</button>
          </div>

          {/* Description des Festivals */}
          <p className="text-sm text-gray-600 mb-4">
            {language === 'fr' 
              ? 'Festivals en Côte d\'Ivoire – Le cœur battant de notre art de vivre. De la gastronomie aux traditions, en passant par la musique et les fêtes populaires, les festivals révèlent toute la richesse et la diversité du style de vie ivoirien. Vivez l\'émotion, Découvrez les festivals. Découvrez la Côte d\'Ivoire.'
              : language === 'en'
              ? 'Festivals in Ivory Coast – The beating heart of our way of life. From gastronomy to traditions, music and popular celebrations, festivals reveal the richness and diversity of the Ivorian lifestyle. Live the emotion, Discover the festivals. Discover Ivory Coast.'
              : 'المهرجانات في ساحل العاج - قلب طريقة حياتنا النابض. من فن الطهي إلى التقاليد، مروراً بالموسيقى والاحتفالات الشعبية، تكشف المهرجانات عن ثراء وتنوع نمط الحياة الإيفواري. عش العاطفة، اكتشف المهرجانات. اكتشف ساحل العاج.'
            }
          </p>

          {/* Festivals organisés par mois */}
          <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            {['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'].map((month, monthIndex) => {
              const monthFestivals = festivals.filter(f => f.month === month);
              if (monthFestivals.length === 0) return null;
              
              const currentSlideIndex = festivalSlides[month] || 0;
              const currentFestival = monthFestivals[currentSlideIndex];
              
              return (
                <motion.div
                  key={month}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + monthIndex * 0.05 }}
                  className="flex-shrink-0"
                >
                  {/* Nom du mois */}
                  <h3 className="text-lg font-semibold text-[#FF8C00] mb-3">{month}</h3>
                  
                  {/* Carte du mois avec carrousel */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate('events')}
                    onKeyDown={(e) => { if (e.key === 'Enter') onNavigate('events'); }}
                    className="w-72 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
                  >
                    <div className="relative h-40">
                      {/* Images des festivals qui défilent */}
                      {monthFestivals.map((festival, index) => (
                        <motion.img
                          key={festival.id}
                          src={festival.image}
                          alt={festival.name}
                          className="absolute inset-0 w-full h-full object-cover"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: index === currentSlideIndex ? 1 : 0 }}
                          transition={{ duration: 0.5 }}
                        />
                      ))}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Date du festival en haut à gauche */}
                      <div className="absolute top-3 left-3 bg-[#FF8C00]/90 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-lg font-semibold shadow-md">
                        {currentFestival.date}
                      </div>
                      
                      {/* Indicateurs de slides */}
                      {monthFestivals.length > 1 && (
                        <div className="absolute top-3 right-3 flex gap-1">
                          {monthFestivals.map((_, index) => (
                            <div
                              key={index}
                              className={`w-1.5 h-1.5 rounded-full transition-all ${
                                index === currentSlideIndex ? 'bg-white w-3' : 'bg-white/50'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-gray-800 mb-1">{currentFestival.name}</h3>
                      <p className="text-sm text-[#FF8C00] mb-2 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {currentFestival.location}
                      </p>
                      <p className="text-sm text-gray-600">{currentFestival.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Destinations Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl text-gray-800">{t.destinations}</h2>
            <button 
              onClick={() => onNavigate('destinations')}
              className="text-[#FF8C00] text-sm"
            >
              Voir tout
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + index * 0.05 }}
                onClick={() => onNavigate('destinations', { city: destination.name })}
                className="flex-shrink-0 w-64 relative rounded-2xl overflow-hidden h-48 cursor-pointer hover:scale-105 transition-transform shadow-md hover:shadow-xl"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white text-lg mb-1">{destination.name}</h3>
                  <p className="text-white/80 text-sm">{destination.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Maquis Étoilés Section - Après Événements et Destinations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl text-gray-800">{t.maquis}</h2>
            <button onClick={() => onNavigate('maquis')} className="text-[#FF8C00] text-sm">Voir tout</button>
          </div>
          
          {/* Description des Maquis Étoilés */}
          <p className="text-sm text-gray-600 mb-4">
            {language === 'fr' 
              ? `Le maquis est le lieu emblématique de découverte de la gastronomie ivoirienne. Qu'il soit installé dans un espace clos ou, le plus souvent, en plein air, il incarne la convivialité, le partage et l'art de vivre local.
Les Maquis Étoilés sont une sélection des meilleurs établissements de Côte d'Ivoire, distingués pour la qualité de leurs plats, leur hygiène, leur accueil et leur professionnalisme.`
              : language === 'en'
              ? 'Starred Maquis are a selection of the best maquis in Côte d\'Ivoire, recognized for their service quality, hygiene, hospitality and professionalism.'
              : 'المطاعم المميزة هي مجموعة مختارة من أفضل المطاعم في ساحل العاج، معترف بها لجودة خدماتها والنظافة والضيافة والاحترافية.'
            }
          </p>

          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            {maquis.map((maqui, index) => (
              <motion.div
                key={maqui.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75 + index * 0.05 }}
                onClick={() => onNavigate('maquis')}
                className="flex-shrink-0 w-72 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative h-40">
                  <img
                    src={maqui.image}
                    alt={maqui.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Étoile jaune claire avec note à gauche de l'image */}
                  <div className="absolute top-3 left-3 bg-yellow-300/90 backdrop-blur-sm text-gray-800 text-xs px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
                    <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                    <span className="font-bold">{maqui.rating}</span>
                  </div>
                  
                  {/* Étoiles oranges à droite de l'image */}
                  <div className="absolute top-3 right-3 bg-[#FF8C00] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    {Array.from({ length: maqui.stars }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-white" />
                    ))}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-gray-800 mb-1">{maqui.name}</h3>
                  <p className="text-sm text-[#FF8C00] mb-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {maqui.location}
                  </p>
                  <p className="text-sm text-gray-600">{maqui.speciality}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
