import { motion } from 'motion/react';
import { Eye, EyeOff, Plus, ArrowLeftRight, Gift, Clock, TrendingUp, Smartphone, Menu } from 'lucide-react';
import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { BRAND_NAME, BrandLogo } from './BrandLogo';

interface VirtualCardPageProps {
  language: 'fr' | 'en' | 'ar';
  onNavigate: (page: string) => void;
  onOpenMenu: () => void;
}

const paymentMethods = [
  { id: 'orange', name: 'Orange Money', icon: '', color: 'from-orange-500 to-orange-600' },
  { id: 'mtn', name: 'MTN Money', icon: '', color: 'from-yellow-500 to-yellow-600' },
  { id: 'moov', name: 'Moov Money', icon: '', color: 'from-blue-500 to-blue-600' },
  { id: 'wave', name: 'Wave', icon: '', color: 'from-cyan-500 to-cyan-600' },
  { id: 'visa', name: 'Carte Visa', icon: '', color: 'from-gray-600 to-gray-700' },
];

const initialTransactions = [
  { id: 1, name: 'Hôtel Ivoire', amount: '-65,000 CFA', date: '18 Jan 2026', type: 'hotel', status: 'completed' },
  { id: 2, name: 'Restaurant Maquis', amount: '-12,500 CFA', date: '17 Jan 2026', type: 'restaurant', status: 'completed' },
  { id: 3, name: 'Rechargement Orange Money', amount: '+100,000 CFA', date: '15 Jan 2026', type: 'recharge', status: 'completed' },
  { id: 4, name: 'Guide touristique Assinie', amount: '-25,000 CFA', date: '14 Jan 2026', type: 'activity', status: 'completed' },
  { id: 5, name: 'Rechargement Wave', amount: '+50,000 CFA', date: '12 Jan 2026', type: 'recharge', status: 'completed' },
];

const benefits = [
  { title: 'Réductions partenaires', description: 'Jusqu\'à 20% chez nos partenaires', icon: Gift },
  { title: 'Points fidélité', description: '1 point = 1 CFA dépensé', icon: TrendingUp },
  { title: 'Accès prioritaire', description: 'Réservations en priorité', icon: Clock },
];

export function VirtualCardPage({ language, onNavigate, onOpenMenu }: VirtualCardPageProps) {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [showRatesModal, setShowRatesModal] = useState(false);
  const [showBenefitsModal, setShowBenefitsModal] = useState(false);

  const [balance, setBalance] = useState(147500);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [showAllTransactions, setShowAllTransactions] = useState(false);
  const [rechargeMethod, setRechargeMethod] = useState<(typeof paymentMethods)[number] | null>(null);
  const loyaltyPoints = 52340;
  const rechargeAmounts = [10000, 25000, 50000, 100000];

  const closeRecharge = () => {
    setShowRechargeModal(false);
    setRechargeMethod(null);
  };

  const confirmRecharge = (amount: number) => {
    if (!rechargeMethod) return;
    setBalance(prev => prev + amount);
    setTransactions(prev => [
      {
        id: Date.now(),
        name: `Rechargement ${rechargeMethod.name}`,
        amount: `+${amount.toLocaleString()} CFA`,
        date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
        type: 'recharge',
        status: 'completed',
      },
      ...prev,
    ]);
    closeRecharge();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#FF8C00] text-white px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onOpenMenu}
            className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl">
            {language === 'fr' ? 'Ma Carte Virtuelle' : language === 'en' ? 'My Virtual Card' : 'بطاقتي الافتراضية'}
          </h1>
          <div className="w-9"></div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Virtual Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-6"
        >
          <div className="bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 rounded-3xl p-6 text-white shadow-2xl">
            {/* Card Pattern Background */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl opacity-10">
              <div className="absolute -top-10 -right-10 w-40 h-40 border-8 border-white rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border-8 border-white rounded-full"></div>
            </div>

            <div className="relative z-10">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-8">
                <div>
                  <p className="text-white/80 text-sm mb-1">
                    {language === 'fr' ? 'Carte Virtuelle' : language === 'en' ? 'Virtual Card' : 'بطاقة افتراضية'}
                  </p>
                  <p className="text-xs text-white/60">VISA</p>
                </div>
                <BrandLogo className="w-28 min-w-0 shrink-0" />
              </div>

              {/* Card Number */}
              <div className="mb-6">
                <div className="flex gap-4 text-xl tracking-wider">
                  <span>••••</span>
                  <span>••••</span>
                  <span>••••</span>
                  <span>4892</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-white/60 text-xs mb-1">
                    {language === 'fr' ? 'Titulaire' : language === 'en' ? 'Cardholder' : 'حامل البطاقة'}
                  </p>
                  <p className="text-sm">{BRAND_NAME}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-xs mb-1">
                    {language === 'fr' ? 'Expire' : language === 'en' ? 'Expires' : 'تنتهي'}
                  </p>
                  <p className="text-sm">12/28</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-md mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">
              {language === 'fr' ? 'Solde disponible' : language === 'en' ? 'Available balance' : 'الرصيد المتاح'}
            </h3>
            <button
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors"
            >
              {balanceVisible ? <Eye className="w-5 h-5 text-gray-600" /> : <EyeOff className="w-5 h-5 text-gray-600" />}
            </button>
          </div>
          <div className="text-3xl text-gray-800 mb-2">
            {balanceVisible ? `${balance.toLocaleString()} CFA` : '••••••'}
          </div>
          <p className="text-sm text-gray-500">
            {language === 'fr' ? 'Points de fidélité:' : language === 'en' ? 'Loyalty points:' : 'نقاط الولاء:'}{' '}
            <span className="text-orange-600">{loyaltyPoints.toLocaleString()}</span>
          </p>
        </motion.div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => setShowRechargeModal(true)}
            className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <div className="bg-[#FF8C00] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <p className="text-xs text-gray-800 text-center">
              {language === 'fr' ? 'Recharger' : language === 'en' ? 'Top up' : 'إعادة شحن'}
            </p>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            onClick={() => setShowRatesModal(true)}
            className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <div className="bg-[#FF8C00] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
              <ArrowLeftRight className="w-6 h-6 text-white" />
            </div>
            <p className="text-xs text-gray-800 text-center">
              {language === 'fr' ? 'Taux' : language === 'en' ? 'Rates' : 'أسعار'}
            </p>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => setShowBenefitsModal(true)}
            className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <div className="bg-[#FF8C00] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <p className="text-xs text-gray-800 text-center">
              {language === 'fr' ? 'Avantages' : language === 'en' ? 'Benefits' : 'مزايا'}
            </p>
          </motion.button>
        </div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6"
        >
          <h4 className="text-orange-800 mb-2">
            {language === 'fr' ? 'Utilisable pour' : language === 'en' ? 'Can be used for' : 'يمكن استخدامها في'}
          </h4>
          <div className="space-y-1 text-sm text-orange-700">
            <p>✓ {language === 'fr' ? 'Paiements d\'activités' : language === 'en' ? 'Activity payments' : 'دفع الأنشطة'}</p>
            <p>✓ {language === 'fr' ? 'Restaurants partenaires' : language === 'en' ? 'Partner restaurants' : 'مطاعم شريكة'}</p>
            <p>✓ {language === 'fr' ? 'Hôtels partenaires' : language === 'en' ? 'Partner hotels' : 'فنادق شريكة'}</p>
          </div>
        </motion.div>

        {/* Transaction History */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl text-gray-800">
              {language === 'fr' ? 'Historique' : language === 'en' ? 'History' : 'سجل'}
            </h3>
            <button onClick={() => setShowAllTransactions(v => !v)} className="text-orange-600 text-sm">
              {showAllTransactions
                ? (language === 'fr' ? 'Réduire' : language === 'en' ? 'Show less' : 'عرض أقل')
                : (language === 'fr' ? 'Voir tout' : language === 'en' ? 'See all' : 'عرض الكل')}
            </button>
          </div>

          <div className="space-y-3">
            {(showAllTransactions ? transactions : transactions.slice(0, 3)).map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'recharge' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-orange-100 text-orange-600'
                  }`}>
                    {transaction.type === 'recharge' ? '↑' : '↓'}
                  </div>
                  <div>
                    <p className="text-gray-800 text-sm">{transaction.name}</p>
                    <p className="text-xs text-gray-500">{transaction.date}</p>
                  </div>
                </div>
                <div className={`text-sm ${
                  transaction.amount.startsWith('+') ? 'text-green-600' : 'text-gray-800'
                }`}>
                  {transaction.amount}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recharge Modal */}
      {showRechargeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={closeRecharge}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl w-full max-w-lg mx-auto p-6"
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            <h3 className="text-xl text-gray-800 mb-6">
              {rechargeMethod
                ? (language === 'fr' ? `Montant via ${rechargeMethod.name}` : language === 'en' ? `Amount via ${rechargeMethod.name}` : rechargeMethod.name)
                : (language === 'fr' ? 'Recharger ma carte' : language === 'en' ? 'Top up my card' : 'إعادة شحن بطاقتي')}
            </h3>

            {rechargeMethod ? (
              <div className="grid grid-cols-2 gap-3 mb-6">
                {rechargeAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => confirmRecharge(amount)}
                    className="bg-gray-50 rounded-xl py-4 text-gray-800 hover:bg-orange-50 hover:text-[#FF8C00] transition-colors"
                  >
                    {amount.toLocaleString()} CFA
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setRechargeMethod(method)}
                    className="w-full bg-gray-50 rounded-xl p-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-gray-800">{method.name}</span>
                    <span className="text-gray-400">›</span>
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={rechargeMethod ? () => setRechargeMethod(null) : closeRecharge}
              className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-colors"
            >
              {rechargeMethod
                ? (language === 'fr' ? 'Retour' : language === 'en' ? 'Back' : 'رجوع')
                : (language === 'fr' ? 'Annuler' : language === 'en' ? 'Cancel' : 'إلغاء')}
            </button>
          </motion.div>
        </div>
      )}

      {/* Rates Modal */}
      {showRatesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowRatesModal(false)}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl w-full max-w-lg mx-auto p-6"
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            <h3 className="text-xl text-gray-800 mb-6">
              {language === 'fr' ? 'Taux de change' : language === 'en' ? 'Exchange rates' : 'أسعار الصرف'}
            </h3>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">1 EUR</span>
                  <span className="text-gray-800">= 655.957 CFA</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">1 USD</span>
                  <span className="text-gray-800">= 600 CFA</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">1 GBP</span>
                  <span className="text-gray-800">= 750 CFA</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 text-center mb-4">
              {language === 'fr' ? 'Taux indicatifs - Mis à jour il y a 2 heures' : language === 'en' ? 'Indicative rates - Updated 2 hours ago' : 'أسعار إرشادية - تم التحديث منذ ساعتين'}
            </p>

            <button
              onClick={() => setShowRatesModal(false)}
              className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-colors"
            >
              {language === 'fr' ? 'Fermer' : language === 'en' ? 'Close' : 'إغلاق'}
            </button>
          </motion.div>
        </div>
      )}

      {/* Benefits Modal */}
      {showBenefitsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowBenefitsModal(false)}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl w-full max-w-lg mx-auto p-6"
          >
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            <h3 className="text-xl text-gray-800 mb-6">
              {language === 'fr' ? 'Avantages de la carte' : language === 'en' ? 'Card benefits' : 'مزايا البطاقة'}
            </h3>

            <div className="space-y-4 mb-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-orange-500 to-red-500 p-2 rounded-lg">
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-800 mb-1">{benefit.title}</h4>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 mb-4">
              <p className="text-sm text-orange-800 text-center">
                {language === 'fr' 
                  ? `Vous avez ${loyaltyPoints.toLocaleString()} points • Utilisez-les pour des réductions !` 
                  : language === 'en' 
                  ? `You have ${loyaltyPoints.toLocaleString()} points • Use them for discounts!` 
                  : `لديك ${loyaltyPoints.toLocaleString()} نقطة • استخدمها للحصول على خصومات!`}
              </p>
            </div>

            <button
              onClick={() => setShowBenefitsModal(false)}
              className="w-full bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-colors"
            >
              {language === 'fr' ? 'Fermer' : language === 'en' ? 'Close' : 'إغلاق'}
            </button>
          </motion.div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav active="card" onNavigate={onNavigate} language={language} />
    </div>
  );
}
