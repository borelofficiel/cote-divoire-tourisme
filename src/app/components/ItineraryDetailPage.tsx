import { ArrowLeft, Calendar, Clock, CreditCard, Download, Map, MapPin } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { BRAND_NAME } from './BrandLogo';

type Lang = 'fr' | 'en' | 'de' | 'es';

interface ItineraryDetailPageProps {
  language: Lang;
  itinerary: any;
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
}

// Accepte aussi bien un itinéraire créé par l'utilisateur qu'un itinéraire recommandé.
function normalize(itinerary: any) {
  const days = (itinerary.days ?? []).map((day: any, index: number) => ({
    id: day.id ?? index,
    number: day.dayNumber ?? day.day ?? index + 1,
    label: day.city || day.title || '',
    date: day.date as string | undefined,
    activities: (day.activities ?? []).map((a: any, i: number) => ({
      id: a.id ?? i,
      name: a.name ?? a.activity,
      time: a.time as string | undefined,
      price: Number(a.price) || 0,
    })),
  }));
  const total = days.reduce((sum: number, d: any) => sum + d.activities.reduce((s: number, a: any) => s + a.price, 0), 0);
  return { days, total, isCustom: Boolean(itinerary.createdAt) };
}

export function ItineraryDetailPage({ language, itinerary, onBack, onNavigate }: ItineraryDetailPageProps) {
  const fr = language === 'fr';
  const { days, total, isCustom } = normalize(itinerary);

  const download = () => {
    const text = [
      `${BRAND_NAME} - ${itinerary.title}`,
      '',
      ...days.flatMap((d: any) => [
        `Jour ${d.number}${d.label ? ` - ${d.label}` : ''}`,
        ...d.activities.map((a: any) => `  • ${a.name}${a.price ? ` - ${a.price.toLocaleString()} FCFA` : ''}`),
        '',
      ]),
      `Total: ${total.toLocaleString()} FCFA`,
    ].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `Itineraire_${String(itinerary.title).replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-40">
      <div className="bg-[#FF8C00] text-white px-6 py-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} aria-label={fr ? 'Retour' : 'Back'} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl truncate">{itinerary.title}</h1>
            <p className="text-sm text-white/90 flex items-center gap-3">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{days.length} {fr ? 'jour(s)' : 'day(s)'}</span>
              {itinerary.startDate && (
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(itinerary.startDate).toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short' })}</span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {itinerary.destinations?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {itinerary.destinations.map((d: string) => (
              <span key={d} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs flex items-center gap-1">
                <MapPin className="w-3 h-3" />{d}
              </span>
            ))}
          </div>
        )}

        {days.map((day: any) => (
          <section key={day.id} className="bg-white rounded-2xl shadow-md p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-orange-100 text-[#FF8C00] w-8 h-8 rounded-full flex items-center justify-center text-sm">{day.number}</div>
              <div>
                <h2 className="text-gray-800">{day.label || `${fr ? 'Jour' : 'Day'} ${day.number}`}</h2>
                {day.date && <p className="text-xs text-gray-500">{day.date}</p>}
              </div>
            </div>
            <ul className="space-y-2">
              {day.activities.map((a: any) => (
                <li key={a.id} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{a.time && <span className="text-gray-400 mr-2">{a.time}</span>}{a.name}</span>
                  {a.price > 0 && <span className="text-[#FF8C00] whitespace-nowrap">{a.price.toLocaleString()} FCFA</span>}
                </li>
              ))}
              {day.activities.length === 0 && <li className="text-sm text-gray-400">{fr ? 'Aucune activité' : 'No activity'}</li>}
            </ul>
          </section>
        ))}
      </div>

      <div className="fixed bottom-16 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-200 px-6 py-3 z-40 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">{fr ? 'Total du parcours' : 'Journey total'}</span>
          <span className="text-lg text-gray-800">{total.toLocaleString()} FCFA</span>
        </div>
        <div className="flex gap-2">
          <button onClick={download} aria-label={fr ? 'Télécharger' : 'Download'} className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
            <Download className="w-5 h-5" />
          </button>
          {isCustom && (
            <button onClick={() => onNavigate('itinerary-map', itinerary)} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Map className="w-5 h-5" />{fr ? 'Carte' : 'Map'}
            </button>
          )}
          <button onClick={() => onNavigate('direct-payment', itinerary)} className="flex-1 bg-[#FF8C00] text-white py-3 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <CreditCard className="w-5 h-5" />{fr ? 'Payer' : 'Pay'}
          </button>
        </div>
      </div>

      <BottomNav active="trips" onNavigate={onNavigate} language={language} />
    </div>
  );
}
