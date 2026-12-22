import { motion, AnimatePresence } from 'motion/react';
import { X, Map, Compass, Calendar, PartyPopper, Flame, Phone, Wrench, Heart, Settings, HelpCircle, Shield, FileText, Camera } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface BurgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  language: 'fr' | 'en' | 'de' | 'es';
}

const menuSections = [
  {
    title: { fr: 'Découvrir', en: 'Discover', de: 'Entdecken', es: 'Descubrir' },
    items: [
      { icon: Map, labelFr: 'Destinations', labelEn: 'Destinations', labelDe: 'Ziele', labelEs: 'Destinos', page: 'destinations' },
      { icon: PartyPopper, labelFr: 'Festivals & événements', labelEn: 'Festivals & events', labelDe: 'Festivals', labelEs: 'Festivales', page: 'events' },
      { icon: Flame, labelFr: 'Maquis Étoilés', labelEn: 'Starred maquis', labelDe: 'Maquis', labelEs: 'Maquis', page: 'maquis' },
      { icon: Compass, labelFr: 'Expériences', labelEn: 'Experiences', labelDe: 'Erfahrungen', labelEs: 'Experiencias', page: 'experiences' },
      { icon: Calendar, labelFr: 'Itinéraires', labelEn: 'Itineraries', labelDe: 'Routen', labelEs: 'Itinerarios', page: 'itineraries' },
    ],
  },
  {
    title: { fr: 'Services', en: 'Services', de: 'Dienstleistungen', es: 'Servicios' },
    items: [
      { icon: Phone, labelFr: 'Réservation', labelEn: 'Booking', labelDe: 'Buchung', labelEs: 'Reserva', page: 'booking' },
      { icon: Wrench, labelFr: 'Outils pratiques', labelEn: 'Tools', labelDe: 'Werkzeuge', labelEs: 'Herramientas', page: 'tools' },
      { icon: Heart, labelFr: 'Mes favoris', labelEn: 'Favorites', labelDe: 'Favoriten', labelEs: 'Favoritos', page: 'profile' },
    ],
  },
  {
    title: { fr: 'Paramètres', en: 'Settings', de: 'Einstellungen', es: 'Configuración' },
    items: [
      { icon: Settings, labelFr: 'Paramètres', labelEn: 'Settings', labelDe: 'Einstellungen', labelEs: 'Configuración', page: 'settings' },
      { icon: HelpCircle, labelFr: 'Aide & Support', labelEn: 'Help & Support', labelDe: 'Hilfe & Support', labelEs: 'Ayuda & Soporte', page: 'help' },
      { icon: Shield, labelFr: 'Confidentialité', labelEn: 'Privacy', labelDe: 'Datenschutz', labelEs: 'Privacidad', page: 'privacy' },
      { icon: Camera, labelFr: 'Crédits photos', labelEn: 'Photo credits', labelDe: 'Bildnachweise', labelEs: 'Créditos de fotos', page: 'credits' },
      { icon: FileText, labelFr: 'Conditions d\'utilisation', labelEn: 'Terms', labelDe: 'Nutzungsbedingungen', labelEs: 'Términos', page: 'terms' },
    ],
  },
];

export function BurgerMenu({ isOpen, onClose, onNavigate, language }: BurgerMenuProps) {
  const handleNavigate = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-[#FF8C00] text-white p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl">Menu</h2>
                <button
                  onClick={onClose}
                  className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#FF8C00] text-lg">
                  JD
                </div>
                <div>
                  <p className="text-sm opacity-90">Bienvenue,</p>
                  <p className="text-lg">John Doe</p>
                </div>
              </div>
            </div>

            {/* Menu Sections */}
            <div className="p-6">
              {menuSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="mb-6">
                  <h3 className="text-sm text-gray-500 mb-3 uppercase tracking-wide">
                    {language === 'fr' ? section.title.fr : language === 'en' ? section.title.en : language === 'de' ? section.title.de : section.title.es}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item, itemIndex) => (
                      <motion.button
                        key={itemIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: sectionIndex * 0.1 + itemIndex * 0.05 }}
                        onClick={() => handleNavigate(item.page)}
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
                      >
                        <div className="bg-orange-50 p-2 rounded-lg group-hover:bg-orange-100 transition-colors">
                          <item.icon className="w-5 h-5 text-[#FF8C00]" />
                        </div>
                        <span className="text-gray-800 group-hover:text-[#FF8C00] transition-colors">
                          {language === 'fr' ? item.labelFr : language === 'en' ? item.labelEn : language === 'de' ? item.labelDe : item.labelEs}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="text-center text-sm text-gray-500">
                <BrandLogo className="mx-auto w-32" variant="color" />
                <p className="text-xs mt-1">Version 1.0.0</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
