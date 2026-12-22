import { motion } from 'motion/react';
import { ArrowLeft, Search, Menu, X, MapPin, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './BottomNav';
import { BrandSignature } from './BrandLogo';
import { CatalogCard, openCatalogItem } from './CatalogCard';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  CATEGORIES, CATEGORY_LIST, CITIES, Category, CatalogItem, CityInfo,
  filterCatalog, getCity, itemsInCity, searchCities,
} from '../data/catalog';

interface DestinationsPageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
  initialCity?: string | null;
  /** Mémorise la ville ouverte pour la retrouver au retour d'une fiche */
  onRemember?: (data: { city: string | null }) => void;
}

const ZONES: CityInfo['zone'][] = ['Littoral', 'Centre', 'Ouest', 'Nord', 'Est'];

const chip = (active: boolean) =>
  `shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
    active ? 'bg-[#FF8C00] text-white shadow-sm' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
  }`;

export function DestinationsPage({ language, onBack, onNavigate, onOpenMenu, initialCity, onRemember }: DestinationsPageProps) {
  const [cityQuery, setCityQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string | null>(
    initialCity && getCity(initialCity) ? initialCity : null,
  );
  const [category, setCategory] = useState<Category | null>(null);
  const [subCategory, setSubCategory] = useState<string | null>(null);
  const [itemQuery, setItemQuery] = useState('');

  useEffect(() => {
    onRemember?.({ city: selectedCity });
  }, [selectedCity, onRemember]);

  const cities = useMemo(() => searchCities(cityQuery), [cityQuery]);
  const city = selectedCity ? getCity(selectedCity) : undefined;

  const openCity = (name: string) => {
    setSelectedCity(name);
    setCategory(null);
    setSubCategory(null);
    setItemQuery('');
    window.scrollTo(0, 0);
  };

  const closeCity = () => {
    setSelectedCity(null);
    window.scrollTo(0, 0);
  };

  const cityItems = useMemo(
    () => (selectedCity ? filterCatalog({ city: selectedCity, category, subCategory, query: itemQuery }) : []),
    [selectedCity, category, subCategory, itemQuery],
  );

  // Catégories réellement présentes dans la ville (on n'affiche pas de filtre vide)
  const availableCats = useMemo(() => {
    if (!selectedCity) return [];
    const all = itemsInCity(selectedCity);
    return CATEGORY_LIST.filter(cat => all.some(i => i.category === cat));
  }, [selectedCity]);

  const availableSubs = useMemo(() => {
    if (!selectedCity || !category) return [];
    const all = itemsInCity(selectedCity);
    return CATEGORIES[category].filter(sub => all.some(i => i.subCategory === sub));
  }, [selectedCity, category]);

  const grouped = useMemo(() => {
    const map = new Map<string, CatalogItem[]>();
    cityItems.forEach(i => map.set(i.subCategory, [...(map.get(i.subCategory) ?? []), i]));
    return [...map.entries()];
  }, [cityItems]);

  const header = (
    <div className="flex items-center justify-between">
      <button
        onClick={city ? closeCity : onBack}
        aria-label="Retour"
        className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <h1 className="text-xl">{language === 'fr' ? 'Destinations' : language === 'en' ? 'Destinations' : 'الوجهات'}</h1>
      <button onClick={onOpenMenu} aria-label="Menu" className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30">
        <Menu className="h-5 w-5" />
      </button>
    </div>
  );

  // ------------------------------------------------------------------ Fiche ville
  if (city) {
    const total = itemsInCity(city.name).length;
    return (
      <div className="min-h-screen bg-[#FFF6EB] pb-24">
        <div className="relative h-72 overflow-hidden text-white">
          <ImageWithFallback src={city.image} alt={city.name} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/85" />
          <div className="relative flex h-full flex-col justify-between px-6 py-6">
            {header}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80">
                {city.region} · {city.zone}
              </p>
              <h2 className="text-[clamp(2.25rem,9vw,3.25rem)] leading-[0.95] tracking-[-0.03em]">{city.name}</h2>
              <p className="mt-2 text-sm text-white/85">{city.tagline} · {total} adresses</p>
            </motion.div>
          </div>
        </div>

        {/* Filtres de la ville */}
        <div className="sticky top-0 z-20 space-y-3 border-b border-orange-100 bg-[#FFF6EB]/95 px-6 py-4 backdrop-blur">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={itemQuery}
              onChange={e => setItemQuery(e.target.value)}
              placeholder={`Rechercher à ${city.name}…`}
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-10 text-sm text-gray-800 ring-1 ring-orange-200 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]"
            />
            {itemQuery && (
              <button onClick={() => setItemQuery('')} aria-label="Effacer" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
            <button className={chip(!category)} onClick={() => { setCategory(null); setSubCategory(null); }}>Tout</button>
            {availableCats.map(cat => (
              <button key={cat} className={chip(category === cat)} onClick={() => { setCategory(category === cat ? null : cat); setSubCategory(null); }}>
                {cat}
              </button>
            ))}
          </div>
          {availableSubs.length > 1 && (
            <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
              {availableSubs.map(sub => (
                <button
                  key={sub}
                  onClick={() => setSubCategory(subCategory === sub ? null : sub)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${
                    subCategory === sub ? 'bg-orange-700 text-white' : 'bg-orange-50 text-[#E07000] hover:bg-orange-100'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-6">
          {cityItems.length === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-orange-100">
              <p className="mb-4 text-gray-500">Aucun résultat pour ces filtres à {city.name}.</p>
              <button
                onClick={() => { setCategory(null); setSubCategory(null); setItemQuery(''); }}
                className="rounded-lg bg-[#FF8C00] px-4 py-2 text-sm text-white"
              >
                Tout afficher
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {grouped.map(([sub, items]) => (
                <section key={sub}>
                  <h3 className="mb-3 flex items-baseline justify-between">
                    <span className="text-lg text-gray-900">{sub}</span>
                    <span className="text-xs text-gray-400">{items.length}</span>
                  </h3>
                  <div className="space-y-3">
                    {items.map((item, idx) => (
                      <CatalogCard
                        key={item.id}
                        item={item}
                        index={idx}
                        onOpen={i => openCatalogItem(onNavigate, i, 'destinations')}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        <BottomNav active="home" onNavigate={onNavigate} language={language} />
      </div>
    );
  }

  // ------------------------------------------------------------------ Liste des villes
  return (
    <div className="min-h-screen bg-[#FFF6EB] pb-24">
      <div className="bg-[#FF8C00] px-6 pb-6 pt-6 text-white">
        {header}
        <p className="mb-4 mt-6 text-[clamp(1.6rem,6vw,2.1rem)] leading-[1.05] tracking-[-0.02em]">
          {CITIES.length} villes, de la lagune à la savane.
        </p>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Ville ou région (ex. san pedro, Poro, littoral)…"
            value={cityQuery}
            onChange={e => setCityQuery(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && cities.length === 1) openCity(cities[0].name); }}
            className="w-full rounded-xl bg-white py-3 pl-12 pr-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
          {cityQuery && (
            <button onClick={() => setCityQuery('')} aria-label="Effacer" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-8 px-6 py-6">
        {cities.length === 0 && (
          <p className="py-10 text-center text-gray-500">Aucune ville ne correspond à « {cityQuery} ».</p>
        )}
        {ZONES.map(zone => {
          const zoneCities = cities.filter(c => c.zone === zone);
          if (zoneCities.length === 0) return null;
          return (
            <section key={zone}>
              <h2 className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-500">{zone}</h2>
              <div className="grid grid-cols-2 gap-3">
                {zoneCities.map((c, i) => (
                  <motion.button
                    key={c.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => openCity(c.name)}
                    className={`group relative overflow-hidden rounded-2xl text-left text-white ${i === 0 && zoneCities.length % 2 === 1 ? 'col-span-2 h-44' : 'h-40'}`}
                  >
                    <ImageWithFallback src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <p className="flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] text-white/75">
                        <MapPin className="h-3 w-3" /> {c.region}
                      </p>
                      <p className="flex items-center justify-between text-lg leading-tight">
                        {c.name}
                        <ChevronRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
                      </p>
                      <p className="line-clamp-1 text-xs text-white/80">{c.tagline}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <BrandSignature />

      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
