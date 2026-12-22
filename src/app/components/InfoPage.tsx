import { ArrowLeft, Menu, Mail, Phone } from 'lucide-react';
import { BottomNav } from './BottomNav';

type Lang = 'fr' | 'en' | 'de' | 'es';
type Topic = 'help' | 'privacy' | 'terms';

interface InfoPageProps {
  topic: Topic;
  language: Lang;
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

const content: Record<Topic, Record<'fr' | 'en', { title: string; sections: { heading: string; body: string }[] }>> = {
  help: {
    fr: {
      title: 'Aide & Support',
      sections: [
        { heading: 'Réserver un service', body: 'Depuis Destinations, Explorer ou Autour de moi, ouvrez une fiche puis appuyez sur Réserver. Vous recevez une facture et un QR code à présenter au prestataire.' },
        { heading: 'Payer un itinéraire', body: "Dans l'onglet Voyage, choisissez un itinéraire recommandé ou créez le vôtre, puis payez l'ensemble du parcours en une seule fois." },
        { heading: 'Carte virtuelle', body: "Rechargez votre carte par Orange Money, MTN Money, Moov Money ou Wave pour profiter de 30 % de réduction sur vos itinéraires." },
      ],
    },
    en: {
      title: 'Help & Support',
      sections: [
        { heading: 'Book a service', body: 'From Destinations, Explore or Around me, open a listing and tap Book. You receive an invoice and a QR code to show the provider.' },
        { heading: 'Pay for an itinerary', body: 'In the Trips tab, pick a recommended itinerary or create your own, then pay for the whole journey at once.' },
        { heading: 'Virtual card', body: 'Top up your card with Orange Money, MTN Money, Moov Money or Wave to get 30% off your itineraries.' },
      ],
    },
  },
  privacy: {
    fr: {
      title: 'Confidentialité',
      sections: [
        { heading: 'Données collectées', body: "Nous utilisons uniquement les informations nécessaires à vos réservations : nom, e-mail, téléphone et préférences de voyage." },
        { heading: 'Utilisation', body: "Vos données servent à confirmer vos réservations et à vous transmettre vos factures. Elles ne sont pas revendues." },
        { heading: 'Vos droits', body: "Vous pouvez demander l'accès, la correction ou la suppression de vos données en contactant notre support." },
      ],
    },
    en: {
      title: 'Privacy',
      sections: [
        { heading: 'Data we collect', body: 'We only use the information needed for your bookings: name, email, phone and travel preferences.' },
        { heading: 'How we use it', body: 'Your data is used to confirm bookings and send invoices. It is never sold.' },
        { heading: 'Your rights', body: 'You can request access, correction or deletion of your data by contacting support.' },
      ],
    },
  },
  terms: {
    fr: {
      title: "Conditions d'utilisation",
      sections: [
        { heading: 'Réservations', body: "Une réservation est confirmée après paiement. La facture et le QR code font foi auprès des prestataires." },
        { heading: 'Paiements', body: "Les paiements par carte virtuelle, carte bancaire et Mobile Money sont sécurisés. Les prix sont indiqués en FCFA." },
        { heading: 'Responsabilité', body: "Côte d'Ivoire Tourisme met en relation les voyageurs et les prestataires référencés et veille à la qualité des informations publiées." },
      ],
    },
    en: {
      title: 'Terms of use',
      sections: [
        { heading: 'Bookings', body: 'A booking is confirmed once paid. The invoice and QR code are valid proof with providers.' },
        { heading: 'Payments', body: 'Virtual card, bank card and Mobile Money payments are secured. Prices are shown in FCFA.' },
        { heading: 'Liability', body: "Côte d'Ivoire Tourisme connects travellers with listed providers and works to keep published information accurate." },
      ],
    },
  },
};

export function InfoPage({ topic, language, onBack, onNavigate, onOpenMenu }: InfoPageProps) {
  const page = content[topic][language === 'fr' ? 'fr' : 'en'];
  const fr = language === 'fr';

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-[#FF8C00] text-white px-6 py-6">
        <div className="flex items-center justify-between">
          <button onClick={onBack} aria-label={fr ? 'Retour' : 'Back'} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl">{page.title}</h1>
          <button onClick={onOpenMenu} aria-label="Menu" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {page.sections.map((section) => (
          <section key={section.heading} className="bg-white rounded-2xl shadow-md p-5">
            <h2 className="text-gray-800 mb-2">{section.heading}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{section.body}</p>
          </section>
        ))}

        {topic === 'help' && (
          <section className="bg-white rounded-2xl shadow-md p-5 space-y-3">
            <h2 className="text-gray-800">{fr ? 'Nous contacter' : 'Contact us'}</h2>
            <a href="mailto:contact@cotedivoire-tourisme.ci" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#FF8C00]">
              <Mail className="w-5 h-5 text-[#FF8C00]" /> contact@cotedivoire-tourisme.ci
            </a>
            <a href="tel:+22527200000" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#FF8C00]">
              <Phone className="w-5 h-5 text-[#FF8C00]" /> +225 27 20 00 00 00
            </a>
          </section>
        )}

        {topic !== 'help' && (
          <button onClick={() => onNavigate('help')} className="w-full bg-[#FF8C00] text-white py-3 rounded-xl hover:shadow-lg transition-all">
            {fr ? 'Contacter le support' : 'Contact support'}
          </button>
        )}
      </div>

      <BottomNav active="profile" onNavigate={onNavigate} language={language} />
    </div>
  );
}
