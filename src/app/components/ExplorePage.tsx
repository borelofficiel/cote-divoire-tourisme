import { ArrowLeft, Search, Menu, X, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './BottomNav';
import { BrandSignature } from './BrandLogo';
import { CatalogCard, openCatalogItem } from './CatalogCard';
import { CATEGORIES, CATEGORY_LIST, CITIES, Category, filterCatalog } from '../data/catalog';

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

const chip = (active: boolean) =>
  `shrink-0 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
    active ? 'bg-[#FF8C00] text-white shadow-sm' : 'bg-white text-gray-700 ring-1 ring-orange-200 hover:bg-orange-50'
  }`;

export function ExplorePage({ language, onBack, onNavigate, onOpenMenu, initialFilters, onRemember }: ExplorePageProps) {
  const [query, setQuery] = useState(initialFilters?.query ?? '');
  const [city, setCity] = useState<string | null>(initialFilters?.city ?? null);
  const [category, setCategory] = useState<Category | null>(initialFilters?.category ?? null);
  const [subCategory, setSubCategory] = useState<string | null>(initialFilters?.subCategory ?? null);

  useEffect(() => {
    onRemember?.({ query, city, category, subCategory });
  }, [query, city, category, subCategory, onRemember]);

  const results = useMemo(
    () => filterCatalog({ query, city, category, subCategory }),
    [query, city, category, subCategory],
  );

  const activeCount = [query.trim(), city, category, subCategory].filter(Boolean).length;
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
      <div className="bg-[#FF8C00] px-6 pb-5 pt-6 text-white">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={onBack} aria-label="Retour" className="rounded-full bg-white/20 p-2 transition-colors hover:bg-white/30">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-xl">{language === 'fr' ? 'Explorer les destinations' : 'Explore destinations'}</h1>
          </div>
          <button onClick={onOpenMenu} aria-label="Menu" className="rounded-full bg-white/20 p-2 transition-colors hover:bg-white/30">
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Ville, lieu, maquis, festival, plat…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full rounded-xl bg-white py-3 pl-12 pr-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/60"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filtres */}
      <div className="sticky top-0 z-20 space-y-3 border-b border-orange-100 bg-[#FFF6EB]/95 px-6 py-4 backdrop-blur">
        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.1em] text-gray-500">Ville</p>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
            <button className={chip(!city)} onClick={() => setCity(null)}>Toutes</button>
            {CITIES.map(c => (
              <button key={c.name} className={chip(city === c.name)} onClick={() => setCity(city === c.name ? null : c.name)}>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.1em] text-gray-500">Catégorie</p>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
            <button className={chip(!category)} onClick={() => selectCategory(null)}>Tout</button>
            {CATEGORY_LIST.map(cat => (
              <button key={cat} className={chip(category === cat)} onClick={() => selectCategory(category === cat ? null : cat)}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {category && (
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 scrollbar-hide">
            {CATEGORIES[category].map(sub => (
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

      {/* Résultats */}
      <div className="flex items-center justify-between px-6 py-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-gray-900">{results.length}</span> résultat{results.length > 1 ? 's' : ''}
          {city && <> à <span className="text-gray-900">{city}</span></>}
        </p>
        {activeCount > 0 && (
          <button onClick={reset} className="inline-flex items-center gap-1 text-sm text-[#E07000] hover:underline">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Réinitialiser ({activeCount})
          </button>
        )}
      </div>

      <div className="space-y-4 px-6 pb-6">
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

      <BottomNav active="home" onNavigate={onNavigate} language={language} />
    </div>
  );
}
