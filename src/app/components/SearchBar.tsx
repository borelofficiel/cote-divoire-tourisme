import { Search, X, MapPin, CornerDownLeft } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Suggestion } from '../data/catalog';

interface SearchBarProps {
  /** Recherche validée (celle qui filtre les résultats) */
  value: string;
  /** Appelé quand on valide : Entrée, bouton loupe, ou effacement */
  onSearch: (query: string) => void;
  /** Appelé quand on choisit une suggestion (par défaut : recherche son nom) */
  onPick?: (s: Suggestion) => void;
  getSuggestions?: (draft: string) => Suggestion[];
  placeholder?: string;
  size?: 'lg' | 'md';
}

/**
 * Barre de recherche façon Google : on tape librement, des suggestions s'affichent,
 * et les résultats ne changent qu'à la validation.
 */
export function SearchBar({ value, onSearch, onPick, getSuggestions, placeholder, size = 'lg' }: SearchBarProps) {
  const [draft, setDraft] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLFormElement>(null);
  const listId = useId();

  // Si la recherche validée change ailleurs (ex. « Réinitialiser »), on resynchronise le champ
  useEffect(() => setDraft(value), [value]);

  // Fermer les suggestions au clic à l'extérieur
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  const suggestions = useMemo(
    () => (getSuggestions && draft.trim() !== value.trim() ? getSuggestions(draft) : []),
    [draft, value, getSuggestions],
  );
  const showList = open && suggestions.length > 0;

  const commit = (q: string) => {
    setOpen(false);
    setActive(-1);
    onSearch(q.trim());
    inputRef.current?.blur();
  };

  const pick = (s: Suggestion) => {
    setOpen(false);
    setActive(-1);
    inputRef.current?.blur();
    if (onPick) onPick(s);
    else {
      setDraft(s.label);
      onSearch(s.label);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(i => (i + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(i => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const pad = size === 'lg' ? 'py-3 pl-12 text-base' : 'py-2.5 pl-10 text-sm';

  return (
    <form
      ref={boxRef}
      role="search"
      onSubmit={e => {
        e.preventDefault();
        if (showList && active >= 0) pick(suggestions[active]);
        else commit(draft);
      }}
      className="relative"
    >
      <Search className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400 ${size === 'lg' ? 'left-4 h-5 w-5' : 'left-3.5 h-4 w-4'}`} />
      <input
        ref={inputRef}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        value={draft}
        placeholder={placeholder}
        onChange={e => {
          setDraft(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        className={`w-full rounded-xl bg-white pr-24 text-gray-800 shadow-sm ring-1 ring-orange-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF8C00] ${pad}`}
      />
      <div className="absolute right-1.5 top-1/2 flex -translate-y-1/2 items-center gap-1">
        {draft && (
          <button
            type="button"
            aria-label="Effacer"
            onClick={() => {
              setDraft('');
              if (value) onSearch('');
              inputRef.current?.focus();
            }}
            className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Rechercher"
          className={`rounded-lg bg-[#FF8C00] text-white transition-colors hover:bg-[#E67E00] ${size === 'lg' ? 'p-2' : 'p-1.5'}`}
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl bg-white py-1 text-left shadow-xl ring-1 ring-orange-100"
        >
          {suggestions.map((s, i) => (
            <li
              key={`${s.kind}-${s.label}-${i}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onPointerDown={e => e.preventDefault()}
              onClick={() => pick(s)}
              className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 ${i === active ? 'bg-orange-50' : 'hover:bg-orange-50'}`}
            >
              {s.kind === 'city' ? (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange-100 text-[#E07000]">
                  <MapPin className="h-4 w-4" />
                </span>
              ) : (
                <img src={s.item?.image} alt="" className="h-8 w-8 shrink-0 rounded-lg object-cover" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-gray-900">{s.label}</span>
                <span className="block truncate text-xs text-gray-500">{s.sub}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center gap-2 border-t border-orange-50 px-4 py-2 text-xs text-gray-400">
            <CornerDownLeft className="h-3.5 w-3.5" />
            Entrée pour rechercher « {draft.trim()} »
          </li>
        </ul>
      )}
    </form>
  );
}
