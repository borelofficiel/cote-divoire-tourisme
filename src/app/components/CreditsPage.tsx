import { ArrowLeft, ExternalLink } from 'lucide-react';
import { PHOTOS, PhotoKey, photo } from '../data/photos';

interface CreditsPageProps {
  onBack: () => void;
}

/** Attribution des photos Wikimedia Commons (obligatoire pour les licences CC BY / CC BY-SA). */
export function CreditsPage({ onBack }: CreditsPageProps) {
  const entries = Object.entries(PHOTOS) as [PhotoKey, (typeof PHOTOS)[PhotoKey]][];
  return (
    <div className="min-h-screen bg-[#FFF6EB] pb-12">
      <div className="bg-[#FF8C00] px-6 py-6 text-white">
        <div className="flex items-center gap-4">
          <button onClick={onBack} aria-label="Retour" className="rounded-full bg-white/20 p-2 hover:bg-white/30">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-xl">Crédits photos</h1>
        </div>
        <p className="mt-3 text-sm text-white/90">
          Toutes les photos de l’application ont été prises en Côte d’Ivoire. Elles proviennent de Wikimedia Commons, sous licences libres.
        </p>
      </div>
      <ul className="space-y-2 px-6 py-5">
        {entries.map(([key, p]) => (
          <li key={key} className="flex items-center gap-3 rounded-xl bg-white p-2.5 ring-1 ring-orange-100">
            <img src={photo(key, 500)} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-gray-900">{p.author}</p>
              <p className="text-xs text-gray-500">{p.license}</p>
            </div>
            <a href={p.source} target="_blank" rel="noopener noreferrer" aria-label="Voir la source" className="rounded-full p-2 text-[#E07000] hover:bg-orange-50">
              <ExternalLink className="h-4 w-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
