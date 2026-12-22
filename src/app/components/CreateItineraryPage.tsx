import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Plus, X, Calendar, Save, Trash2, Menu, UtensilsCrossed, Bed, Camera, Download, DollarSign, CreditCard, Flame, PartyPopper, Car, Search, Star, CalendarDays } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATALOG, CITY_NAMES, CatalogItem, MONTHS, formatPrice, matchesQuery } from '../data/catalog';
import { BRAND_NAME } from './BrandLogo';

interface CreateItineraryPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onSave: (itinerary: CustomItinerary) => void;
  onOpenMenu: () => void;
  onNavigate: (page: string, data?: any) => void;
}

interface ItineraryActivity {
  id: string;
  type: 'restaurant' | 'hebergement' | 'visite' | 'maquis' | 'festival' | 'autre';
  name: string;
  city: string;
  description: string;
  price: number;
  image?: string;
}

interface DayPlan {
  id: string;
  dayNumber: number;
  date: string;
  city: string;
  activities: ItineraryActivity[];
}

export interface CustomItinerary {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  destinations: string[];
  days: DayPlan[];
  totalPrice: number;
  createdAt: string;
}

// Données : catalogue commun de l'application (mêmes lieux et prix que Destinations / Explorer)
const cities = CITY_NAMES;

type PickType = ItineraryActivity['type'];

const ACTIVITY_TYPES: { type: PickType; label: string; labelEn: string; picker: string; icon: typeof Camera; tone: string }[] = [
  { type: 'visite', label: 'Visite', labelEn: 'Visit', picker: 'une visite', icon: Camera, tone: 'bg-sky-50 text-sky-700 hover:bg-sky-100' },
  { type: 'maquis', label: 'Maquis', labelEn: 'Maquis', picker: 'un maquis', icon: Flame, tone: 'bg-orange-50 text-[#E07000] hover:bg-orange-100' },
  { type: 'festival', label: 'Festival', labelEn: 'Festival', picker: 'un festival ou une fête', icon: PartyPopper, tone: 'bg-rose-50 text-rose-700 hover:bg-rose-100' },
  { type: 'restaurant', label: 'Restaurant', labelEn: 'Restaurant', picker: 'un restaurant', icon: UtensilsCrossed, tone: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
  { type: 'hebergement', label: 'Hébergement', labelEn: 'Stay', picker: 'un hébergement', icon: Bed, tone: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
  { type: 'autre', label: 'Transport & guide', labelEn: 'Transport & guide', picker: 'un transport ou un guide', icon: Car, tone: 'bg-stone-100 text-stone-700 hover:bg-stone-200' },
];

const typeOf = (item: CatalogItem): PickType => {
  if (item.subCategory === 'Maquis') return 'maquis';
  if (item.subCategory === 'Restaurants') return 'restaurant';
  if (item.category === 'Festivals & événements') return 'festival';
  if (item.category === 'Hébergements') return 'hebergement';
  if (item.category === 'Activités à découvrir') return 'visite';
  return 'autre';
};

// Les prestations « sur devis » ne peuvent pas être chiffrées dans un itinéraire.
const pickable = CATALOG.filter(i => i.price !== null);

function ActivityIcon({ type, className = 'w-4 h-4' }: { type: ItineraryActivity['type']; className?: string }) {
  const def = ACTIVITY_TYPES.find(t => t.type === type) ?? ACTIVITY_TYPES[ACTIVITY_TYPES.length - 1];
  const Icon = def.icon;
  return <Icon className={`${className} ${def.tone.split(' ').find(c => c.startsWith('text-'))}`} />;
}

export function CreateItineraryPage({ language, onBack, onSave, onOpenMenu, onNavigate }: CreateItineraryPageProps) {
  const [step, setStep] = useState<'dates' | 'days' | 'summary'>('dates');
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [days, setDays] = useState<DayPlan[]>([]);
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [showActivityPicker, setShowActivityPicker] = useState(false);
  const [activityType, setActivityType] = useState<ItineraryActivity['type'] | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerAllCities, setPickerAllCities] = useState(false);
  
  // Payment states
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'standard' | 'sublime' | null>(null);
  const [paymentStep, setPaymentStep] = useState<'method' | 'details' | 'processing' | 'success'>('method');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [standardPaymentType, setStandardPaymentType] = useState<'card' | 'mobile'>('card');
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState<'wave' | 'orange' | 'mtn' | 'moov' | null>(null);

  // Calculer le nombre de jours
  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  };

  // Initialiser les jours
  const initializeDays = () => {
    const numDays = calculateDays();
    if (numDays === 0) return;

    const newDays: DayPlan[] = [];
    const start = new Date(startDate);

    for (let i = 0; i < numDays; i++) {
      const dayDate = new Date(start);
      dayDate.setDate(start.getDate() + i);
      
      newDays.push({
        id: `day-${i + 1}`,
        dayNumber: i + 1,
        date: dayDate.toISOString().split('T')[0],
        city: '',
        activities: []
      });
    }

    setDays(newDays);
    setStep('days');
  };

  // Ajouter une activité au jour en cours
  const addActivityToDay = (activity: CatalogItem) => {
    const type = typeOf(activity);
    const newActivity: ItineraryActivity = {
      id: `${type}-${activity.id}-${Date.now()}`,
      type,
      name: activity.name,
      city: activity.city,
      description: activity.description,
      price: activity.price ?? 0,
      image: activity.image
    };

    // Copie immuable : on ne modifie pas l'état React en place
    setDays(prev => prev.map((day, idx) => idx !== currentDayIndex ? day : {
      ...day,
      city: day.city || activity.city,
      activities: [...day.activities, newActivity],
    }));
    closePicker();
  };

  const openPicker = (type: ItineraryActivity['type']) => {
    setActivityType(type);
    setPickerQuery('');
    setPickerAllCities(false);
    setShowActivityPicker(true);
  };

  const closePicker = () => {
    setShowActivityPicker(false);
    setActivityType(null);
  };

  // Supprimer une activité
  const removeActivity = (dayIndex: number, activityId: string) => {
    setDays(prev => prev.map((day, idx) => idx !== dayIndex ? day : {
      ...day,
      activities: day.activities.filter(a => a.id !== activityId),
    }));
  };

  // Changer la ville du jour
  const updateDayCity = (dayIndex: number, city: string) => {
    setDays(prev => prev.map((day, idx) => idx !== dayIndex ? day : { ...day, city }));
  };

  // Calculer le prix total
  const calculateTotalPrice = () => {
    return days.reduce((total, day) => {
      return total + day.activities.reduce((dayTotal, activity) => dayTotal + activity.price, 0);
    }, 0);
  };
  
  // Calculer le prix avec la réduction de la carte virtuelle (30 %)
  const calculateFinalPrice = () => {
    const total = calculateTotalPrice();
    if (paymentMethod === 'sublime') {
      return total * 0.7; // 30% de réduction
    }
    return total;
  };
  
  // Grouper les activités par prestataire
  const getProviderBreakdown = () => {
    const providers: { [key: string]: number } = {};
    days.forEach(day => {
      day.activities.forEach(activity => {
        if (!providers[activity.name]) {
          providers[activity.name] = 0;
        }
        providers[activity.name] += activity.price;
      });
    });
    return providers;
  };
  
  // Traiter le paiement
  const processPayment = () => {
    setPaymentStep('processing');
    
    // Simuler le traitement du paiement
    setTimeout(() => {
      // Générer un ID de transaction unique
      const transactionId = `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      
      // Enregistrer l'itinéraire d'abord
      const itinerary: CustomItinerary = {
        id: `itin-${Date.now()}`,
        title: title,
        startDate: startDate,
        endDate: endDate,
        destinations: Array.from(new Set(days.map(d => d.city).filter(c => c))),
        days: days,
        totalPrice: calculateTotalPrice(),
        createdAt: new Date().toISOString(),
      };
      
      onSave(itinerary);
      
      // Rediriger vers la page de succès avec facture et QR code
      const totalAmount = calculateTotalPrice();
      onNavigate('payment-success', {
        itineraryTitle: title,
        totalAmount: totalAmount,
        transactionId: transactionId,
        paymentMethod: paymentMethod, // 'sublime' ou 'standard'
      });
      
      // Réinitialiser l'état
      setShowPaymentModal(false);
      setPaymentMethod(null);
      setPaymentStep('method');
      setCardNumber('');
      setCardExpiry('');
      setCardCVV('');
      setPhoneNumber('');
    }, 2000); // 2 secondes pour simuler le traitement
  };
  
  // Calculer le prix avec la réduction de la carte virtuelle
  const getFinalPrice = () => {
    const price = calculateTotalPrice();
    if (paymentMethod === 'sublime') {
      return price * 0.7; // 30% de réduction
    }
    return price;
  };
  
  // Sauvegarder l'itinéraire
  const handleSave = () => {
    if (!title || days.length === 0) {
      alert(language === 'fr' ? 'Veuillez remplir tous les champs' : 'Please fill all fields');
      return;
    }

    const destinations = [...new Set(days.map(d => d.city).filter(c => c))];

    const itinerary: CustomItinerary = {
      id: Date.now().toString(),
      title,
      startDate,
      endDate,
      destinations,
      days,
      totalPrice: calculateTotalPrice(),
      createdAt: new Date().toISOString()
    };

    onSave(itinerary);
  };

  // Télécharger en PDF (simulation)
  const downloadPDF = () => {
    const pdfContent = `
${BRAND_NAME} - ITINÉRAIRE DE VOYAGE
============================================

${title}
Du ${startDate} au ${endDate}

RÉCAPITULATIF
-------------
${days.map((day, idx) => `
JOUR ${day.dayNumber} - ${day.date} - ${day.city || 'Ville non définie'}
${day.activities.map(act => `  • ${act.name} (${act.type}) - ${act.price} FCFA`).join('\n')}
Total Jour ${day.dayNumber}: ${day.activities.reduce((sum, a) => sum + a.price, 0)} FCFA
`).join('\n')}

PRIX TOTAL: ${calculateTotalPrice()} FCFA

Généré le ${new Date().toLocaleDateString('fr-FR')}
    `.trim();

    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `itineraire-${title.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Mois du jour en cours (pour signaler les festivals qui tombent pendant le voyage)
  const currentDay = days[currentDayIndex];
  const tripMonths = useMemo(
    () => new Set(days.map(d => MONTHS[new Date(d.date).getMonth()])),
    [days],
  );

  // Activités proposées : type choisi + ville du jour (sauf « Toutes les villes ») + recherche
  const pickerItems = useMemo(() => {
    if (!activityType) return [];
    const city = currentDay?.city;
    const items = pickable.filter(i =>
      typeOf(i) === activityType &&
      (pickerAllCities || !city || i.city === city) &&
      matchesQuery(i, pickerQuery),
    );
    // Festivals : ceux qui ont lieu pendant le voyage d'abord
    if (activityType === 'festival') {
      items.sort((a, b) => Number(tripMonths.has(b.month ?? '')) - Number(tripMonths.has(a.month ?? '')));
    }
    return items;
  }, [activityType, currentDay?.city, pickerAllCities, pickerQuery, tripMonths]);

  const pickerDef = ACTIVITY_TYPES.find(t => t.type === activityType);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#FF8C00] text-white px-6 py-6 sticky top-0 z-10 shadow-lg">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl">{language === 'fr' ? 'Créer mon itinéraire' : 'Create my itinerary'}</h1>
          <button onClick={onOpenMenu} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step === 'dates' ? 'bg-white text-[#FF8C00]' : 'bg-white/30'}`}>1</div>
          <div className={`h-1 w-12 ${step !== 'dates' ? 'bg-white' : 'bg-white/30'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step === 'days' ? 'bg-white text-[#FF8C00]' : 'bg-white/30'}`}>2</div>
          <div className={`h-1 w-12 ${step === 'summary' ? 'bg-white' : 'bg-white/30'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step === 'summary' ? 'bg-white text-[#FF8C00]' : 'bg-white/30'}`}>3</div>
        </div>
      </div>

      {/* Step 1: Dates */}
      {step === 'dates' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 py-6 space-y-6"
        >
          {/* Title */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <label className="block text-sm text-gray-600 mb-2">
              {language === 'fr' ? 'Nom de votre voyage *' : 'Trip name *'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={language === 'fr' ? 'Ex: Découverte de la Côte d\'Ivoire' : 'Ex: Discovering Ivory Coast'}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
            />
          </div>

          {/* Dates */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-[#FF8C00]" />
              <h3 className="text-gray-800">{language === 'fr' ? 'Dates du voyage *' : 'Travel dates *'}</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  {language === 'fr' ? 'Date de début' : 'Start date'}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  {language === 'fr' ? 'Date de fin' : 'End date'}
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] text-sm"
                />
              </div>
            </div>

            {startDate && endDate && (
              <div className="mt-3 p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-[#FF8C00]">
                  {language === 'fr' ? `Durée du voyage : ${calculateDays()} jour${calculateDays() > 1 ? 's' : ''}` : `Trip duration: ${calculateDays()} day${calculateDays() > 1 ? 's' : ''}`}
                </p>
              </div>
            )}
          </div>

          <button
            onClick={initializeDays}
            disabled={!title || !startDate || !endDate}
            className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {language === 'fr' ? 'Suivant : Planifier les jours' : 'Next: Plan days'}
          </button>
        </motion.div>
      )}

      {/* Step 2: Days Planning */}
      {step === 'days' && (
        <div className="px-6 py-6 space-y-6">
          {/* Day Selector */}
          <div className="bg-white rounded-2xl p-4 shadow-md">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {days.map((day, index) => (
                <button
                  key={day.id}
                  onClick={() => setCurrentDayIndex(index)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm transition-all ${
                    currentDayIndex === index
                      ? 'bg-[#FF8C00] text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {language === 'fr' ? `Jour ${day.dayNumber}` : `Day ${day.dayNumber}`}
                  <div className="text-xs opacity-75">{day.date}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Current Day Planning */}
          <motion.div
            key={currentDayIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* City Selection */}
            <div className="bg-white rounded-2xl p-5 shadow-md">
              <label className="block text-sm text-gray-600 mb-2">
                {language === 'fr' ? 'Ville pour ce jour' : 'City for this day'}
              </label>
              <select
                value={days[currentDayIndex]?.city || ''}
                onChange={(e) => updateDayCity(currentDayIndex, e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
              >
                <option value="">{language === 'fr' ? 'Sélectionner une ville' : 'Select a city'}</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Add Activity Buttons */}
            <div className="bg-white rounded-2xl p-5 shadow-md">
              <h3 className="text-gray-800 mb-3">{language === 'fr' ? 'Ajouter des activités' : 'Add activities'}</h3>
              <div className="grid grid-cols-3 gap-2.5">
                {ACTIVITY_TYPES.map(({ type, label, labelEn, icon: Icon, tone }) => (
                  <button
                    key={type}
                    onClick={() => openPicker(type)}
                    className={`flex flex-col items-center gap-1.5 rounded-xl p-3 text-center transition-all active:scale-95 ${tone}`}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-xs leading-tight">{language === 'fr' ? label : labelEn}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Activities List */}
            {days[currentDayIndex]?.activities.length > 0 && (
              <div className="bg-white rounded-2xl p-5 shadow-md">
                <h3 className="text-gray-800 mb-3">{language === 'fr' ? 'Activités du jour' : 'Day activities'}</h3>
                <div className="space-y-3">
                  {days[currentDayIndex].activities.map((activity, idx) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                    >
                      {activity.image && (
                        <img src={activity.image} alt={activity.name} className="w-16 h-16 rounded-lg object-cover" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <ActivityIcon type={activity.type} />
                          <h4 className="text-sm text-gray-800">{activity.name}</h4>
                        </div>
                        <p className="text-xs text-gray-500">{activity.city} · {activity.description}</p>
                        <p className="text-sm text-[#FF8C00] mt-1">{activity.price.toLocaleString()} FCFA</p>
                      </div>
                      <button
                        onClick={() => removeActivity(currentDayIndex, activity.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    {language === 'fr' ? 'Total jour' : 'Day total'}: <span className="text-[#FF8C00] font-semibold">{days[currentDayIndex].activities.reduce((sum, a) => sum + a.price, 0).toLocaleString()} FCFA</span>
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {currentDayIndex > 0 && (
              <button
                onClick={() => setCurrentDayIndex(currentDayIndex - 1)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-all"
              >
                {language === 'fr' ? 'Jour précédent' : 'Previous day'}
              </button>
            )}
            {currentDayIndex < days.length - 1 ? (
              <button
                onClick={() => setCurrentDayIndex(currentDayIndex + 1)}
                className="flex-1 bg-[#FF8C00] text-white py-3 rounded-xl hover:bg-[#FF8C00]/90 transition-all"
              >
                {language === 'fr' ? 'Jour suivant' : 'Next day'}
              </button>
            ) : (
              <button
                onClick={() => setStep('summary')}
                className="flex-1 bg-[#FF8C00] text-white py-3 rounded-xl hover:bg-[#FF8C00]/90 transition-all"
              >
                {language === 'fr' ? 'Voir le récapitulatif' : 'View summary'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Summary */}
      {step === 'summary' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 py-6 space-y-6"
        >
          {/* Itinerary Details */}
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <h2 className="text-xl text-gray-800 mb-1">{title}</h2>
            <p className="text-sm text-gray-500 mb-4">Du {startDate} au {endDate}</p>
            
            {days.map((day, idx) => (
              <div key={day.id} className="mb-4 pb-4 border-b border-gray-200 last:border-0">
                <h3 className="text-gray-800 mb-2">
                  {language === 'fr' ? `Jour ${day.dayNumber}` : `Day ${day.dayNumber}`} - {day.date} - {day.city || 'Ville non définie'}
                </h3>
                {day.activities.length === 0 ? (
                  <p className="text-sm text-gray-400">{language === 'fr' ? 'Aucune activité planifiée' : 'No activities planned'}</p>
                ) : (
                  <div className="space-y-2">
                    {day.activities.map(activity => (
                      <div key={activity.id} className="flex items-center gap-2 text-sm">
                        <ActivityIcon type={activity.type} />
                        <span className="flex-1 text-gray-700">{activity.name}</span>
                        <span className="text-[#FF8C00]">{activity.price.toLocaleString()} FCFA</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="bg-[#FF8C00]/10 rounded-xl p-4 mt-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-800">{language === 'fr' ? 'Prix total' : 'Total price'}:</span>
                <span className="text-2xl text-[#FF8C00] font-bold">{calculateTotalPrice().toLocaleString()} FCFA</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => {
                setShowPaymentModal(true);
                setPaymentStep('method');
              }}
              className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all flex items-center justify-center gap-2"
            >
              <DollarSign className="w-5 h-5" />
              {language === 'fr' ? 'Procéder au paiement' : 'Proceed to payment'}
            </button>

            <button
              onClick={downloadPDF}
              className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              {language === 'fr' ? 'Télécharger le récapitulatif (PDF)' : 'Download summary (PDF)'}
            </button>

            <button
              onClick={handleSave}
              className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {language === 'fr' ? 'Enregistrer l\'itinéraire' : 'Save itinerary'}
            </button>

            <button
              onClick={() => setStep('days')}
              className="w-full bg-gray-200 text-gray-800 py-4 rounded-xl hover:bg-gray-300 transition-all"
            >
              {language === 'fr' ? 'Retour à la planification' : 'Back to planning'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Activity Picker Modal */}
      <AnimatePresence>
        {showActivityPicker && activityType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end"
            onClick={closePicker}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="mx-auto flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#FFF6EB]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-3 border-b border-orange-100 bg-white px-6 pb-4 pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-gray-500">
                      Jour {currentDay?.dayNumber} · {currentDay?.city || 'ville libre'}
                    </p>
                    <h3 className="text-lg text-gray-900">Choisir {pickerDef?.picker}</h3>
                  </div>
                  <button onClick={closePicker} aria-label="Fermer" className="rounded-full p-2 hover:bg-gray-100">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="search"
                    value={pickerQuery}
                    onChange={e => setPickerQuery(e.target.value)}
                    placeholder="Rechercher (nom, plat, quartier…)"
                    className="w-full rounded-xl bg-[#FFF6EB] py-2.5 pl-10 pr-3 text-sm ring-1 ring-orange-200 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                  />
                </div>
                {currentDay?.city && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPickerAllCities(false)}
                      className={`rounded-full px-3 py-1 text-xs ${!pickerAllCities ? 'bg-[#FF8C00] text-white' : 'bg-white text-gray-700 ring-1 ring-orange-200'}`}
                    >
                      {currentDay.city}
                    </button>
                    <button
                      onClick={() => setPickerAllCities(true)}
                      className={`rounded-full px-3 py-1 text-xs ${pickerAllCities ? 'bg-[#FF8C00] text-white' : 'bg-white text-gray-700 ring-1 ring-orange-200'}`}
                    >
                      Toutes les villes
                    </button>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
                {pickerItems.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="mb-3 text-gray-500">
                      {pickerQuery
                        ? `Aucun résultat pour « ${pickerQuery} ».`
                        : `Rien de ce type à ${currentDay?.city} pour l'instant.`}
                    </p>
                    {!pickerAllCities && currentDay?.city && (
                      <button onClick={() => setPickerAllCities(true)} className="rounded-lg bg-[#FF8C00] px-4 py-2 text-sm text-white">
                        Voir toutes les villes
                      </button>
                    )}
                  </div>
                ) : (
                  pickerItems.map(item => {
                    const duringTrip = item.month && tripMonths.has(item.month);
                    return (
                      <button
                        key={item.id}
                        onClick={() => addActivityToDay(item)}
                        className="flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left ring-1 ring-orange-100 transition-all hover:ring-[#FF8C00]/40"
                      >
                        <img src={item.image} alt={item.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <h4 className="mb-0.5 leading-snug text-gray-900">{item.name}</h4>
                          <p className="mb-1 flex items-center gap-1 text-xs text-gray-500">
                            <Star className="h-3 w-3 fill-[#FFB547] text-[#FFB547]" />
                            {item.rating.toFixed(1)} · {item.city}
                            {item.stars ? ` · ${'★'.repeat(item.stars)}` : ''}
                          </p>
                          {item.date && (
                            <p className={`mb-1 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] ${duringTrip ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                              <CalendarDays className="h-3 w-3" />
                              {item.date}{duringTrip ? ' · pendant votre voyage' : ''}
                            </p>
                          )}
                          <p className="line-clamp-1 text-xs text-gray-500">{item.description}</p>
                          <p className="mt-0.5 text-sm font-semibold text-[#E07000]">{formatPrice(item)}</p>
                        </div>
                        <Plus className="h-5 w-5 shrink-0 text-[#FF8C00]" />
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal - Paiement global de l'itinéraire */}
      {showPaymentModal && paymentStep === 'method' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowPaymentModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white px-6 py-6 sticky top-0 z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl">{language === 'fr' ? 'Paiement de l\'itinéraire' : 'Itinerary payment'}</h2>
                <button onClick={() => setShowPaymentModal(false)} className="p-2 hover:bg-white/20 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="text-3xl font-bold">{calculateTotalPrice().toLocaleString()} FCFA</div>
              <div className="text-sm opacity-90">{language === 'fr' ? 'Total à payer' : 'Total to pay'}</div>
            </div>

            {/* Options de paiement */}
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                {language === 'fr' 
                  ? 'Choisissez votre méthode de paiement pour régler l\'intégralité de votre itinéraire'
                  : 'Choose your payment method to pay for your entire itinerary'}
              </p>

              {/* Carte virtuelle avec réduction */}
              <button
                onClick={() => {
                  setPaymentMethod('sublime');
                  setPaymentStep('details');
                }}
                className="w-full bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white p-5 rounded-2xl hover:shadow-xl transition-all relative overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-semibold text-lg">{language === 'fr' ? `Carte ${BRAND_NAME}` : `${BRAND_NAME} card`}</div>
                    <div className="text-sm opacity-90">
                      {language === 'fr' ? 'Économisez 30 % avec votre carte virtuelle' : 'Save 30% with your virtual card'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20">
                  <span className="text-sm line-through opacity-75">{calculateTotalPrice().toLocaleString()} FCFA</span>
                  <span className="text-2xl font-bold">{getFinalPrice().toLocaleString()} FCFA</span>
                </div>
              </button>

              {/* Carte bancaire standard */}
              <button
                onClick={() => {
                  setPaymentMethod('standard');
                  setPaymentStep('details');
                }}
                className="w-full bg-white border-2 border-gray-200 p-5 rounded-2xl hover:border-[#FF8C00] transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-gray-100 p-3 rounded-xl">
                    <CreditCard className="w-6 h-6 text-gray-700" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-semibold text-lg text-gray-800">
                      {language === 'fr' ? 'Carte bancaire' : 'Bank card'}
                    </div>
                    <div className="text-sm text-gray-500">
                      {language === 'fr' ? 'Carte de crédit ou débit' : 'Credit or debit card'}
                    </div>
                  </div>
                </div>
                <div className="text-right mt-3 pt-3 border-t border-gray-200">
                  <span className="text-2xl font-bold text-gray-800">{calculateTotalPrice().toLocaleString()} FCFA</span>
                </div>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Payment Modal - Détails de paiement */}
      {showPaymentModal && paymentStep === 'details' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setPaymentStep('method')}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white px-6 py-6 sticky top-0 z-10">
                <button 
                  onClick={() => setPaymentStep('method')}
                  className="mb-3 p-2 hover:bg-white/20 rounded-full inline-flex"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xl mb-2">
                  {paymentMethod === 'sublime' 
                    ? (language === 'fr' ? `Carte ${BRAND_NAME}` : `${BRAND_NAME} card`)
                    : (language === 'fr' ? 'Carte bancaire' : 'Bank card')}
                </h2>
                <div className="text-3xl font-bold">{getFinalPrice().toLocaleString()} FCFA</div>
                <div className="text-sm opacity-90">{language === 'fr' ? 'Montant à payer' : 'Amount to pay'}</div>
                {paymentMethod === 'sublime' && (
                  <div className="text-sm opacity-90 mt-1">
                    ✨ {language === 'fr' ? 'Économie de' : 'Savings of'} {(calculateTotalPrice() * 0.3).toLocaleString()} FCFA
                  </div>
                )}
              </div>

              <div className="p-6 space-y-4">
                {paymentMethod === 'sublime' ? (
                    // Formulaire de carte virtuelle
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          {language === 'fr' ? 'Numéro de carte virtuelle' : 'Virtual card number'}
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm text-gray-600 mb-2">
                            {language === 'fr' ? 'Expiration' : 'Expiry'}
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="MM/AA"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-2">CVV</label>
                          <input
                            type="text"
                            value={cardCVV}
                            onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
                            placeholder="123"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Standard Payment Form
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <button
                          className={`flex-1 px-4 py-3 border-2 ${
                            standardPaymentType === 'card'
                              ? 'border-[#FF8C00] bg-orange-50 text-[#FF8C00]'
                              : 'border-gray-200 text-gray-600 hover:border-[#FF8C00] hover:bg-orange-50 hover:text-[#FF8C00]'
                          } rounded-xl text-sm`}
                          onClick={() => setStandardPaymentType('card')}
                        >
                          {language === 'fr' ? 'Carte bancaire' : 'Bank card'}
                        </button>
                        <button
                          className={`flex-1 px-4 py-3 border-2 ${
                            standardPaymentType === 'mobile'
                              ? 'border-[#FF8C00] bg-orange-50 text-[#FF8C00]'
                              : 'border-gray-200 text-gray-600 hover:border-[#FF8C00] hover:bg-orange-50 hover:text-[#FF8C00]'
                          } rounded-xl text-sm`}
                          onClick={() => setStandardPaymentType('mobile')}
                        >
                          Mobile Money
                        </button>
                      </div>
                      {standardPaymentType === 'card' ? (
                        <>
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              {language === 'fr' ? 'Numéro de carte' : 'Card number'}
                            </label>
                            <input
                              type="text"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                              placeholder="1234 5678 9012 3456"
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm text-gray-600 mb-2">
                                {language === 'fr' ? 'Expiration' : 'Expiry'}
                              </label>
                              <input
                                type="text"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                placeholder="MM/AA"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-2">CVV</label>
                              <input
                                type="text"
                                value={cardCVV}
                                onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
                                placeholder="123"
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              {language === 'fr' ? 'Fournisseur Mobile Money' : 'Mobile Money provider'}
                            </label>
                            <select
                              value={mobileMoneyProvider || ''}
                              onChange={(e) => setMobileMoneyProvider(e.target.value as 'wave' | 'orange' | 'mtn' | 'moov')}
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                            >
                              <option value="">{language === 'fr' ? 'Sélectionner un fournisseur' : 'Select a provider'}</option>
                              <option value="wave">Wave</option>
                              <option value="orange">Orange Money</option>
                              <option value="mtn">MTN Mobile Money</option>
                              <option value="moov">Moov Money</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              {language === 'fr' ? 'Numéro de téléphone' : 'Phone number'}
                            </label>
                            <input
                              type="text"
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                              placeholder="+225 01 23 45 67 89"
                              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  <button
                    onClick={processPayment}
                    disabled={
                      paymentMethod === 'sublime' 
                        ? (!cardNumber || !cardExpiry || !cardCVV)
                        : (standardPaymentType === 'card'
                            ? (!cardNumber || !cardExpiry || !cardCVV)
                            : (!mobileMoneyProvider || !phoneNumber)
                          )
                    }
                    className={`w-full py-4 rounded-xl font-semibold transition-all disabled:bg-gray-300 disabled:cursor-not-allowed ${
                      paymentMethod === 'sublime'
                        ? 'bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white hover:shadow-xl'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    {language === 'fr' ? `Payer ${getFinalPrice().toLocaleString()} FCFA` : `Pay ${getFinalPrice().toLocaleString()} FCFA`}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    🔒 {language === 'fr' ? 'Paiement 100% sécurisé' : '100% secure payment'}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

      {/* Payment Modal - Processing */}
      {showPaymentModal && paymentStep === 'processing' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 relative">
                <div className="w-20 h-20 border-4 border-[#FF8C00]/30 border-t-[#FF8C00] rounded-full animate-spin"></div>
              </div>
              <h3 className="text-xl text-gray-800 mb-2">
                {language === 'fr' ? 'Traitement en cours...' : 'Processing...'}
              </h3>
              <p className="text-sm text-gray-500">
                {language === 'fr' ? 'Veuillez patienter pendant que nous validons votre paiement' : 'Please wait while we validate your payment'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
}
