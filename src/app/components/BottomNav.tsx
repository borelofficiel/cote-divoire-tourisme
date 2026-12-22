import { Home, CreditCard, Calendar, User } from 'lucide-react';

interface BottomNavProps {
  active: 'home' | 'card' | 'trips' | 'profile';
  onNavigate: (page: string) => void;
  language: 'fr' | 'en' | 'de' | 'es' | 'ar';
}

const navItems = {
  home: {
    icon: Home,
    labelFr: 'Accueil',
    labelEn: 'Home',
    labelAr: 'الرئيسية',
    labelDe: 'Start',
    labelEs: 'Inicio',
    page: 'home',
  },
  card: {
    icon: CreditCard,
    labelFr: 'Carte',
    labelEn: 'Card',
    labelAr: 'بطاقة',
    labelDe: 'Karte',
    labelEs: 'Tarjeta',
    page: 'virtual-card',
  },
  trips: {
    icon: Calendar,
    labelFr: 'Voyage',
    labelEn: 'Trips',
    labelAr: 'رحلات',
    labelDe: 'Reisen',
    labelEs: 'Viajes',
    page: 'itineraries',
  },
  profile: {
    icon: User,
    labelFr: 'Profil',
    labelEn: 'Profile',
    labelAr: 'حساب',
    labelDe: 'Profil',
    labelEs: 'Perfil',
    page: 'profile',
  },
};

export function BottomNav({ active, onNavigate, language }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 max-w-lg mx-auto z-50">
      <div className="flex justify-around items-center">
        {Object.entries(navItems).map(([key, item]) => {
          const isActive = active === key;
          const Icon = item.icon;
          const label = { fr: item.labelFr, en: item.labelEn, de: item.labelDe, es: item.labelEs, ar: item.labelAr }[language];

          return (
            <button
              key={key}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(item.page)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-[#FF8C00]' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}