import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CreditCard, Smartphone, X, Check, Download, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CustomItinerary } from './CreateItineraryPage';
import QRCode from 'qrcode';
import { BRAND_NAME } from './BrandLogo';

interface DirectPaymentPageProps {
  language: 'fr' | 'en' | 'ar';
  itinerary: CustomItinerary;
  onBack: () => void;
  onPaymentSuccess: (data: any) => void;
}

export function DirectPaymentPage({ language, itinerary, onBack, onPaymentSuccess }: DirectPaymentPageProps) {
  const [paymentMethod, setPaymentMethod] = useState<'standard' | 'sublime' | 'mobilemoney' | null>(null);
  const [paymentStep, setPaymentStep] = useState<'method' | 'details' | 'processing' | 'success'>('method');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [mobileOperator, setMobileOperator] = useState<'orange' | 'mtn' | 'moov' | 'wave' | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');

  // Calculer le prix total de l'itinéraire
  const calculateTotalPrice = () => {
    let total = 0;
    itinerary.days.forEach(day => {
      day.activities.forEach(activity => {
        if (activity.price) {
          total += activity.price;
        }
      });
    });
    return total;
  };

  const totalAmount = calculateTotalPrice();
  const virtualCardDiscount = 0.30;
  const discountedAmount = paymentMethod === 'sublime' ? totalAmount * (1 - virtualCardDiscount) : totalAmount;
  const savedAmount = paymentMethod === 'sublime' ? totalAmount * virtualCardDiscount : 0;

  // Générer le QR code et le numéro de facture
  useEffect(() => {
    if (paymentStep === 'success') {
      const invoice = `CI-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setInvoiceNumber(invoice);
      
      const qrData = JSON.stringify({
        invoice: invoice,
        amount: totalAmount,
        itinerary: itinerary.title,
        date: new Date().toISOString(),
        destinations: itinerary.destinations.join(', '),
      });
      
      QRCode.toDataURL(qrData, { width: 300, margin: 2 })
        .then(url => setQrCodeUrl(url))
        .catch(err => console.error('Erreur génération QR code:', err));
    }
  }, [paymentStep, totalAmount, itinerary]);

  const handlePayment = () => {
    setPaymentStep('processing');
    
    setTimeout(() => {
      setPaymentStep('success');
    }, 2500);
  };

  const downloadInvoice = () => {
    const invoiceData = `
═════════════════════════════════════════
        ${BRAND_NAME}
         FACTURE DE VOYAGE
═════════════════════════════════════════

N° Facture: ${invoiceNumber}
Date: ${new Date().toLocaleString('fr-FR')}

─────────────────────────────────────────
DÉTAILS DE L'ITINÉRAIRE
─────────────────────────────────────────

Titre: ${itinerary.title}
Date de début: ${new Date(itinerary.startDate).toLocaleDateString('fr-FR')}
Durée: ${itinerary.days.length} jour(s)

Destinations:
${itinerary.destinations.map((dest, idx) => `  ${idx + 1}. ${dest}`).join('\n')}

─────────────────────────────────────────
DÉTAIL DES ACTIVITÉS
─────────────────────────────────────────
${(itinerary.days as any[]).map(day => `
Jour ${day.dayNumber ?? day.day}: ${day.city || day.title || `Jour ${day.dayNumber ?? day.day}`}
${(day.activities as any[]).map(act => {
  const label = act.name ?? act.activity;
  if (act.price && act.price > 0) {
    return `  • ${label} - ${act.price.toLocaleString()} FCFA`;
  }
  return `  • ${label}`;
}).join('\n')}
`).join('\n')}

─────────────────────────────────────────
MONTANT TOTAL: ${totalAmount.toLocaleString()} FCFA
─────────────────────────────────────────

Mode de paiement: ${paymentMethod === 'sublime' ? `Carte ${BRAND_NAME}` : paymentMethod === 'mobilemoney' ? 'Mobile Money' : 'Carte bancaire standard'}
Statut: PAYÉ ✓

═════════════════════════════════════════
    Merci d'avoir choisi ${BRAND_NAME}
      Bon voyage en Côte d'Ivoire ! 🇨🇮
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

  const texts = {
    fr: {
      title: 'Paiement de l\'itinéraire',
      chooseMethod: 'Choisissez votre mode de paiement',
      virtualCard: `Carte virtuelle ${BRAND_NAME}`,
      standardCard: 'Carte bancaire',
      standardDesc: 'Visa, Mastercard, etc.',
      mobileMoney: 'Mobile Money',
      mobileMoneyDesc: 'Payer avec votre compte Mobile Money',
      totalAmount: 'Montant total',
      continue: 'Continuer',
      cardDetails: 'Informations de la carte',
      cardNumber: 'Numéro de carte',
      expiry: 'MM/AA',
      cvv: 'CVV',
      cardHolder: 'Nom du titulaire',
      pay: 'Payer maintenant',
      processing: 'Traitement en cours...',
      success: 'Paiement réussi !',
      successDesc: 'Votre itinéraire est confirmé',
      invoice: 'N° Facture',
      downloadInvoice: 'Télécharger la facture',
      scanQR: 'Scannez ce QR code chez les prestataires',
      backToItineraries: 'Retour aux itinéraires',
    },
    en: {
      title: 'Itinerary payment',
      chooseMethod: 'Choose your payment method',
      virtualCard: `${BRAND_NAME} virtual card`,
      standardCard: 'Bank card',
      standardDesc: 'Visa, Mastercard, etc.',
      mobileMoney: 'Mobile Money',
      mobileMoneyDesc: 'Pay with your Mobile Money account',
      totalAmount: 'Total amount',
      continue: 'Continue',
      cardDetails: 'Card information',
      cardNumber: 'Card number',
      expiry: 'MM/YY',
      cvv: 'CVV',
      cardHolder: 'Cardholder name',
      pay: 'Pay now',
      processing: 'Processing...',
      success: 'Payment successful!',
      successDesc: 'Your itinerary is confirmed',
      invoice: 'Invoice No.',
      downloadInvoice: 'Download invoice',
      scanQR: 'Scan this QR code at service providers',
      backToItineraries: 'Back to itineraries',
    },
    ar: {
      title: 'دفع المسار',
      chooseMethod: 'اختر طريقة الدفع',
      virtualCard: `بطاقة ${BRAND_NAME} الافتراضية`,
      standardCard: 'بطاقة بنكية',
      standardDesc: 'Visa, Mastercard, إلخ',
      mobileMoney: 'Mobile Money',
      mobileMoneyDesc: 'ادفع باستخدام حسابك Mobile Money',
      totalAmount: 'المبلغ الإجمالي',
      continue: 'متابعة',
      cardDetails: 'معلومات البطاقة',
      cardNumber: 'رقم البطاقة',
      expiry: 'MM/YY',
      cvv: 'CVV',
      cardHolder: 'اسم حامل البطاقة',
      pay: 'ادفع الآن',
      processing: 'جاري المعالجة...',
      success: 'تم الدفع بنجاح!',
      successDesc: 'تم تأكيد مسارك',
      invoice: 'رقم الفاتورة',
      downloadInvoice: 'تنزيل الفاتورة',
      scanQR: 'امسح رمز QR هذا لدى مقدمي الخدمات',
      backToItineraries: 'العودة إلى المسارات',
    },
  };

  const t = texts[language];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white px-6 py-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">{t.title}</h1>
            <p className="text-sm text-white/90">{itinerary.title}</p>
          </div>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
          <p className="text-sm opacity-90 mb-1">{t.totalAmount}</p>
          <p className="text-3xl font-bold">{totalAmount.toLocaleString()} FCFA</p>
          {paymentMethod === 'sublime' && savedAmount > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 pt-3 border-t border-white/30"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm opacity-90">Réduction carte (30 %)</span>
                <span className="text-lg font-semibold">-{savedAmount.toLocaleString()} FCFA</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-90">Montant à payer</span>
                <span className="text-2xl font-bold text-green-300">{discountedAmount.toLocaleString()} FCFA</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Payment Step: Method Selection */}
      {paymentStep === 'method' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 space-y-4"
        >
          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-4">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Méthode de paiement' : language === 'en' ? 'Payment method' : 'طريقة الدفع'}
            </h3>

            {/* Carte virtuelle recommandée avec une réduction de 30 % */}
            <button
              onClick={() => setPaymentMethod('sublime')}
              className={`w-full p-4 rounded-xl border-2 transition-all relative ${
                paymentMethod === 'sublime'
                  ? 'border-[#FF8C00] bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              {/* Badge Économie */}
              <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                -30%
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#FF8C00] to-orange-600 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">{t.virtualCard}</p>
                    <p className="text-xs text-[#FF8C00]">Recommandé • Économisez 30%</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'sublime' 
                    ? 'border-[#FF8C00] bg-[#FF8C00]' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'sublime' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>

            {/* Credit Card */}
            <button
              onClick={() => setPaymentMethod('standard')}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'standard'
                  ? 'border-[#FF8C00] bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">
                      {language === 'fr' ? 'Carte bancaire' : language === 'en' ? 'Bank card' : 'بطاقة بنكية'}
                    </p>
                    <p className="text-xs text-gray-500">Visa, Mastercard</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'standard' 
                    ? 'border-[#FF8C00] bg-[#FF8C00]' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'standard' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>

            {/* Mobile Money */}
            <button
              onClick={() => setPaymentMethod('mobilemoney')}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                paymentMethod === 'mobilemoney'
                  ? 'border-[#FF8C00] bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-800 font-semibold">Mobile Money</p>
                    <p className="text-xs text-gray-500">Orange Money, MTN, Moov, Wave</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'mobilemoney' 
                    ? 'border-[#FF8C00] bg-[#FF8C00]' 
                    : 'border-gray-300'
                }`}>
                  {paymentMethod === 'mobilemoney' && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </button>
          </div>

          {/* Informations sur la carte virtuelle */}
          {paymentMethod === 'sublime' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 mb-1">
                    {language === 'fr' 
                      ? `Économisez 30 % avec la carte ${BRAND_NAME} !`
                      : language === 'en'
                      ? `Save 30% with the ${BRAND_NAME} card!`
                      : `وفر 30٪ مع بطاقة ${BRAND_NAME}!`}
                  </p>
                  <p className="text-xs text-gray-600">
                    {language === 'fr'
                      ? 'Profitez d\'une réduction exclusive de 30% sur votre itinéraire.'
                      : language === 'en'
                      ? 'Enjoy an exclusive 30% discount on your itinerary.'
                      : 'استمتع بخصم حصري 30٪ على مسارك.'}
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {language === 'fr' ? 'Prix original' : language === 'en' ? 'Original price' : 'السعر الأصلي'}
                  </span>
                  <span className="text-gray-800 font-semibold">{totalAmount.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">
                    {language === 'fr' ? 'Réduction (30%)' : language === 'en' ? 'Discount (30%)' : 'خصم (30٪)'}
                  </span>
                  <span className="text-green-600 font-semibold">-{savedAmount.toLocaleString()} FCFA</span>
                </div>
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-800 font-semibold">
                      {language === 'fr' ? 'Total à payer' : language === 'en' ? 'Total to pay' : 'المجموع المطلوب'}
                    </span>
                    <span className="text-[#FF8C00] font-bold text-lg">{discountedAmount.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-md space-y-3">
            <h3 className="text-lg text-gray-800 mb-4">
              {language === 'fr' ? 'Récapitulatif' : language === 'en' ? 'Summary' : 'ملخص'}
            </h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Itinéraire' : language === 'en' ? 'Itinerary' : 'المسار'}</span>
                <span className="font-semibold text-gray-800">{itinerary.title}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Durée' : language === 'en' ? 'Duration' : 'المدة'}</span>
                <span>{itinerary.days.length} {language === 'fr' ? 'jour(s)' : language === 'en' ? 'day(s)' : 'يوم (أيام)'}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{language === 'fr' ? 'Destinations' : language === 'en' ? 'Destinations' : 'الوجهات'}</span>
                <span>{itinerary.destinations.length}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-3 mt-3">
              {paymentMethod === 'sublime' ? (
                <>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>{language === 'fr' ? 'Sous-total' : language === 'en' ? 'Subtotal' : 'المجموع الفرعي'}</span>
                    <span>{totalAmount.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600 mb-3">
                    <span>{language === 'fr' ? 'Réduction carte' : language === 'en' ? 'Card discount' : 'خصم البطاقة'}</span>
                    <span>-{savedAmount.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-xl">
                    <span className="text-gray-800 font-semibold">Total</span>
                    <span className="text-[#FF8C00] font-semibold">
                      {discountedAmount.toLocaleString()} FCFA
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between text-xl">
                  <span className="text-gray-800 font-semibold">Total</span>
                  <span className="text-[#FF8C00] font-semibold">
                    {totalAmount.toLocaleString()} FCFA
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={() => setPaymentStep('details')}
            disabled={!paymentMethod}
            className={`w-full py-4 rounded-xl text-lg text-white transition-all ${
              !paymentMethod
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#FF8C00] to-orange-600 hover:shadow-xl active:scale-95'
            }`}
          >
            {language === 'fr' ? 'Continuer' : language === 'en' ? 'Continue' : 'متابعة'}
          </button>

          <p className="text-xs text-center text-gray-500">
            {language === 'fr'
              ? 'En confirmant, vous acceptez nos conditions générales de vente'
              : language === 'en'
              ? 'By confirming, you accept our terms and conditions'
              : 'من خلال التأكيد، أنت توافق على شروطنا وأحكامنا'}
          </p>
        </motion.div>
      )}

      {/* Payment Step: Card Details */}
      {paymentStep === 'details' && paymentMethod !== 'mobilemoney' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">{t.cardDetails}</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.cardNumber}
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
                  const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                  if (value.length <= 16) setCardNumber(formatted);
                }}
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF8C00] focus:outline-none transition-colors"
                maxLength={19}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.expiry}
                </label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length >= 2) {
                      value = value.slice(0, 2) + '/' + value.slice(2, 4);
                    }
                    if (value.length <= 5) setCardExpiry(value);
                  }}
                  placeholder="MM/AA"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF8C00] focus:outline-none transition-colors"
                  maxLength={5}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.cvv}
                </label>
                <input
                  type="text"
                  value={cardCVV}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 3) setCardCVV(value);
                  }}
                  placeholder="123"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF8C00] focus:outline-none transition-colors"
                  maxLength={3}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.cardHolder}
              </label>
              <input
                type="text"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                placeholder="JOHN DOE"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF8C00] focus:outline-none transition-colors"
              />
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={handlePayment}
                disabled={!cardNumber || !cardExpiry || !cardCVV || !cardHolder}
                className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
              >
                <CreditCard className="w-5 h-5" />
                {t.pay} • {discountedAmount.toLocaleString()} FCFA
                {paymentMethod === 'sublime' && savedAmount > 0 && (
                  <span className="ml-1 text-xs bg-green-400 text-green-900 px-2 py-0.5 rounded-full">
                    -{savedAmount.toLocaleString()} FCFA
                  </span>
                )}
              </button>

              <button
                onClick={() => setPaymentStep('method')}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
              >
                Retour
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Payment Step: Mobile Money Details */}
      {paymentStep === 'details' && paymentMethod === 'mobilemoney' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              {language === 'fr' ? 'Paiement Mobile Money' : language === 'en' ? 'Mobile Money Payment' : 'دفع Mobile Money'}
            </h2>

            {/* Sélection de l'opérateur */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                {language === 'fr' ? 'Choisissez votre opérateur' : language === 'en' ? 'Choose your operator' : 'اختر المشغل الخاص بك'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setMobileOperator('orange')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    mobileOperator === 'orange'
                      ? 'border-[#FF8C00] bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      mobileOperator === 'orange' ? 'bg-[#FF8C00]' : 'bg-orange-100'
                    }`}>
                      <Phone className={`w-6 h-6 ${mobileOperator === 'orange' ? 'text-white' : 'text-[#FF8C00]'}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">Orange Money</span>
                  </div>
                </button>

                <button
                  onClick={() => setMobileOperator('mtn')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    mobileOperator === 'mtn'
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      mobileOperator === 'mtn' ? 'bg-yellow-500' : 'bg-yellow-100'
                    }`}>
                      <Phone className={`w-6 h-6 ${mobileOperator === 'mtn' ? 'text-white' : 'text-yellow-600'}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">MTN Money</span>
                  </div>
                </button>

                <button
                  onClick={() => setMobileOperator('moov')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    mobileOperator === 'moov'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      mobileOperator === 'moov' ? 'bg-blue-500' : 'bg-blue-100'
                    }`}>
                      <Phone className={`w-6 h-6 ${mobileOperator === 'moov' ? 'text-white' : 'text-blue-600'}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">Moov Money</span>
                  </div>
                </button>

                <button
                  onClick={() => setMobileOperator('wave')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    mobileOperator === 'wave'
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      mobileOperator === 'wave' ? 'bg-pink-500' : 'bg-pink-100'
                    }`}>
                      <Phone className={`w-6 h-6 ${mobileOperator === 'wave' ? 'text-white' : 'text-pink-600'}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">Wave</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Numéro de téléphone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'fr' ? 'Numéro de téléphone' : language === 'en' ? 'Phone number' : 'رقم الهاتف'}
              </label>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  if (value.length <= 10) setMobileNumber(value);
                }}
                placeholder="0707070707"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF8C00] focus:outline-none transition-colors"
                maxLength={10}
              />
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={handlePayment}
                disabled={!mobileOperator || !mobileNumber || mobileNumber.length < 10}
                className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
              >
                <Phone className="w-5 h-5" />
                {t.pay} • {totalAmount.toLocaleString()} FCFA
              </button>

              <button
                onClick={() => setPaymentStep('method')}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-all"
              >
                Retour
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Payment Step: Processing */}
      {paymentStep === 'processing' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl p-8 text-center max-w-sm w-full"
          >
            <div className="w-16 h-16 bg-[#FF8C00]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <CreditCard className="w-8 h-8 text-[#FF8C00]" />
              </motion.div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.processing}</h3>
            <p className="text-sm text-gray-600">Veuillez patienter...</p>
          </motion.div>
        </motion.div>
      )}

      {/* Payment Step: Success */}
      {paymentStep === 'success' && (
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
              <h2 className="text-2xl font-bold mb-2">{t.success}</h2>
              <p className="text-white/90">{t.successDesc}</p>
            </div>

            {/* Payment Details */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">{t.invoice}</span>
                  <span className="font-mono font-semibold text-[#FF8C00]">{invoiceNumber}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Itinéraire</span>
                  <span className="font-semibold text-gray-800">{itinerary.title}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Montant</span>
                  <span className="font-bold text-xl text-gray-800">{totalAmount.toLocaleString()} FCFA</span>
                </div>
              </div>

              {/* QR Code */}
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center">
                <p className="text-sm text-gray-600 mb-4">{t.scanQR}</p>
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
                  {t.downloadInvoice}
                </button>

                <button
                  onClick={() => {
                    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
                    onPaymentSuccess({
                      itineraryTitle: itinerary.title,
                      totalAmount: totalAmount,
                      transactionId: transactionId,
                      paymentMethod: paymentMethod,
                    });
                  }}
                  className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all font-semibold"
                >
                  {t.backToItineraries}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
