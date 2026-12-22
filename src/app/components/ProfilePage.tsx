import { motion } from 'motion/react';
import { ArrowLeft, Heart, Calendar, MapPin, Settings, LogOut, Bell, Globe, CreditCard, Menu } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface ProfilePageProps {
  language: 'fr' | 'en' | 'de' | 'es';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

const userStats = [
  { label: 'Destinations visitées', value: '12', icon: MapPin, color: 'from-orange-500 to-orange-600' },
  { label: 'Favoris', value: '24', icon: Heart, color: 'from-red-500 to-red-600' },
  { label: 'Voyages planifiés', value: '3', icon: Calendar, color: 'from-orange-600 to-red-500' },
];

const favorites = [
  {
    id: 1,
    name: 'Assinie',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Assinie_en_2025_03.jpg/500px-Assinie_en_2025_03.jpg',
  },
  {
    id: 2,
    name: 'Grand-Bassam',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Historic_town_of_Grand-Bassam_24092023_009.jpg/500px-Historic_town_of_Grand-Bassam_24092023_009.jpg',
  },
  {
    id: 3,
    name: 'Yamoussoukro',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg/500px-Notre-Dame-de-la-Paix_de_Yamoussoukro_2.jpg',
  },
];

const upcomingTrips = [
  {
    id: 1,
    destination: 'Assinie',
    dates: '15 - 18 Fév 2026',
    status: 'Confirmé',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Assinie_en_2025_01.jpg/500px-Assinie_en_2025_01.jpg',
  },
  {
    id: 2,
    destination: 'Man - Circuit Ouest',
    dates: '20 - 27 Mars 2026',
    status: 'En planification',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Centropus_Nationalpark_Tai.jpg/500px-Centropus_Nationalpark_Tai.jpg',
  },
];

const menuItems = [
  { icon: Bell, labelFr: 'Notifications', labelEn: 'Notifications', labelAr: 'إشعارات', page: 'settings' },
  { icon: Globe, labelFr: 'Langue', labelEn: 'Language', labelAr: 'لغة', page: 'settings' },
  { icon: CreditCard, labelFr: 'Paiements', labelEn: 'Payments', labelAr: 'المدفوعات', page: 'virtual-card' },
  { icon: Settings, labelFr: 'Paramètres', labelEn: 'Settings', labelAr: 'إعدادات', page: 'settings' },
];

export function ProfilePage({ language, onBack, onNavigate, onOpenMenu }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Profile */}
      <div className="bg-[#FF8C00] text-white px-6 pt-6 pb-20">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-orange-600"
          >
            JD
          </motion.div>
          <h1 className="text-2xl mb-1">John Doe</h1>
          <p className="text-white/80 text-sm">john.doe@email.com</p>
        </div>
      </div>

      {/* Stats Cards - Overlapping header */}
      <div className="px-6 -mt-12 mb-6">
        <div className="grid grid-cols-3 gap-3">
          {userStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-lg text-center"
            >
              <div className={`bg-gradient-to-br ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl text-gray-800 mb-1">{stat.value}</div>
              <div className="text-xs text-gray-600 leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="px-6">
        {/* Upcoming Trips */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-gray-800">Mes voyages</h2>
            <button onClick={() => onNavigate('itineraries')} className="text-orange-600 text-sm">Voir tout</button>
          </div>

          <div className="space-y-3">
            {upcomingTrips.map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                onClick={() => onNavigate('itineraries')}
                className="bg-white rounded-2xl overflow-hidden shadow-md flex cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="w-24 h-24 flex-shrink-0">
                  <img
                    src={trip.image}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 p-4">
                  <h3 className="text-gray-800 mb-1">{trip.destination}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{trip.dates}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    trip.status === 'Confirmé'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}>
                    {trip.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-gray-800">Mes favoris</h2>
            <button onClick={() => onNavigate('destinations')} className="text-orange-600 text-sm">Voir tout</button>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {favorites.map((favorite, index) => (
              <motion.div
                key={favorite.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                onClick={() => onNavigate('destinations')}
                className="flex-shrink-0 w-32 cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden h-32 mb-2">
                  <img
                    src={favorite.image}
                    alt={favorite.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2">
                    <p className="text-white text-sm">{favorite.name}</p>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6">
          {menuItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              onClick={() => onNavigate(item.page)}
              className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="bg-gray-100 p-2 rounded-lg">
                <item.icon className="w-5 h-5 text-gray-600" />
              </div>
              <span className="flex-1 text-left text-gray-800">
                {language === 'fr' ? item.labelFr : language === 'en' ? item.labelEn : item.labelAr}
              </span>
              <span className="text-gray-400">›</span>
            </motion.button>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            if (confirm(language === 'fr' ? 'Voulez-vous vous déconnecter ?' : 'Do you want to log out?')) onNavigate('home');
          }}
          className="w-full bg-white border border-red-200 text-red-600 rounded-2xl p-4 flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>{language === 'fr' ? 'Déconnexion' : language === 'en' ? 'Logout' : 'تسجيل خروج'}</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="profile" onNavigate={onNavigate} language={language} />
    </div>
  );
}