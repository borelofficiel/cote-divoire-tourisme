import { useState } from 'react';
import logoColor from '../../assets/logo-cdt.png';

export const BRAND_NAME = 'Côte d’Ivoire Tourisme';

/**
 * Logo officiel détouré (fond transparent). La largeur se règle avec className (ex. w-36).
 * variant « onOrange » : logo couleur posé sur une pastille crème (lisible sur l'orange) ; « color » : logo seul, pour les fonds clairs.
 */
export function BrandLogo({ className = 'w-36', variant = 'onOrange' }: { className?: string; variant?: 'onOrange' | 'color' }) {
  const [failed, setFailed] = useState(false);
  const onOrange = variant === 'onOrange';

  return (
    <span
      className={`block max-w-full ${onOrange ? 'rounded-2xl bg-[#FFF8EF] px-3 py-1.5 shadow-[0_6px_18px_-8px_rgba(120,40,0,0.55)] ring-1 ring-white/60' : ''} ${className}`}
    >
      {failed ? (
        <span className="block text-center text-sm font-semibold text-[#781810]">{BRAND_NAME}</span>
      ) : (
        <img
          src={logoColor}
          alt={BRAND_NAME}
          width={866}
          height={384}
          onError={() => setFailed(true)}
          className="block h-auto w-full"
        />
      )}
    </span>
  );
}

/** Signature discrète en bas de page. */
export function BrandSignature() {
  return (
    <div className="flex flex-col items-center gap-1 px-6 pb-4 pt-2 opacity-80">
      <BrandLogo className="w-24" variant="color" />
    </div>
  );
}
