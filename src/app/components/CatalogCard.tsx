import { motion } from 'motion/react';
import { MapPin, Star, CalendarDays, ArrowUpRight } from 'lucide-react';
import { CatalogItem, formatPrice } from '../data/catalog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CatalogCardProps {
  item: CatalogItem;
  index?: number;
  showCity?: boolean;
  onOpen: (item: CatalogItem) => void;
}

/** Ouvre une fiche : réservation, ou page des agences/planners pour les prestations sur devis. */
export function openCatalogItem(
  onNavigate: (page: string, data?: any) => void,
  item: CatalogItem,
  fromPage: string,
) {
  if (item.price === null) {
    onNavigate(item.subCategory === 'Travel planners' ? 'planners' : 'agencies');
    return;
  }
  onNavigate('booking-detail', { item, fromPage, cityContext: item.city });
}

export function CatalogCard({ item, index = 0, showCity = true, onOpen }: CatalogCardProps) {
  const quote = item.price === null;
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group flex overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(255,140,0,0.08),0_8px_24px_-12px_rgba(120,50,0,0.22)] ring-1 ring-orange-100"
    >
      <div className="relative w-28 shrink-0 self-stretch sm:w-32">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#FF8C00] px-2 py-0.5 text-[11px] text-white backdrop-blur-sm">
          <Star className="h-3 w-3 fill-[#FFB547] text-[#FFB547]" />
          {item.rating.toFixed(1)}
        </div>
        {item.stars && (
          <div className="absolute bottom-2 left-2 flex gap-0.5 rounded-full bg-[#FF8C00] px-1.5 py-0.5" aria-label={`${item.stars} étoile(s) Maquis Étoilés`}>
            {Array.from({ length: item.stars }).map((_, i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-white text-white" />
            ))}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5">
        <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#E07000]">
          {item.subCategory}
        </p>
        <h4 className="mb-1 leading-snug text-gray-900">{item.name}</h4>
        {showCity && (
          <p className="mb-1.5 flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3 w-3 shrink-0 text-[#FF8C00]" />
            <span className="truncate">{item.address}</span>
          </p>
        )}
        {item.date && (
          <p className="mb-1.5 inline-flex w-fit items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-xs text-[#E07000]">
            <CalendarDays className="h-3 w-3" />
            {item.date}
          </p>
        )}
        <p className="mb-3 line-clamp-2 text-sm text-gray-600">{item.description}</p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-gray-900">{formatPrice(item)}</span>
          <button
            onClick={() => onOpen(item)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#FF8C00] px-3 py-1.5 text-sm text-white transition-all hover:bg-[#E67E00] active:scale-95"
          >
            {quote ? 'Contacter' : item.price === 0 ? 'Voir' : 'Réserver'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
