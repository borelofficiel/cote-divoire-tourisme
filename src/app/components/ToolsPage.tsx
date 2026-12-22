import { motion } from 'motion/react';
import { ArrowLeft, DollarSign, Cloud, AlertTriangle, CheckSquare, MapIcon, Phone, Menu } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';

interface ToolsPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string) => void;
  onOpenMenu: () => void;
}

const tools = [
  {
    id: 'converter',
    icon: DollarSign,
    nameFr: 'Convertisseur',
    nameEn: 'Currency Converter',
    nameAr: 'محول العملات',
    color: 'from-orange-500 to-orange-600',
    descFr: 'CFA → EUR/USD',
    descEn: 'CFA → EUR/USD',
    descAr: 'CFA → EUR/USD',
  },
  {
    id: 'weather',
    icon: Cloud,
    nameFr: 'Météo',
    nameEn: 'Weather',
    nameAr: 'الطقس',
    color: 'from-blue-500 to-blue-600',
    descFr: 'Prévisions locales',
    descEn: 'Local forecast',
    descAr: 'توقعات محلية',
  },
  {
    id: 'alerts',
    icon: AlertTriangle,
    nameFr: 'Alertes sécurité',
    nameEn: 'Safety Alerts',
    nameAr: 'تنبيهات الأمان',
    color: 'from-red-500 to-red-600',
    descFr: 'Infos en temps réel',
    descEn: 'Real-time info',
    descAr: 'معلومات فورية',
  },
  {
    id: 'checklist',
    icon: CheckSquare,
    nameFr: 'Checklist voyage',
    nameEn: 'Travel Checklist',
    nameAr: 'قائمة السفر',
    color: 'from-green-500 to-green-600',
    descFr: 'Préparez votre valise',
    descEn: 'Pack your bags',
    descAr: 'جهز حقيبتك',
  },
  {
    id: 'map',
    icon: MapIcon,
    nameFr: 'Carte offline',
    nameEn: 'Offline Map',
    nameAr: 'خريطة غير متصلة',
    color: 'from-purple-500 to-purple-600',
    descFr: 'Navigation hors ligne',
    descEn: 'Navigate offline',
    descAr: 'التنقل دون اتصال',
  },
  {
    id: 'emergency',
    icon: Phone,
    nameFr: 'Numéros d\'urgence',
    nameEn: 'Emergency Numbers',
    nameAr: 'أرقام الطوارئ',
    color: 'from-red-600 to-orange-500',
    descFr: 'Assistance 24/7',
    descEn: '24/7 assistance',
    descAr: 'مساعدة 24/7',
  },
];

const emergencyNumbers = [
  { name: 'Police', number: '110', icon: '🚓' },
  { name: 'Pompiers', number: '180', icon: '🚒' },
  { name: 'Ambulance', number: '185', icon: '🚑' },
  { name: 'Assistance Touristique', number: '+225 27 20 30 40 50', icon: '🏖️' },
  { name: 'Ambassade France', number: '+225 27 22 40 04 04', icon: '🇫🇷' },
];

const weatherData = {
  city: 'Abidjan',
  temp: '28°C',
  condition: 'Ensoleillé',
  humidity: '75%',
  wind: '15 km/h',
  forecast: [
    { day: 'Lun', temp: '29°', icon: '☀️' },
    { day: 'Mar', temp: '27°', icon: '⛅' },
    { day: 'Mer', temp: '26°', icon: '🌧️' },
    { day: 'Jeu', temp: '28°', icon: '☀️' },
    { day: 'Ven', temp: '30°', icon: '☀️' },
  ],
};

const checklistItems = [
  { id: 1, text: 'Passeport valide (6 mois)', checked: true },
  { id: 2, text: 'Visa (si nécessaire)', checked: true },
  { id: 3, text: 'Vaccins à jour (fièvre jaune obligatoire)', checked: false },
  { id: 4, text: 'Assurance voyage', checked: false },
  { id: 5, text: 'Copies de documents', checked: false },
  { id: 6, text: 'Carte bancaire internationale', checked: true },
  { id: 7, text: 'Médicaments personnels', checked: false },
  { id: 8, text: 'Adaptateur électrique', checked: false },
];

export function ToolsPage({ language, onBack, onNavigate, onOpenMenu }: ToolsPageProps) {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('EUR');
  const [checklist, setChecklist] = useState(checklistItems);

  const convertCurrency = (value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    if (currency === 'EUR') {
      return (num / 655.957).toFixed(2);
    } else {
      return (num / 600).toFixed(2);
    }
  };

  const toggleChecklistItem = (id: number) => {
    setChecklist(prev =>
      prev.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => selectedTool ? setSelectedTool(null) : onBack()}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl">
              {language === 'fr' ? 'Outils pratiques' : language === 'en' ? 'Practical Tools' : 'أدوات عملية'}
            </h1>
            <p className="text-white/80 text-sm">
              {language === 'fr' ? 'Votre compagnon de voyage' : language === 'en' ? 'Your travel companion' : 'رفيقك في السفر'}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {!selectedTool ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <motion.button
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedTool(tool.id)}
                  className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all active:scale-95"
                >
                  <div className={`bg-gradient-to-br ${tool.color} w-14 h-14 rounded-xl flex items-center justify-center mb-3`}>
                    <tool.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-gray-800 mb-1 text-left">
                    {language === 'fr' ? tool.nameFr : language === 'en' ? tool.nameEn : tool.nameAr}
                  </h3>
                  <p className="text-xs text-gray-500 text-left">
                    {language === 'fr' ? tool.descFr : language === 'en' ? tool.descEn : tool.descAr}
                  </p>
                </motion.button>
              ))}
            </div>

            {/* Quick Info */}
            <div className="mt-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
              <h3 className="text-lg mb-2">ℹ️ Bon à savoir</h3>
              <ul className="space-y-2 text-sm">
                <li>• Langue officielle: Français</li>
                <li>• Monnaie: Franc CFA (XOF)</li>
                <li>• Fuseau horaire: UTC+0</li>
                <li>• Électricité: 220V, prises européennes</li>
                <li>�� Vaccin fièvre jaune: OBLIGATOIRE</li>
              </ul>
            </div>
          </>
        ) : selectedTool === 'converter' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl text-gray-800 mb-6">Convertisseur de devises</h2>
            
            <div className="bg-white rounded-2xl p-6 shadow-md mb-4">
              <label className="block text-sm text-gray-600 mb-2">Montant en CFA</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="10000"
                className="w-full text-3xl text-gray-800 outline-none mb-4"
              />
              <div className="text-xl text-orange-600">Franc CFA</div>
            </div>

            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setCurrency('EUR')}
                className={`flex-1 py-3 rounded-xl transition-all ${
                  currency === 'EUR'
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-gray-800 border border-gray-200'
                }`}
              >
                EUR (€)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`flex-1 py-3 rounded-xl transition-all ${
                  currency === 'USD'
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-gray-800 border border-gray-200'
                }`}
              >
                USD ($)
              </button>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white text-center">
              <div className="text-sm mb-2">Équivaut à</div>
              <div className="text-4xl mb-2">
                {currency === 'EUR' ? '€' : '$'} {convertCurrency(amount)}
              </div>
              <div className="text-sm opacity-80">
                Taux indicatif - {currency === 'EUR' ? '1 EUR ≈ 656 CFA' : '1 USD ≈ 600 CFA'}
              </div>
            </div>
          </motion.div>
        ) : selectedTool === 'weather' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl text-gray-800 mb-6">Météo - {weatherData.city}</h2>
            
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white mb-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-5xl mb-2">{weatherData.temp}</div>
                  <div className="text-xl">{weatherData.condition}</div>
                </div>
                <div className="text-6xl">☀️</div>
              </div>
              <div className="flex justify-around text-sm">
                <div>💧 {weatherData.humidity}</div>
                <div>💨 {weatherData.wind}</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-md">
              <h3 className="text-gray-800 mb-3">Prévisions 5 jours</h3>
              <div className="flex justify-between">
                {weatherData.forecast.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xs text-gray-500 mb-1">{day.day}</div>
                    <div className="text-2xl mb-1">{day.icon}</div>
                    <div className="text-sm text-gray-800">{day.temp}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : selectedTool === 'emergency' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl text-gray-800 mb-6">Numéros d'urgence</h2>
            
            <div className="space-y-3">
              {emergencyNumbers.map((emergency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{emergency.icon}</div>
                    <div>
                      <h3 className="text-gray-800">{emergency.name}</h3>
                      <p className="text-sm text-gray-500">Disponible 24/7</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${emergency.number}`}
                    className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors"
                  >
                    Appeler
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : selectedTool === 'checklist' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl text-gray-800 mb-6">Checklist de voyage</h2>
            
            <div className="mb-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between">
                <span>Progression</span>
                <span className="text-xl">
                  {checklist.filter(item => item.checked).length} / {checklist.length}
                </span>
              </div>
              <div className="mt-2 bg-white/20 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-300"
                  style={{
                    width: `${(checklist.filter(item => item.checked).length / checklist.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>

            <div className="space-y-2">
              {checklist.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`w-full bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 transition-all ${
                    item.checked ? 'opacity-60' : ''
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      item.checked
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300'
                    }`}
                  >
                    {item.checked && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className={`flex-1 text-left ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {item.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="text-lg text-gray-800 mb-2">En développement</h3>
            <p className="text-gray-600">Cette fonctionnalité sera bientôt disponible</p>
          </div>
        )}
      </div>

      <BottomNav
        active="home"
        onNavigate={onNavigate}
        language={language}
      />
    </div>
  );
}