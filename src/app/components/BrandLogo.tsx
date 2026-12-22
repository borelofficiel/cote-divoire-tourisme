import { useState } from 'react';
import logo from '../../assets/logo-cdt.png';

export const BRAND_NAME = 'Côte d’Ivoire Tourisme';

/** Logo officiel détouré (fond transparent). La largeur se règle avec className (ex. w-36). */
export function BrandLogo({ className = 'w-36' }: { className?: string }) {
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
      <BrandLogo className="w-24" />
    </div>
  );
}
