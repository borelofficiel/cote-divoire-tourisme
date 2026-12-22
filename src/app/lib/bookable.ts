// Convertit les fiches de n'importe quelle page (expérience, hôtel, lieu...)
// au format attendu par la page de réservation.
const FALLBACK_PRICE = 20000;

export function parsePrice(price: unknown): number {
  if (typeof price === 'number') return price;
  if (typeof price !== 'string') return FALLBACK_PRICE;
  if (/gratuit|free/i.test(price)) return 0;
  const match = price.match(/\d[\d\s.,]*/);
  const amount = match ? Number(match[0].replace(/\D/g, '')) : 0;
  return amount > 0 ? amount : FALLBACK_PRICE;
}

export function toBookable(raw: any) {
  const city = raw.city ?? raw.location ?? "Côte d'Ivoire";
  return {
    ...raw,
    name: raw.name ?? raw.title,
    city,
    address: raw.address ?? raw.location ?? city,
    subCategory: raw.subCategory ?? raw.category ?? '',
    price: parsePrice(raw.price),
    features: raw.features ?? raw.amenities ?? (raw.duration ? [raw.duration] : undefined),
  };
}
