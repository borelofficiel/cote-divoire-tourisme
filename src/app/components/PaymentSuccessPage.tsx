import { motion } from 'motion/react';
import { CheckCircle, Download, QrCode, MapPin, Calendar, ArrowLeft, Home } from 'lucide-react';
import { useState, useEffect } from 'react';
import { BRAND_NAME } from './BrandLogo';

interface PaymentSuccessPageProps {
  language: 'fr' | 'en' | 'de' | 'es';
  itineraryTitle: string;
  totalAmount: number;
  transactionId: string;
  paymentMethod: 'sublime' | 'standard';
  onBack: () => void;
  onGoHome: () => void;
}

export function PaymentSuccessPage({
  language,
  itineraryTitle,
  totalAmount,
  transactionId,
  paymentMethod,
  onBack,
  onGoHome
}: PaymentSuccessPageProps) {
  const [showQRCode, setShowQRCode] = useState(false);

  const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const texts = {
    fr: {
      success: 'Paiement réussi !',
      thankYou: 'Merci pour votre paiement',
      invoice: 'Facture',
      transaction: 'Transaction',
      amount: 'Montant payé',
      date: 'Date',
      method: paymentMethod === 'sublime' ? `Carte ${BRAND_NAME}` : 'Carte bancaire',
      qrCode: 'QR Code de paiement',
      qrDesc: 'Présentez ce QR code chez chaque prestataire pour valider votre réservation',
      downloadInvoice: 'Télécharger la facture',
      showQR: 'Afficher le QR Code',
      hideQR: 'Masquer le QR Code',
      backToItinerary: 'Retour à l\'itinéraire',
      goHome: 'Retour à l\'accueil',
      advantage: paymentMethod === 'sublime' ? `Vous avez économisé 30 % avec ${BRAND_NAME}` : '',
      saved: 'Économisé',
    },
    en: {
      success: 'Payment successful!',
      thankYou: 'Thank you for your payment',
      invoice: 'Invoice',
      transaction: 'Transaction',
      amount: 'Amount paid',
      date: 'Date',
      method: paymentMethod === 'sublime' ? `${BRAND_NAME} card` : 'Bank card',
      qrCode: 'Payment QR Code',
      qrDesc: 'Show this QR code at each service provider to validate your booking',
      downloadInvoice: 'Download invoice',
      showQR: 'Show QR Code',
      hideQR: 'Hide QR Code',
      backToItinerary: 'Back to itinerary',
      goHome: 'Back to home',
      advantage: paymentMethod === 'sublime' ? `You saved 30% with ${BRAND_NAME}` : '',
      saved: 'Saved',
    },
    de: {
      success: 'Zahlung erfolgreich!',
      thankYou: 'Vielen Dank für Ihre Zahlung',
      invoice: 'Rechnung',
      transaction: 'Transaktion',
      amount: 'Gezahlter Betrag',
      date: 'Datum',
      method: paymentMethod === 'sublime' ? `${BRAND_NAME} Karte` : 'Bankkarte',
      qrCode: 'Zahlungs-QR-Code',
      qrDesc: 'Zeigen Sie diesen QR-Code bei jedem Dienstleister, um Ihre Buchung zu bestätigen',
      downloadInvoice: 'Rechnung herunterladen',
      showQR: 'QR-Code anzeigen',
      hideQR: 'QR-Code ausblenden',
      backToItinerary: 'Zurück zur Reiseroute',
      goHome: 'Zurück zur Startseite',
      advantage: paymentMethod === 'sublime' ? `Sie haben 30 % mit ${BRAND_NAME} gespart` : '',
      saved: 'Gespart',
    },
    es: {
      success: '¡Pago exitoso!',
      thankYou: 'Gracias por su pago',
      invoice: 'Factura',
      transaction: 'Transacción',
      amount: 'Monto pagado',
      date: 'Fecha',
      method: paymentMethod === 'sublime' ? `Tarjeta ${BRAND_NAME}` : 'Tarjeta bancaria',
      qrCode: 'Código QR de pago',
      qrDesc: 'Presente este código QR en cada proveedor para validar su reserva',
      downloadInvoice: 'Descargar factura',
      showQR: 'Mostrar código QR',
      hideQR: 'Ocultar código QR',
      backToItinerary: 'Volver al itinerario',
      goHome: 'Volver al inicio',
      advantage: paymentMethod === 'sublime' ? `Ahorró un 30 % con ${BRAND_NAME}` : '',
      saved: 'Ahorrado',
    },
  };

  const t = texts[language];
  const discount = paymentMethod === 'sublime' ? totalAmount * 0.3 : 0;

  const downloadInvoice = () => {
    // Simuler le téléchargement de la facture
    const invoiceData = `
      FACTURE - ${BRAND_NAME}
      ================================
      
      Numéro de facture: ${invoiceNumber}
      Date: ${currentDate}
      Transaction: ${transactionId}
      
      Itinéraire: ${itineraryTitle}
      Montant: ${totalAmount.toLocaleString()} FCFA
      ${paymentMethod === 'sublime' ? `Réduction carte ${BRAND_NAME} : -${discount.toLocaleString()} FCFA` : ''}
      ${paymentMethod === 'sublime' ? `Total payé: ${(totalAmount - discount).toLocaleString()} FCFA` : ''}
      
      Méthode de paiement: ${t.method}
      
      Merci de votre confiance!
    `;
    
    const blob = new Blob([invoiceData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `facture-${invoiceNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 pb-20">
      {/* Success Animation */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 pt-12 pb-20">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="bg-white rounded-full p-6 mb-4">
            <CheckCircle className="w-20 h-20 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-center mb-2">{t.success}</h1>
          <p className="text-white/90 text-center">{t.thankYou}</p>
        </motion.div>
      </div>

      {/* Payment Details */}
      <div className="px-6 -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Invoice Header */}
          <div className="bg-gradient-to-r from-[#FF8C00] to-orange-600 text-white px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{t.invoice}</p>
                <p className="text-xl font-bold">{invoiceNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">{t.date}</p>
                <p className="font-semibold">{currentDate}</p>
              </div>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="p-6 space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Itinéraire</p>
              <p className="text-lg font-semibold text-gray-800">{itineraryTitle}</p>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">{t.amount}:</span>
                <span className="text-xl font-bold text-gray-800">
                  {totalAmount.toLocaleString()} FCFA
                </span>
              </div>

              {paymentMethod === 'sublime' && discount > 0 && (
                <>
                  <div className="flex items-center justify-between mb-2 text-green-600">
                    <span className="text-sm">{t.saved} (30%):</span>
                    <span className="text-lg font-bold">-{discount.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-800 font-semibold">Total payé:</span>
                    <span className="text-2xl font-bold text-[#FF8C00]">
                      {(totalAmount - discount).toLocaleString()} FCFA
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">{t.transaction}:</span>
                <span className="text-gray-800 font-mono">{transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Méthode:</span>
                <span className="text-gray-800">{t.method}</span>
              </div>
            </div>

            {paymentMethod === 'sublime' && t.advantage && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <p className="text-sm text-green-700 font-medium">{t.advantage}</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* QR Code Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <button
            onClick={() => setShowQRCode(!showQRCode)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="bg-[#FF8C00] bg-opacity-10 p-3 rounded-lg">
                <QrCode className="w-6 h-6 text-[#FF8C00]" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800">{t.qrCode}</p>
                <p className="text-sm text-gray-500">{showQRCode ? t.hideQR : t.showQR}</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: showQRCode ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          </button>

          {showQRCode && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gray-200 px-6 py-6"
            >
              <p className="text-sm text-gray-600 text-center mb-4">{t.qrDesc}</p>
              
              {/* QR Code Display */}
              <div className="bg-white border-4 border-[#FF8C00] rounded-2xl p-6 mx-auto max-w-xs">
                <div className="bg-gray-100 aspect-square rounded-xl flex items-center justify-center">
                  {/* Simuler un QR code avec du texte */}
                  <div className="text-center">
                    <QrCode className="w-48 h-48 text-gray-800 mx-auto mb-4" />
                    <p className="text-xs text-gray-600 font-mono break-all px-4">
                      {transactionId}
                    </p>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm font-semibold text-gray-800">{itineraryTitle}</p>
                  <p className="text-xs text-gray-500 mt-1">{invoiceNumber}</p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <button
            onClick={downloadInvoice}
            className="w-full bg-[#FF8C00] text-white py-4 rounded-xl hover:bg-[#FF8C00]/90 transition-all flex items-center justify-center gap-2 shadow-md"
          >
            <Download className="w-5 h-5" />
            {t.downloadInvoice}
          </button>

          <button
            onClick={onBack}
            className="w-full bg-gray-200 text-gray-800 py-4 rounded-xl hover:bg-gray-300 transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.backToItinerary}
          </button>

          <button
            onClick={onGoHome}
            className="w-full bg-white border-2 border-gray-200 text-gray-800 py-4 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            {t.goHome}
          </button>
        </div>
      </div>
    </div>
  );
}
