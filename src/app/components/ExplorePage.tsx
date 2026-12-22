import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft, Menu, X, MapPin, ChevronDown, LayoutGrid, Landmark, PartyPopper, BedDouble,
  UtensilsCrossed, Car, Compass, Check,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BottomNav } from './BottomNav';
import { BrandSignature } from './BrandLogo';
import { CatalogCard, openCatalogItem } from './CatalogCard';
import { SearchBar } from './SearchBar';
import { CATEGORIES, CATEGORY_LIST, CITIES, Category, CityInfo, filterCatalog, itemsInCity, suggest } from '../data/catalog';

export interface ExploreFilters {
  city?: string | null;
  category?: Category | null;
  subCategory?: string | null;
  query?: string;
}

interface ExplorePageProps {
  language: 'fr' | 'en' | 'ar';
  onBack: () => void;
  onNavigate: (page: string, data?: any) => void;
  onOpenMenu: () => void;
  initialFilters?: ExploreFilters | null;
  /** Mémorise les filtres pour les retrouver au retour d'une fiche */
  onRemember?: (filters: ExploreFilters) => void;
}

const CATEGORY_ICONS: Record<Category, typeof Landmark> = {
  'Activités à découvrir': Landmark,
  'Festivals & événements': PartyPopper,
  'Hébergements': BedDouble,
  'Restauration': UtensilsCrossed,
  'Locations de véhicules': Car,
  'Facilitateurs de voyages': Compass,
};

const SHORT_LABEL: Record<Category, string> = {
  'Activités à découvrir': 'À voir',
  'Festivals & événements': 'Festivals',
  'Hébergements': 'Hébergements',
  'Restauration': 'Restaurants & maquis',
  'Locations de véhicules': 'Véhicules',
  'Facilitateurs de voyages': 'Guides & agences',
};

const ZONES: CityInfo['zone'][] = ['Littoral', 'Centre', 'Ouest', 'Nord', 'Est'];

export function ExplorePage({ language, onBack, onNavigate, onOpenMenu, initialFilters, onRemember }: ExplorePageProps) {
  const [query, setQuery] = useState(initialFilters?.query ?? '');
  const [city, setCity] = useState<string | null>(initialFilters?.city ?? null);
  const [category, setCategory] = useState<Category | null>(initialFilters?.category ?? null);
  const [subCategory, setSubCategory] = useState<string | null>(initialFilters?.subCategory ?? null);
  const [citySheet, setCitySheet] = useState(false);

  useEffect(() => {
    onRemember?.({ query, city, category, subCategory });
  }, [query, city, category, subCategory, onRemember]);

  const results = useMemo(
    () => filterCatalog({ query, city, category, subCategory }),
    [query, city, category, subCategory],
  );

  // Les suggestions suivent les filtres déjà choisis (ville, catégorie)
  const getSuggestions = useCallback(
    (draft: string) => suggest(draft, filterCatalog({ city, category, subCategory }), 7, !city),
    [city, category, subCategory],
  );

  const activeCount = [query, city, category, subCategory].filter(Boolean).length;
  const reset = () => {
    setQuery('');
    setCity(null);
    setCategory(null);
    setSubCategory(null);
  };

  const selectCategory = (cat: Category | null) => {
    setCategory(cat);
    setSubCategory(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF6EB] pb-24">
      {/* En-tête */}
      <div className="bg-[#FF8C00] px-5 pb-5 pt-6 text-white">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} aria-label="Retour" className="rounded-full bg-white/20 p-2 transition-colors hover:bg-white/30">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl">{language === 'fr' ? 'Explorer les destinations' : 'Explore destinations'}</h1>
          </div>
          <button onClick={onOpenMenu} aria-label="Menu" className="rounded-full bg-white/20 p-2 transition-colors hover:bg-white/30">
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <SearchBar
          value={query}
          onSearch={setQuery}
          getSuggestions={getSuggestions}
          onPick={s => {
            if (s.kind === 'city' && s.city) {
              setCity(s.city);
              setQuery('');
            } else if (s.item) {
              openCatalogItem(onNavigate, s.item, 'explore');
            }
          }}
          placeholder="Ville, lieu, maquis, festival, plat…"
        />
      </div>

      {/* Filtres */}
      <div className="sticky top-0 z-20 border-b border-orange-100 bg-[#FFF6EB]/95 pb-3 pt-3 backdrop-blur">
        {/* Ville + catégories sur une seule ligne défilante */}
        <div className="scrollbar-hide edge-fade flex items-center gap-2 overflow-x-auto px-5 pb-1">
          <button
            onClick={() => setCitySheet(true)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors ${
              city ? 'bg-[#FF8C00] text-white shadow-sm' : 'bg-white text-gray-800 ring-1 ring-orange-200'
            }`}
          >
            <MapPin className="h-4 w-4" />
            {city ?? 'Toutes les villes'}
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>
          <span className="h-6 w-px shrink-0 bg-orange-200" />
          <button
            onClick={() => selectCategory(null)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors ${
              !category ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
            }`}
          >
            <LayoutGrid className="h-4 w-4" /> Tout
          </button>
          {CATEGORY_LIST.map(cat => {
            const Icon = CATEGORY_ICONS[cat];
            const on = category === cat;
            return (
              <button
                key={cat}
                onClick={() => selectCategory(on ? null : cat)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors ${
                  on ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
                }`}
              >
                <Icon className={`h-4 w-4 ${on ? 'text-[#FFB547]' : 'text-[#FF8C00]'}`} />
                {SHORT_LABEL[cat]}
              </button>
            );
          })}
        </div>

        {/* Sous-catégories */}
        <AnimatePresence initial={false}>
          {category && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="scrollbar-hide edge-fade flex gap-2 overflow-x-auto px-5 pt-2">
                {CATEGORIES[category].map(sub => (
                  <button
                    key={sub}
                    onClick={() => setSubCategory(subCategory === sub ? null : sub)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs transition-colors ${
                      subCategory === sub ? 'bg-[#FF8C00] text-white' : 'bg-orange-100 text-[#C25E00] hover:bg-orange-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Résumé des filtres actifs */}
      <div className="flex flex-wrap items-center gap-2 px-5 pt-4">
        <p className="mr-auto text-sm text-gray-600">
          <span className="font-semibold text-gray-900">{results.length}</span> résultat{results.length > 1 ? 's' : ''}
        </p>
        {query && (
          <button onClick={() => setQuery('')} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs text-gray-700 ring-1 ring-orange-200">
            « {query} » <X className="h-3 w-3" />
          </button>
        )}
        {activeCount > 1 && (
          <button onClick={reset} className="text-xs font-medium text-[#E07000] hover:underline">
            Tout effacer
          </button>
        )}
      </div>

      <div className="space-y-4 px-5 py-4">
        {results.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-orange-100">
            <p className="mb-1 text-gray-900">Aucun résultat</p>
            <p className="mb-4 text-sm text-gray-500">Essayez un autre mot ou retirez un filtre.</p>
            <button onClick={reset} className="rounded-lg bg-[#FF8C00] px-4 py-2 text-sm text-white">
              Tout afficher
            </button>
          </div>
        ) : (
          results.map((item, index) => (
            <CatalogCard key={item.id} item={item} index={index} onOpen={i => openCatalogItem(onNavigate, i, 'explore')} />
          ))
        )}
      </div>

      <BrandSignature />

      {/* Choix de la ville */}
      <AnimatePresence>
        {citySheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end bg-black/50"
            onClick={() => setCitySheet(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="mx-auto max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white pb-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="sticky top-0 flex items-center justify-between border-b border-orange-100 bg-white px-5 py-4">
                <h2 className="text-lg text-gray-900">Choisir une ville</h2>
                <button onClick={() => setCitySheet(false)} aria-label="Fermer" className="rounded-full p-2 hover:bg-gray-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="px-5 pt-3">
                <button
                  onClick={() => { setCity(null); setCitySheet(false); }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-orange-50"
                >
                  <span className="text-gray-900">Toutes les villes</span>
                  {!city && <Check className="h-4 w-4 text-[#FF8C00]" />}
                </button>
                {ZONES.map(zone => (
                  <div key={zone} className="mt-3">
                    <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">{zone}</p>
                    <div className="grid grid-cols-2 gap-1">
                      {CITIES.filter(c => c.zone === zone).map(c => (
                        <button
                          key={c.name}
                          onClick={() => { setCity(c.name); setCitySheet(false); }}
                          className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                            city === c.name ? 'bg-[#FF8C00] text-white' : 'hover:bg-orange-50'
                          }`}
                        >
                          <span>
                            <span className="block text-sm">{c.name}</span>
                            <span className={`block text-[11px] ${city === c.name ? 'text-white/80' : 'text-gray-400'}`}>
                              {itemsInCity(c.name).length} adresses
                            </span>
                          </span>
                          {city === c.name && <Check className="h-4 w-4" />}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
