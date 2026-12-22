import { motion } from 'motion/react';
import { ArrowLeft, Menu, Search, X, MapPin, CalendarDays, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomNav } from './BottomNav';
import { BrandSignature } from './BrandLogo';
import { openCatalogItem } from './CatalogCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CATEGORIES, FESTIVALS, MONTHS, CatalogItem, formatPrice, matchesQuery } from '../data/catalog';
import { photo } from '../data/photos';

interface EventsPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
}

const TYPES = CATEGORIES['Festivals & événements'];
const EVENT_CITIES = [...new Set(FESTIVALS.map(f => f.city))];

const chip = (active: boolean) =>
  `shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
    active ? 'bg-[#FF8C00] text-white shadow-sm' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
  }`;

function EventCard({ item, index, onOpen }: { item: CatalogItem; index: number; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-14px_rgba(120,50,0,0.35)] ring-1 ring-orange-100"
    >
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#FF8C00] px-3 py-1 text-xs font-semibold text-white">
          <CalendarDays className="h-3.5 w-3.5" />
          {item.date}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#E07000]">
          {item.subCategory}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <h3 className="text-xl leading-tight">{item.name}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-white/85">
            <MapPin className="h-3.5 w-3.5" /> {item.address}
          </p>
        </div>
      </div>
      <div className="flex items-end justify-between gap-3 p-4">
        <p className="line-clamp-2 text-sm text-gray-600">{item.description}</p>
        <div className="shrink-0 text-right">
          <p className="mb-1 text-sm font-semibold text-gray-900">{formatPrice(item)}</p>
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-1 rounded-lg bg-[#FF8C00] px-3 py-1.5 text-sm text-white transition-all hover:bg-[#E67E00] active:scale-95"
          >
            {item.price === 0 ? 'Voir' : 'Réserver'} <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function EventsPage({ language, onBack, onNavigate, onOpenMenu }: EventsPageProps) {
  const thisMonth = MONTHS[new Date().getMonth()];
  const [month, setMonth] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const results = useMemo(
    () =>
      FESTIVALS.filter(
        f =>
          (!month || f.month === month) &&
          (!type || f.subCategory === type) &&
          (!city || f.city === city) &&
          matchesQuery(f, query),
      ),
    [month, type, city, query],
  );

  const byMonth = MONTHS.map(m => [m, results.filter(r => r.month === m)] as const).filter(([, l]) => l.length > 0);
  const active = [month, type, city, query.trim()].filter(Boolean).length;
  const reset = () => { setMonth(null); setType(null); setCity(null); setQuery(''); };

  return (
    <div className="min-h-screen bg-[#FFF6EB] pb-24">
      {/* Hero */}
      <div className="relative overflow-hidden bg-[#FF8C00] text-white">
        <ImageWithFallback src={photo('abissa', 960)} alt="Fête de l’Abissa à Grand-Bassam" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF8C00]/70 via-[#FF8C00]/50 to-[#FF8C00]" />
        <div className="relative px-6 pb-6 pt-6">
          <div className="flex items-center justify-between">
            <button onClick={onBack} aria-label="Retour" className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button onClick={onOpenMenu} aria-label="Menu" className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30">
              <Menu className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">Agenda {new Date().getFullYear()}</p>
          <h1 className="text-[clamp(2rem,8.5vw,2.9rem)] leading-[0.95] tracking-[-0.03em]">Festivals & événements</h1>
          <p className="mt-2 max-w-sm text-sm text-white/90">
            Abissa, Popo Carnaval, FEMUA, masques de Man… {FESTIVALS.length} rendez-vous dans tout le pays.
          </p>
          <div className="relative mt-5">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Festival, ville, danse, masques…"
              className="w-full rounded-xl bg-white py-3 pl-12 pr-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Effacer" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="sticky top-0 z-20 space-y-3 border-b border-orange-100 bg-[#FFF6EB]/95 px-6 py-4 backdrop-blur">
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
          <button className={chip(!month)} onClick={() => setMonth(null)}>Toute l’année</button>
          {MONTHS.map(m => {
            const count = FESTIVALS.filter(f => f.month === m).length;
            return (
              <button key={m} disabled={count === 0} className={`${chip(month === m)} disabled:opacity-40`} onClick={() => setMonth(month === m ? null : m)}>
                {m}{m === thisMonth ? ' •' : ''}
              </button>
            );
          })}
        </div>
        <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
          {TYPES.map(t => (
            <button
              key={t}
              onClick={() => setType(type === t ? null : t)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${type === t ? 'bg-orange-700 text-white' : 'bg-orange-100 text-[#C25E00] hover:bg-orange-200'}`}
            >
              {t}
            </button>
          ))}
          <span className="mx-1 w-px shrink-0 bg-orange-200" />
          {EVENT_CITIES.map(c => (
            <button
              key={c}
              onClick={() => setCity(city === c ? null : c)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${city === c ? 'bg-orange-700 text-white' : 'bg-white text-gray-600 ring-1 ring-orange-200 hover:bg-orange-50'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pt-4">
        <p className="text-sm text-gray-600"><span className="font-semibold text-gray-900">{results.length}</span> événement{results.length > 1 ? 's' : ''}</p>
        {active > 0 && <button onClick={reset} className="text-sm text-[#E07000] hover:underline">Réinitialiser ({active})</button>}
      </div>

      <div className="space-y-8 px-6 py-5">
        {byMonth.length === 0 && (
          <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-orange-100">
            <p className="mb-4 text-gray-500">Aucun événement pour ces filtres.</p>
            <button onClick={reset} className="rounded-lg bg-[#FF8C00] px-4 py-2 text-sm text-white">Tout afficher</button>
          </div>
        )}
        {byMonth.map(([m, list]) => (
          <section key={m}>
            <div className="mb-3 flex items-baseline gap-3">
              <h2 className="text-2xl tracking-[-0.02em] text-gray-900">{m}</h2>
              {m === thisMonth && <span className="rounded-full bg-[#FF8C00] px-2 py-0.5 text-[11px] text-white">Ce mois-ci</span>}
              <span className="h-px flex-1 bg-orange-200" />
            </div>
            <div className="space-y-4">
              {list.map((item, i) => (
                <EventCard key={item.id} item={item} index={i} onOpen={() => openCatalogItem(onNavigate, item, 'events')} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <BrandSignature />
      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
