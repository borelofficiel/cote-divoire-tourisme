import { useState, useCallback, useEffect } from 'react';
import '@/styles/leaflet.css';
import { HomePage } from '@/app/components/HomePage';
import { DestinationsPage } from '@/app/components/DestinationsPage';
import { ExperiencesPage } from '@/app/components/ExperiencesPage';
import { ItinerariesPage } from '@/app/components/ItinerariesPage';
import { BookingPage } from '@/app/components/BookingPage';
import { BookingDetailPage } from '@/app/components/BookingDetailPage';
import { BookingSuccessPage } from '@/app/components/BookingSuccessPage';
import { ToolsPage } from '@/app/components/ToolsPage';
import { ProfilePage } from '@/app/components/ProfilePage';
import { VirtualCardPage } from '@/app/components/VirtualCardPage';
import { BurgerMenu } from '@/app/components/BurgerMenu';
import { GuidesPage } from '@/app/components/GuidesPage';
import { PlannersPage } from '@/app/components/PlannersPage';
import { AgenciesPage } from '@/app/components/AgenciesPage';
import { ExplorePage } from '@/app/components/ExplorePage';
import { EventsPage } from '@/app/components/EventsPage';
import { MaquisPage } from '@/app/components/MaquisPage';
import { CreditsPage } from '@/app/components/CreditsPage';
import { AroundMePage } from '@/app/components/AroundMePage';
import { CreateItineraryPage, CustomItinerary } from '@/app/components/CreateItineraryPage';
import { PaymentSuccessPage } from '@/app/components/PaymentSuccessPage';
import { ItineraryMapView } from '@/app/components/ItineraryMapView';
import { SettingsPage } from '@/app/components/SettingsPage';
import { DirectPaymentPage } from '@/app/components/DirectPaymentPage';
import { InfoPage } from '@/app/components/InfoPage';
import { ItineraryDetailPage } from '@/app/components/ItineraryDetailPage';

const resumableScreens = new Set<string>([
  'home', 'destinations', 'experiences', 'itineraries', 'booking', 'tools',
  'profile', 'virtual-card', 'around-me', 'agencies', 'guides', 'planners',
  'explore', 'settings', 'events', 'maquis',
]);
const screenStorageKey = 'cote-divoire-tourisme:screen';

type Screen =
  | 'home'
  | 'destinations'
  | 'experiences'
  | 'itineraries'
  | 'booking'
  | 'booking-detail'
  | 'booking-success'
  | 'tools' 
  | 'profile'
  | 'virtual-card'
  | 'destination-detail'
  | 'experience-detail'
  | 'around-me'
  | 'agencies'
  | 'guides'
  | 'planners'
  | 'explore'
  | 'events'
  | 'maquis'
  | 'credits'
  | 'create-itinerary'
  | 'view-itinerary'
  | 'payment-success'
  | 'itinerary-map'
  | 'settings'
  | 'direct-payment'
  | 'help'
  | 'privacy'
  | 'terms';

interface HistoryEntry {
  screen: Screen;
  data: any;
}

// Écrans des onglets du bas : on repart d'un historique vide.
const rootScreens = new Set<Screen>(['home', 'virtual-card', 'itineraries', 'profile']);

type Language = 'fr' | 'en' | 'de' | 'es';

function getInitialScreen(): Screen {
  try {
    const screen = sessionStorage.getItem(screenStorageKey);
    if (screen && resumableScreens.has(screen)) return screen as Screen;
  } catch {
    // The app can still open when browser storage is unavailable.
  }
  return 'home';
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(getInitialScreen);
  const [language, setLanguage] = useState<Language>('fr');
  const [selectedData, setSelectedData] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [customItineraries, setCustomItineraries] = useState<CustomItinerary[]>([]);

  useEffect(() => {
    // Keep the last main screen, not form contents or payment details.
    if (!resumableScreens.has(currentScreen)) return;
    try {
      sessionStorage.setItem(screenStorageKey, currentScreen);
    } catch {
      // Navigation does not depend on browser storage.
    }
  }, [currentScreen]);

  const handleLanguageSelect = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  const handleNavigate = useCallback((page: string, data?: any) => {
    const target = page as Screen;
    setMenuOpen(false);
    if (target === currentScreen && data === undefined) return;
    setHistory(prev => (rootScreens.has(target) ? [] : [...prev, { screen: currentScreen, data: selectedData }]));
    setCurrentScreen(target);
    setSelectedData(data ?? null);
  }, [currentScreen, selectedData]);

  // Retour à la page précédente réellement visitée (accueil si aucun historique).
  const handleBack = useCallback(() => {
    setMenuOpen(false);
    const previous = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setCurrentScreen(previous ? previous.screen : 'home');
    setSelectedData(previous ? previous.data : null);
  }, [history]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  const handleOpenMenu = useCallback(() => {
    setMenuOpen(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const handleSaveItinerary = useCallback((itinerary: CustomItinerary) => {
    setCustomItineraries(prev => [...prev, itinerary]);
    setHistory([]);
    setCurrentScreen('itineraries');
    setSelectedData(null);
    setTimeout(() => {
      alert(language === 'fr' ? 'Itinéraire créé avec succès !' : 'Itinerary created successfully!');
    }, 100);
  }, [language]);

  const handleDeleteItinerary = useCallback((id: string) => {
    setCustomItineraries(prev => prev.filter(it => it.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile container */}
      <div className="max-w-lg mx-auto bg-white min-h-screen relative shadow-xl">
        {currentScreen === 'home' && (
          <HomePage 
            language={language} 
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
            onLanguageChange={handleLanguageSelect}
          />
        )}

        {currentScreen === 'destinations' && (
          <DestinationsPage 
            initialCity={selectedData?.city ?? null}
            onRemember={setSelectedData}
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'experiences' && (
          <ExperiencesPage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'itineraries' && (
          <ItinerariesPage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
            customItineraries={customItineraries}
            onDeleteItinerary={handleDeleteItinerary}
          />
        )}

        {currentScreen === 'booking' && (
          <BookingPage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'booking-detail' && selectedData && (
          <BookingDetailPage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            bookingData={selectedData}
          />
        )}

        {currentScreen === 'booking-success' && selectedData && (
          <BookingSuccessPage 
            language={language} 
            onNavigate={handleNavigate}
            bookingData={selectedData}
          />
        )}

        {currentScreen === 'tools' && (
          <ToolsPage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'profile' && (
          <ProfilePage 
            language={language} 
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'virtual-card' && (
          <VirtualCardPage 
            language={language}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'guides' && (
          <GuidesPage 
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'planners' && (
          <PlannersPage 
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'agencies' && (
          <AgenciesPage 
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'explore' && (
          <ExplorePage 
            initialFilters={selectedData}
            onRemember={setSelectedData}
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'events' && (
          <EventsPage
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'maquis' && (
          <MaquisPage
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'credits' && <CreditsPage onBack={handleBack} />}

        {currentScreen === 'around-me' && (
          <AroundMePage 
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {currentScreen === 'create-itinerary' && (
          <CreateItineraryPage 
            language={language}
            onBack={handleBack}
            onSave={handleSaveItinerary}
            onOpenMenu={handleOpenMenu}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'payment-success' && selectedData && (
          <PaymentSuccessPage 
            language={language}
            itineraryTitle={selectedData.itineraryTitle}
            totalAmount={selectedData.totalAmount}
            transactionId={selectedData.transactionId}
            paymentMethod={selectedData.paymentMethod}
            onBack={() => handleNavigate('itineraries')}
            onGoHome={() => handleNavigate('home')}
          />
        )}

        {currentScreen === 'itinerary-map' && selectedData && (
          <ItineraryMapView 
            language={language}
            itinerary={selectedData}
            onBack={handleBack}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsPage 
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
            onLanguageChange={handleLanguageSelect}
          />
        )}

        {currentScreen === 'direct-payment' && selectedData && (
          <DirectPaymentPage 
            language={language}
            itinerary={selectedData}
            onBack={handleBack}
            onPaymentSuccess={(data) => {
              // Le paiement est terminé : on ne revient pas à l'écran de paiement.
              setHistory([]);
              setSelectedData(data);
              setCurrentScreen('payment-success');
            }}
          />
        )}

        {currentScreen === 'view-itinerary' && selectedData && (
          <ItineraryDetailPage
            language={language}
            itinerary={selectedData}
            onBack={handleBack}
            onNavigate={handleNavigate}
          />
        )}

        {(currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
          <InfoPage
            topic={currentScreen}
            language={language}
            onBack={handleBack}
            onNavigate={handleNavigate}
            onOpenMenu={handleOpenMenu}
          />
        )}

        {/* Burger Menu */}
        <BurgerMenu
          isOpen={menuOpen}
          onClose={handleCloseMenu}
          onNavigate={handleNavigate}
          language={language}
        />
      </div>
    </div>
  );
}

export default App;
