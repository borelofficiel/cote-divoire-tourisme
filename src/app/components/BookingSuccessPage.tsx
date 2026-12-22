import { motion } from 'motion/react';
import { Check, Download, Share2, MapPin, Calendar, Users, CreditCard, Home } from 'lucide-react';
import { BRAND_NAME } from './BrandLogo';

interface BookingSuccessPageProps {
  language: 'fr' | 'en' | 'ar';
  onNavigate: (page: string) => void;
  bookingData: any;
}

export function BookingSuccessPage({ language, onNavigate, bookingData }: BookingSuccessPageProps) {
  const { item, bookingDetails, paymentMethod, total } = bookingData;

  const bookingReference = `SCI${Date.now().toString().slice(-8)}`;

  const handleDownload = () => {
    alert(language === 'fr' 
      ? 'Téléchargement du reçu...' 
      : 'Downloading receipt...');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: language === 'fr' ? `Ma réservation ${BRAND_NAME}` : `My ${BRAND_NAME} booking`,
        text: `${item.name} - ${bookingDetails.date}`,
      });
    }
  };

  const getPaymentMethodLabel = () => {
    switch (paymentMethod) {
      case 'sublime':
        return `Carte virtuelle ${BRAND_NAME}`;
      case 'card':
        return 'Carte bancaire';
      case 'mobile':
        return 'Mobile Money';
      default:
        return paymentMethod;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 px-6 py-12">
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-xl">
          <Check className="w-14 h-14 text-white" />
        </div>
      </motion.div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl text-gray-800 mb-3">
          {language === 'fr' ? 'Réservation confirmée !' : 'Booking confirmed!'}
        </h1>
        <p className="text-gray-600">
          {language === 'fr' 
            ? 'Votre paiement a été effectué avec succès' 
            : 'Your payment was successful'}
        </p>
      </motion.div>

      {/* Booking Details Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-3xl shadow-xl overflow-hidden mb-6"
      >
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white">
          <p className="text-sm text-white/80 mb-1">
            {language === 'fr' ? 'Référence' : 'Reference'}
          </p>
          <p className="text-2xl font-mono">{bookingReference}</p>
        </div>

        {/* Item Info */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex gap-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="text-lg text-gray-800 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {item.city}
              </p>
              <p className="text-xs text-gray-500 mt-1">{item.subCategory}</p>
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {language === 'fr' ? 'Date et heure' : 'Date and time'}
              </p>
              <p className="text-gray-800">
                {bookingDetails.date}
                {bookingDetails.time && ` • ${bookingDetails.time}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {language === 'fr' ? 'Nombre de personnes' : 'Number of guests'}
              </p>
              <p className="text-gray-800">{bookingDetails.guests}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {language === 'fr' ? 'Méthode de paiement' : 'Payment method'}
              </p>
              <p className="text-gray-800">{getPaymentMethodLabel()}</p>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">
              {language === 'fr' ? 'Montant total' : 'Total amount'}
            </span>
            <span className="text-2xl text-orange-600 font-semibold">
              {total.toLocaleString()} FCFA
            </span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="p-6 border-t border-gray-100 bg-gradient-to-br from-orange-50 to-red-50">
          <p className="text-xs text-gray-500 mb-2">
            {language === 'fr' ? 'Informations de contact' : 'Contact information'}
          </p>
          <p className="text-sm text-gray-800">{bookingDetails.name}</p>
          <p className="text-sm text-gray-600">{bookingDetails.email}</p>
          <p className="text-sm text-gray-600">{bookingDetails.phone}</p>
        </div>
      </motion.div>

      {/* Confirmation sent */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-4 mb-6"
      >
        <p className="text-sm text-blue-800 text-center">
          ✉️ {language === 'fr' 
            ? `Un email de confirmation a été envoyé à ${bookingDetails.email}`
            : `A confirmation email has been sent to ${bookingDetails.email}`}
        </p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="space-y-3 mb-6"
      >
        <button
          onClick={handleDownload}
          className="w-full bg-white text-gray-800 border-2 border-gray-200 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all active:scale-95"
        >
          <Download className="w-5 h-5" />
          {language === 'fr' ? 'Télécharger le reçu' : 'Download receipt'}
        </button>

        <button
          onClick={handleShare}
          className="w-full bg-white text-gray-800 border-2 border-gray-200 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all active:scale-95"
        >
          <Share2 className="w-5 h-5" />
          {language === 'fr' ? 'Partager' : 'Share'}
        </button>

        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-xl flex items-center justify-center gap-3 hover:shadow-xl transition-all active:scale-95"
        >
          <Home className="w-5 h-5" />
          {language === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
        </button>
      </motion.div>

      {/* Help Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center"
      >
        <p className="text-sm text-gray-600 mb-2">
          {language === 'fr' ? 'Besoin d\'aide ?' : 'Need help?'}
        </p>
        <button onClick={() => onNavigate('help')} className="text-orange-600 text-sm hover:underline">
          {language === 'fr' ? 'Contactez notre support' : 'Contact our support'}
        </button>
      </motion.div>
    </div>
  );
}
