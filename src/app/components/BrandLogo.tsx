import { useState } from 'react';
import logoColor from '../../assets/logo-cdt.png';
import logoWhite from '../../assets/logo-cdt-white.png';

export const BRAND_NAME = 'Côte d’Ivoire Tourisme';

/**
 * Logo officiel détouré (fond transparent). La largeur se règle avec className (ex. w-36).
 * variant « onOrange » : texte blanc, pour les en-têtes orange ; « color » : original, pour les fonds clairs.
 */
export function BrandLogo({ className = 'w-36', variant = 'onOrange' }: { className?: string; variant?: 'onOrange' | 'color' }) {
  const logo = variant === 'onOrange' ? logoWhite : logoColor;
  const [failed, setFailed] = useState(false);

  return (
    <span className={`block max-w-full ${className}`}>
      {failed ? (
        <span className="block text-center text-sm font-semibold text-[#781810]">{BRAND_NAME}</span>
      ) : (
        <img
          src={logo}
          alt={BRAND_NAME}
          width={895}
          height={400}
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
