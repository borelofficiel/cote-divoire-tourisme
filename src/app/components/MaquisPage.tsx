import { motion } from 'motion/react';
import { ArrowLeft, Menu, Search, X, MapPin, Star, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomNav } from './BottomNav';
import { BrandSignature } from './BrandLogo';
import { openCatalogItem } from './CatalogCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CITY_NAMES, MAQUIS, CatalogItem, formatPrice, matchesQuery } from '../data/catalog';
import { PhotoKey, photo } from '../data/photos';

interface MaquisPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

// Plats emblématiques : un appui = une recherche
const DISHES: { label: string; query: string; img: PhotoKey }[] = [
  { label: 'Attiéké poisson', query: 'attieke', img: 'attiekeFish' },
  { label: 'Alloco', query: 'alloco', img: 'allocoPlate' },
  { label: 'Kedjenou', query: 'kedjenou', img: 'kedjenou' },
  { label: 'Foutou', query: 'foutou', img: 'foutou' },
  { label: 'Garba', query: 'garba', img: 'garbaPlate' },
  { label: 'Brochettes', query: 'brochettes', img: 'brochettes' },
  { label: 'Poisson braisé', query: 'poisson braise', img: 'grillNight' },
];

const MAQUIS_CITIES = CITY_NAMES.filter(c => MAQUIS.some(m => m.city === c));

const chip = (active: boolean) =>
  `shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
    active ? 'bg-[#FF8C00] text-white shadow-sm' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
  }`;

function MaquisCard({ item, index, onOpen }: { item: CatalogItem; index: number; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-14px_rgba(120,50,0,0.35)] ring-1 ring-orange-100"
    >
      <div className="relative h-44 overflow-hidden">
        <ImageWithFallback src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 flex items-center gap-0.5 rounded-full bg-[#FF8C00] px-2.5 py-1" aria-label={`${item.stars} étoile(s)`}>
          {Array.from({ length: item.stars ?? 1 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />)}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-xs font-semibold text-gray-900">
          <Star className="h-3 w-3 fill-[#FF8C00] text-[#FF8C00]" /> {item.rating.toFixed(1)}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <h3 className="text-xl leading-tight">{item.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-white/85"><MapPin className="h-3.5 w-3.5" /> {item.address}</p>
        </div>
      </div>
      <div className="p-4">
        <p className="mb-3 text-sm text-gray-600">{item.description}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {item.features.slice(0, 3).map(f => (
              <span key={f} className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs text-[#C25E00]">{f}</span>
            ))}
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs text-gray-500">{formatPrice(item)}</p>
            <button onClick={onOpen} className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#FF8C00] px-3 py-1.5 text-sm text-white transition-all hover:bg-[#E67E00] active:scale-95">
              Réserver <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function MaquisPage({ language, onBack, onNavigate, onOpenMenu }: MaquisPageProps) {
  const [city, setCity] = useState<string | null>(null);
  const [minStars, setMinStars] = useState(0);
  const [query, setQuery] = useState('');

  const results = useMemo(
    () =>
      MAQUIS.filter(m => (!city || m.city === city) && (m.stars ?? 0) >= minStars && matchesQuery(m, query))
        .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0) || b.rating - a.rating),
    [city, minStars, query],
  );

  const active = [city, minStars > 0, query.trim()].filter(Boolean).length;
  const reset = () => { setCity(null); setMinStars(0); setQuery(''); };

  return (
    <div className="min-h-screen bg-[#FFF6EB] pb-24">
      {/* Hero */}
      <div className="relative overflow-hidden bg-[#FF8C00] text-white">
        <ImageWithFallback src={photo('grillNight', 960)} alt="Grillade dans un maquis à Yamoussoukro" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF8C00]/60 via-[#FF8C00]/50 to-[#FF8C00]" />
        <div className="relative px-6 pb-6 pt-6">
          <div className="flex items-center justify-between">
            <button onClick={onBack} aria-label="Retour" className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30"><ArrowLeft className="h-5 w-5" /></button>
            <button onClick={onOpenMenu} aria-label="Menu" className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30"><Menu className="h-5 w-5" /></button>
          </div>
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">Gastronomie ivoirienne</p>
          <h1 className="text-[clamp(2rem,8.5vw,2.9rem)] leading-[0.95] tracking-[-0.03em]">Maquis Étoilés</h1>
          <p className="mt-2 max-w-sm text-sm text-white/90">
            Le maquis, c’est la convivialité ivoirienne : {MAQUIS.length} adresses dans {MAQUIS_CITIES.length} villes, notées de 1 à 3 étoiles pour leurs plats, leur hygiène et leur accueil.
          </p>
          <div className="relative mt-5">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Plat, maquis, quartier, ville…"
              className="w-full rounded-xl bg-white py-3 pl-12 pr-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Effacer" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100"><X className="h-4 w-4" /></button>
            )}
          </div>
        </div>
      </div>

      {/* Plats emblématiques */}
      <section className="px-6 pt-5">
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">Envie de…</h2>
        <div className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-2 scrollbar-hide">
          {DISHES.map(d => {
            const on = query === d.query;
            return (
              <button key={d.label} onClick={() => setQuery(on ? '' : d.query)} className="w-24 shrink-0 text-center">
                <span className={`block overflow-hidden rounded-2xl ring-2 transition-all ${on ? 'ring-[#FF8C00]' : 'ring-transparent'}`}>
                  <ImageWithFallback src={photo(d.img, 500)} alt={d.label} loading="lazy" className="h-20 w-24 object-cover" />
                </span>
                <span className={`mt-1.5 block text-xs ${on ? 'font-semibold text-[#E07000]' : 'text-gray-700'}`}>{d.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtres */}
      <div className="sticky top-0 z-20 space-y-3 border-b border-orange-100 bg-[#FFF6EB]/95 px-6 py-4 backdrop-blur">
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
          <button className={chip(!city)} onClick={() => setCity(null)}>Toutes les villes</button>
          {MAQUIS_CITIES.map(c => (
            <button key={c} className={chip(city === c)} onClick={() => setCity(city === c ? null : c)}>{c}</button>
          ))}
        </div>
        <div className="flex gap-2">
          {[0, 2, 3].map(s => (
            <button
              key={s}
              onClick={() => setMinStars(s)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs transition-colors ${minStars === s ? 'bg-orange-700 text-white' : 'bg-orange-100 text-[#C25E00] hover:bg-orange-200'}`}
            >
              {s === 0 ? 'Toutes les étoiles' : <>{'★'.repeat(s)}{s < 3 ? ' et +' : ''}</>}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pt-4">
        <p className="text-sm text-gray-600"><span className="font-semibold text-gray-900">{results.length}</span> maquis</p>
        {active > 0 && <button onClick={reset} className="text-sm text-[#E07000] hover:underline">Réinitialiser ({active})</button>}
      </div>

      <div className="space-y-4 px-6 py-5">
        {results.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-orange-100">
            <p className="mb-4 text-gray-500">Aucun maquis pour ces filtres.</p>
            <button onClick={reset} className="rounded-lg bg-[#FF8C00] px-4 py-2 text-sm text-white">Tout afficher</button>
          </div>
        ) : (
          results.map((m, i) => <MaquisCard key={m.id} item={m} index={i} onOpen={() => openCatalogItem(onNavigate, m, 'maquis')} />)
        )}
      </div>

      <BrandSignature />
      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
