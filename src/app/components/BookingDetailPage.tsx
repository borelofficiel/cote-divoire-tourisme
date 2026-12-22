import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Users, Clock, CreditCard, Check, MapPin, Star, Info, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { BRAND_NAME } from './BrandLogo';

interface BookingDetailPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  bookingData: any;
}

export function BookingDetailPage({ language, onBack, onNavigate, bookingData }: BookingDetailPageProps) {
  const { item, cityContext } = bookingData;
  const [step, setStep] = useState<'details' | 'payment'>('details');
  
  // Form state
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'sublime' | 'mobile'>('sublime');
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const calculateTotal = () => {
    const basePrice = item.price || 0;
    const total = basePrice * guests;
    const tax = total * 0.18; // 18% TVA
    return {
      subtotal: basePrice * guests,
      tax,
      total: total + tax,
    };
  };

  const totals = calculateTotal();

  // Générer le QR code et le numéro de facture
  useEffect(() => {
    if (completed) {
      const invoice = `CI-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setInvoiceNumber(invoice);
      
      const qrData = JSON.stringify({
        invoice: invoice,
        amount: totals.total,
        item: item.name,
        date: date,
        time: time,
        guests: guests,
        paymentMethod: paymentMethod,
      });
      
      QRCode.toDataURL(qrData, { width: 300, margin: 2 })
        .then(url => setQrCodeUrl(url))
        .catch(err => console.error('Erreur génération QR code:', err));
    }
  }, [completed, totals.total, item.name, date, time, guests, paymentMethod]);

  const handleContinueToPayment = () => {
    if (!date || !name || !email || !phone) {
      alert(language === 'fr' ? 'Veuillez remplir tous les champs obligatoires' : 'Please fill all required fields');
      return;
    }
    setStep('payment');
  };

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setCompleted(true);
    }, 2500);
  };

  const downloadInvoice = () => {
    const invoiceData = `
═════════════════════════════════════════
        ${BRAND_NAME}
         FACTURE DE RÉSERVATION
═════════════════════════════════════════

N° Facture: ${invoiceNumber}
Date: ${new Date().toLocaleString('fr-FR')}

─────────────────────────────────────────
DÉTAILS DE LA RÉSERVATION
─────────────────────────────────────────

Article: ${item.name}
Ville: ${item.city}
Adresse: ${item.address}

Date de réservation: ${new Date(date).toLocaleDateString('fr-FR')}
${time ? `Heure: ${time}` : ''}
Nombre de personnes: ${guests}

Client: ${name}
Email: ${email}
Téléphone: ${phone}
${specialRequests ? `\nDemandes spéciales:\n${specialRequests}` : ''}

─────────────────────────────────────────
DÉTAILS DU PAIEMENT
─────────────────────────────────────────

Sous-total: ${totals.subtotal.toLocaleString()} FCFA
Taxes (18%): ${totals.tax.toLocaleString()} FCFA

MONTANT TOTAL: ${totals.total.toLocaleString()} FCFA

Mode de paiement: ${paymentMethod === 'sublime' ? `Carte ${BRAND_NAME}` : paymentMethod === 'mobile' ? 'Mobile Money' : 'Carte bancaire standard'}
Statut: PAYÉ ✓

═════════════════════════════════════════
    Merci d'avoir choisi ${BRAND_NAME}
      Profitez de votre expérience ! 🇨🇮
═════════════════════════════════════════
`;

    const blob = new Blob([invoiceData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Facture_${invoiceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6"
        >
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Success Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Check className="w-12 h-12 text-green-600" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">
                {language === 'fr' ? 'Paiement réussi !' : 'Payment successful!'}
              </h2>
              <p className="text-white/90">
                {language === 'fr' ? 'Votre réservation est confirmée' : 'Your booking is confirmed'}
              </p>
            </div>

            {/* Payment Details */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    {language === 'fr' ? 'N° Facture' : 'Invoice No.'}
                  </span>
                  <span className="font-mono font-semibold text-[#FF8C00]">{invoiceNumber}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    {language === 'fr' ? 'Article' : 'Item'}
                  </span>
                  <span className="font-semibold text-gray-800">{item.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    {language === 'fr' ? 'Montant' : 'Amount'}
                  </span>
                  <span className="font-bold text-xl text-gray-800">{totals.total.toLocaleString()} FCFA</span>
                </div>
              </div>

              {/* QR Code */}
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center">
                <p className="text-sm text-gray-600 mb-4">
                  {language === 'fr' 
                    ? 'Scannez ce QR code chez les prestataires' 
                    : 'Scan this QR code at service providers'}
                </p>
                {qrCodeUrl && (
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src={qrCodeUrl}
                    alt="QR Code"
                    className="w-48 h-48 mx-auto"
                  />
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={downloadInvoice}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 font-semibold"
                >
                  <Download className="w-5 h-5" />
                  {language === 'fr' ? 'Télécharger la facture' : 'Download invoice'}
                </button>

                <button
                  onClick={() => {
                    onNavigate('home');
                  }}
                  className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all font-semibold"
                >
                  {language === 'fr' ? 'Retour à l\'accueil' : 'Back to home'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white px-6 py-6">
        <div className="flex items-center justify-between">
          <button
            onClick={step === 'payment' ? () => setStep('details') : onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl">
            {step === 'details' 
              ? (language === 'fr' ? 'Détails de réservation' : 'Booking details')
              : (language === 'fr' ? 'Paiement' : 'Payment')}
          </h1>
          <div className="w-10"></div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <div className={`h-2 w-16 rounded-full ${step === 'details' ? 'bg-white' : 'bg-white/40'}`}></div>
          <div className={`h-2 w-16 rounded-full ${step === 'payment' ? 'bg-white' : 'bg-white/40'}`}></div>
        </div>
      </div>

      {step === 'details' ? (
        // Details Step
        <div className="px-6 py-6 space-y-6">
          {/* Item Summary */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <div className="relative h-48">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h2 className="text-white text-xl mb-1">{item.name}</h2>
                <p className="text-white/90 text-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {item.city} • {item.address}
                </p>
              </div>
              {item.rating && (
                <div className="absolute top-3 right-3 bg-orange-600 text-white px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 fill-white" />
                  {item.rating}
                </div>
              )}
            </div>

            <div className="p-4">
              <p className="text-gray-600 text-sm mb-3">{item.description}</p>
              {item.features && item.features.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.features.map((feature: string, idx: number) => (
                    <span
                      key={idx}
                      className="text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-4">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Informations de réservation' : 'Booking information'}
            </h3>

            {/* Date */}
            <div>
              <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-600" />
                {language === 'fr' ? 'Date' : 'Date'} *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={getMinDate()}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Time */}
            <div>
              <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-600" />
                {language === 'fr' ? 'Heure (optionnel)' : 'Time (optional)'}
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Guests */}
            <div>
              <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-600" />
                {language === 'fr' ? 'Nombre de personnes' : 'Number of guests'} *
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-xl"
                >
                  -
                </button>
                <span className="text-2xl text-gray-800 w-12 text-center">{guests}</span>
                <button
                  onClick={() => setGuests(guests + 1)}
                  className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                {language === 'fr' ? 'Nom complet' : 'Full name'} *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jean Dupont"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                Email *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jean.dupont@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                {language === 'fr' ? 'Téléphone' : 'Phone'} *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+225 XX XX XX XX XX"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Special requests */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                {language === 'fr' ? 'Demandes spéciales (optionnel)' : 'Special requests (optional)'}
              </label>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder={language === 'fr' ? 'Ajoutez vos demandes spéciales...' : 'Add your special requests...'}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-3">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Récapitulatif' : 'Summary'}
            </h3>

            <div className="flex justify-between text-gray-600">
              <span>{item.price === 0 ? 'Gratuit' : `${item.price.toLocaleString()} FCFA × ${guests}`}</span>
              <span>{totals.subtotal.toLocaleString()} FCFA</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>{language === 'fr' ? 'Taxes (18%)' : 'Tax (18%)'}</span>
              <span>{totals.tax.toLocaleString()} FCFA</span>
            </div>

            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between text-lg">
                <span className="text-gray-800">Total</span>
                <span className="text-orange-600 font-semibold">
                  {totals.total.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinueToPayment}
            className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-xl text-lg hover:shadow-xl transition-all active:scale-95"
          >
            {language === 'fr' ? 'Continuer vers le paiement' : 'Continue to payment'}
          </button>
        </div>
      ) : (
        // Payment Step
        <div className="px-6 py-6 space-y-6">
          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-4">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Méthode de paiement' : 'Payment method'}
            </h3>

            {/* Carte virtuelle recommandée */}
            <button
              onClick={() => setPaymentMethod('sublime')}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'sublime'
                  ? 'border-orange-600 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">{language === 'fr' ? `Carte virtuelle ${BRAND_NAME}` : language === 'en' ? `${BRAND_NAME} virtual card` : `بطاقة ${BRAND_NAME} الافتراضية`}</p>
                    <p className="text-xs text-orange-600">Recommandé • Instantané</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'sublime' 
                    ? 'border-orange-600 bg-orange-600' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'sublime' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>

            {/* Credit Card */}
            <button
              onClick={() => setPaymentMethod('card')}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'card'
                  ? 'border-orange-600 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">Carte bancaire</p>
                    <p className="text-xs text-gray-500">Visa, Mastercard</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'card' 
                    ? 'border-orange-600 bg-orange-600' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'card' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>

            {/* Mobile Money */}
            <button
              onClick={() => setPaymentMethod('mobile')}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'mobile'
                  ? 'border-orange-600 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">📱</span>
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">Mobile Money</p>
                    <p className="text-xs text-gray-500">Orange Money, MTN, Moov</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'mobile' 
                    ? 'border-orange-600 bg-orange-600' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'mobile' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>
          </div>

          {/* Informations sur la carte virtuelle */}
          {paymentMethod === 'sublime' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200"
            >
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-800 mb-2">
                    {language === 'fr' 
                      ? `Paiement sécurisé avec votre carte virtuelle ${BRAND_NAME}`
                      : `Secure payment with your ${BRAND_NAME} virtual card`}
                  </p>
                  <p className="text-xs text-gray-600">
                    {language === 'fr'
                      ? 'Le montant sera débité instantanément de votre solde disponible.'
                      : 'The amount will be debited instantly from your available balance.'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-3">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Récapitulatif de commande' : 'Order summary'}
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Article' : 'Item'}</span>
                <span>{item.name}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Date' : 'Date'}</span>
                <span>{date}</span>
              </div>
              {time && (
                <div className="flex justify-between text-gray-600">
                  <span>{language === 'fr' ? 'Heure' : 'Time'}</span>
                  <span>{time}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Personnes' : 'Guests'}</span>
                <span>{guests}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>{language === 'fr' ? 'Sous-total' : 'Subtotal'}</span>
                <span>{totals.subtotal.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mb-3">
                <span>{language === 'fr' ? 'Taxes' : 'Tax'}</span>
                <span>{totals.tax.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-xl">
                <span className="text-gray-800 font-semibold">Total</span>
                <span className="text-orange-600 font-semibold">
                  {totals.total.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            disabled={processing}
            className={`w-full py-4 rounded-xl text-lg text-white transition-all ${
              processing
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-600 to-red-600 hover:shadow-xl active:scale-95'
            }`}
          >
            {processing ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                {language === 'fr' ? 'Traitement en cours...' : 'Processing...'}
              </span>
            ) : (
              `${language === 'fr' ? 'Payer' : 'Pay'} ${totals.total.toLocaleString()} FCFA`
            )}
          </button>

          <p className="text-xs text-center text-gray-500">
            {language === 'fr'
              ? 'En confirmant, vous acceptez nos conditions générales de vente'
              : 'By confirming, you accept our terms and conditions'}
          </p>
        </div>
      )}
    </div>
  );
}
