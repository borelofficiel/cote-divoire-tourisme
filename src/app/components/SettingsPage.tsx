import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Menu, ChevronDown, Check, Globe, Bell, Moon, Volume2, Shield, Smartphone } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { useState } from 'react';

interface SettingsPageProps {
  language: 'fr' | 'en' | 'de' | 'es';
  onBack: () => void;
  onNavigate: (page: string) => void;
  onOpenMenu: () => void;
  onLanguageChange: (language: 'fr' | 'en' | 'de' | 'es') => void;
}

interface LanguageOption {
  code: 'fr' | 'en' | 'de' | 'es';
  name: string;
}

const languages: LanguageOption[] = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
];

const settingsSections = [
  {
    titleFr: 'Général',
    titleEn: 'General',
    titleDe: 'Allgemein',
    titleEs: 'General',
    items: [
      { icon: Globe, labelFr: 'Langue', labelEn: 'Language', labelDe: 'Sprache', labelEs: 'Idioma', type: 'language' },
      { icon: Bell, labelFr: 'Notifications', labelEn: 'Notifications', labelDe: 'Benachrichtigungen', labelEs: 'Notificaciones', type: 'toggle' },
      { icon: Moon, labelFr: 'Mode sombre', labelEn: 'Dark mode', labelDe: 'Dunkler Modus', labelEs: 'Modo oscuro', type: 'toggle' },
      { icon: Volume2, labelFr: 'Sons', labelEn: 'Sounds', labelDe: 'Töne', labelEs: 'Sonidos', type: 'toggle' },
    ],
  },
  {
    titleFr: 'Confidentialité',
    titleEn: 'Privacy',
    titleDe: 'Datenschutz',
    titleEs: 'Privacidad',
    items: [
      { icon: Shield, labelFr: 'Confidentialité des données', labelEn: 'Data privacy', labelDe: 'Datenschutz', labelEs: 'Privacidad de datos', type: 'link', page: 'privacy' },
      { icon: Smartphone, labelFr: 'Autorisations', labelEn: 'Permissions', labelDe: 'Berechtigungen', labelEs: 'Permisos', type: 'link', page: 'privacy' },
    ],
  },
];

export function SettingsPage({ language, onBack, onNavigate, onOpenMenu, onLanguageChange }: SettingsPageProps) {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sounds, setSounds] = useState(true);

  const handleLanguageClick = (lang: LanguageOption) => {
    onLanguageChange(lang.code);
    setIsLanguageOpen(false);
  };

  const getLabel = (item: any) => {
    switch (language) {
      case 'fr': return item.labelFr;
      case 'en': return item.labelEn;
      case 'de': return item.labelDe;
      case 'es': return item.labelEs;
      default: return item.labelFr;
    }
  };

  const getTitle = (section: any) => {
    switch (language) {
      case 'fr': return section.titleFr;
      case 'en': return section.titleEn;
      case 'de': return section.titleDe;
      case 'es': return section.titleEs;
      default: return section.titleFr;
    }
  };

  const pageTitle = {
    fr: 'Paramètres',
    en: 'Settings',
    de: 'Einstellungen',
    es: 'Configuración',
  }[language];

  const selectedLangData = languages.find(l => l.code === language);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 pt-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">{pageTitle}</h1>
          <button
            onClick={onOpenMenu}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <h2 className="text-sm font-semibold text-gray-500 uppercase mb-3 px-2">
              {getTitle(section)}
            </h2>

            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {section.items.map((item, itemIndex) => {
                const isLanguageItem = item.type === 'language';
                const isToggleItem = item.type === 'toggle';
                const isLinkItem = item.type === 'link';

                let toggleValue = false;
                let toggleHandler = () => {};

                if (isToggleItem) {
                  if (getLabel(item).toLowerCase().includes('notification') || getLabel(item).toLowerCase().includes('benachrichtigung')) {
                    toggleValue = notifications;
                    toggleHandler = () => setNotifications(!notifications);
                  } else if (getLabel(item).toLowerCase().includes('dark') || getLabel(item).toLowerCase().includes('sombre') || getLabel(item).toLowerCase().includes('dunkler') || getLabel(item).toLowerCase().includes('oscuro')) {
                    toggleValue = darkMode;
                    toggleHandler = () => setDarkMode(!darkMode);
                  } else if (getLabel(item).toLowerCase().includes('son') || getLabel(item).toLowerCase().includes('sound') || getLabel(item).toLowerCase().includes('tön')) {
                    toggleValue = sounds;
                    toggleHandler = () => setSounds(!sounds);
                  }
                }

                return (
                  <div key={itemIndex} className="border-b border-gray-100 last:border-b-0">
                    {isLanguageItem ? (
                      <div className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="bg-orange-100 p-2 rounded-lg">
                            <item.icon className="w-5 h-5 text-orange-600" />
                          </div>
                          <span className="flex-1 text-gray-800 font-medium">
                            {getLabel(item)}
                          </span>
                        </div>

                        {/* Language Dropdown */}
                        <div className="relative">
                          <button
                            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                            className="w-full flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg hover:bg-gray-100 transition-all border border-gray-200"
                          >
                            <span className="text-sm text-gray-700">{selectedLangData?.name}</span>
                            <motion.div
                              animate={{ rotate: isLanguageOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-4 h-4 text-orange-600" />
                            </motion.div>
                          </button>

                          {/* Dropdown List */}
                          <AnimatePresence>
                            {isLanguageOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full mt-2 left-0 right-0 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50"
                              >
                                {languages.map((lang) => {
                                  const isSelected = language === lang.code;

                                  return (
                                    <button
                                      key={lang.code}
                                      onClick={() => handleLanguageClick(lang)}
                                      className={`w-full px-4 py-3 text-left text-sm flex items-center justify-between transition-colors ${
                                        isSelected
                                          ? 'bg-orange-50 text-orange-600 font-medium'
                                          : 'text-gray-700 hover:bg-gray-50'
                                      }`}
                                    >
                                      <span>{lang.name}</span>
                                      {isSelected && (
                                        <Check className="w-4 h-4 text-orange-600" />
                                      )}
                                    </button>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    ) : isToggleItem ? (
                      <button
                        onClick={toggleHandler}
                        className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="bg-gray-100 p-2 rounded-lg">
                          <item.icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <span className="flex-1 text-left text-gray-800">
                          {getLabel(item)}
                        </span>
                        {/* Toggle Switch */}
                        <div
                          className={`w-12 h-6 rounded-full transition-colors ${
                            toggleValue ? 'bg-orange-500' : 'bg-gray-300'
                          }`}
                        >
                          <motion.div
                            animate={{ x: toggleValue ? 24 : 2 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            className="w-5 h-5 bg-white rounded-full mt-0.5"
                          />
                        </div>
                      </button>
                    ) : isLinkItem ? (
                      <button onClick={() => onNavigate((item as any).page)} className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors">
                        <div className="bg-gray-100 p-2 rounded-lg">
                          <item.icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <span className="flex-1 text-left text-gray-800">
                          {getLabel(item)}
                        </span>
                        <span className="text-gray-400">›</span>
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="profile" onNavigate={onNavigate} language={language} />
    </div>
  );
}
