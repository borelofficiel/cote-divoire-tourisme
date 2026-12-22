import { PhotoKey, photo } from './photos';

// Catalogue unique de l'application : villes, lieux, maquis, festivals, hébergements...
// Toutes les pages (Accueil, Explorer, Destinations, Créer mon itinéraire) lisent ces données,
// pour que noms, prix et villes restent identiques partout.

// ---------------------------------------------------------------------------
// Images : uniquement des photos réelles de Côte d'Ivoire (voir photos.ts)
// ---------------------------------------------------------------------------
const P = (k: PhotoKey) => photo(k, 500);
const HERO = (k: PhotoKey) => photo(k, 960);

// ---------------------------------------------------------------------------
// Villes
// ---------------------------------------------------------------------------
export interface CityInfo {
  name: string;
  region: string;
  zone: 'Littoral' | 'Centre' | 'Nord' | 'Ouest' | 'Est';
  tagline: string;
  image: string;
  lat: number;
  lng: number;
}

export const CITIES: CityInfo[] = [
  { name: 'Abidjan', region: 'Lagunes', zone: 'Littoral', tagline: 'Lagune, Plateau et nuits ivoiriennes', image: HERO('plateauNight'), lat: 5.36, lng: -4.008 },
  { name: 'Grand-Bassam', region: 'Sud-Comoé', zone: 'Littoral', tagline: 'Ville historique, patrimoine UNESCO', image: HERO('bassamColonial'), lat: 5.211, lng: -3.738 },
  { name: 'Assinie', region: 'Sud-Comoé', zone: 'Littoral', tagline: 'Plages entre océan et lagune', image: HERO('assinieBeach'), lat: 5.133, lng: -3.317 },
  { name: 'Jacqueville', region: 'Grands-Ponts', zone: 'Littoral', tagline: 'Presqu’île tranquille et plages', image: HERO('jacqPalms'), lat: 5.205, lng: -4.418 },
  { name: 'Sassandra', region: 'Gbôklé', zone: 'Littoral', tagline: 'Embouchure, pirogues et vieux phare', image: HERO('sassandraBay'), lat: 4.95, lng: -6.083 },
  { name: 'San-Pédro', region: 'San-Pédro', zone: 'Littoral', tagline: 'Port, cacao et plages sauvages', image: HERO('sanpedroBeach'), lat: 4.7485, lng: -6.636 },
  { name: 'Grand-Béréby', region: 'San-Pédro', zone: 'Littoral', tagline: 'Baie des Sirènes et tortues marines', image: HERO('berebySea'), lat: 4.646, lng: -6.921 },
  { name: 'Yamoussoukro', region: 'Lacs', zone: 'Centre', tagline: 'Capitale politique et Basilique', image: HERO('basilique'), lat: 6.8276, lng: -5.2893 },
  { name: 'Bouaké', region: 'Gbêkê', zone: 'Centre', tagline: 'Cœur du pays baoulé, carnaval', image: HERO('marketUmbrellas'), lat: 7.6944, lng: -5.0303 },
  { name: 'Man', region: 'Tonkpi', zone: 'Ouest', tagline: 'Cascades, montagnes et masques', image: HERO('dentMan'), lat: 7.4125, lng: -7.5547 },
  { name: 'Taï', region: 'Cavally', zone: 'Ouest', tagline: 'Forêt primaire et chimpanzés', image: HERO('chimp'), lat: 5.8667, lng: -7.4667 },
  { name: 'Korhogo', region: 'Poro', zone: 'Nord', tagline: 'Art sénoufo, toiles et tisserands', image: HERO('waran'), lat: 9.458, lng: -5.6294 },
  { name: 'Kong', region: 'Tchologo', zone: 'Nord', tagline: 'Mosquées soudanaises, UNESCO', image: HERO('kong'), lat: 9.151, lng: -4.61 },
  { name: 'Bouna', region: 'Bounkani', zone: 'Nord', tagline: 'Porte du parc de la Comoé', image: HERO('comoeRiver'), lat: 9.27, lng: -3.0 },
  { name: 'Bondoukou', region: 'Gontougo', zone: 'Est', tagline: 'La ville aux mille mosquées', image: HERO('bondoukou'), lat: 8.04, lng: -2.8 },
  { name: 'Abengourou', region: 'Indénié-Djuablin', zone: 'Est', tagline: 'Royaume de l’Indénié et cacao', image: HERO('abengMarket'), lat: 6.73, lng: -3.496 },
];

export const CITY_NAMES = CITIES.map(c => c.name);
export const getCity = (name: string) => CITIES.find(c => c.name === name);

// ---------------------------------------------------------------------------
// Catégories
// ---------------------------------------------------------------------------
export type Category =
  | 'Activités à découvrir'
  | 'Festivals & événements'
  | 'Hébergements'
  | 'Restauration'
  | 'Locations de véhicules'
  | 'Facilitateurs de voyages';

export const CATEGORIES: Record<Category, string[]> = {
  'Activités à découvrir': ['Lieux à visiter', 'Plages', 'Nature & parcs', 'Musées', 'Circuits touristiques'],
  'Festivals & événements': ['Festivals', 'Fêtes traditionnelles', 'Événements'],
  'Hébergements': ['Hôtels', "Maisons d'hôtes", 'Lodges & campements'],
  'Restauration': ['Maquis', 'Restaurants'],
  'Locations de véhicules': ['4x4', 'Mini car', 'Berline'],
  'Facilitateurs de voyages': ['Guides touristiques', 'Agences de voyages', 'Travel planners'],
};

export const CATEGORY_LIST = Object.keys(CATEGORIES) as Category[];

export const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

export interface CatalogItem {
  id: string;
  name: string;
  city: string;
  category: Category;
  subCategory: string;
  description: string;
  image: string;
  /** Prix en FCFA ; 0 = gratuit ; null = sur devis */
  price: number | null;
  unit?: 'nuit' | 'jour' | 'pers.';
  rating: number;
  address: string;
  features: string[];
  /** Festivals : mois principal (voir MONTHS) et période */
  month?: string;
  date?: string;
  /** Maquis : distinction « Maquis Étoilés » (1 à 3) */
  stars?: number;
}

type Row = Omit<CatalogItem, 'id' | 'category' | 'address'> & { address?: string };

const subToCategory = (sub: string): Category =>
  CATEGORY_LIST.find(cat => CATEGORIES[cat].includes(sub))!;

let seq = 0;
const make = (rows: Row[]): CatalogItem[] =>
  rows.map(r => ({
    ...r,
    id: `c${++seq}`,
    category: subToCategory(r.subCategory),
    address: r.address ?? r.city,
  }));

// ---------------------------------------------------------------------------
// Données
// ---------------------------------------------------------------------------
export const CATALOG: CatalogItem[] = make([
  // ======================= ABIDJAN =======================
  { name: 'Le Plateau', city: 'Abidjan', subCategory: 'Lieux à visiter', description: 'Quartier d’affaires, tours modernes et vue sur la lagune Ébrié', image: P('plateauDay'), price: 0, rating: 4.6, address: 'Abidjan, Plateau', features: ['Visite libre', 'Architecture', 'Shopping'] },
  { name: 'Cathédrale Saint-Paul', city: 'Abidjan', subCategory: 'Lieux à visiter', description: 'Architecture audacieuse signée Aldo Spirito, face à la lagune', image: P('cathedrale'), price: 0, rating: 4.7, address: 'Abidjan, Plateau', features: ['Patrimoine', 'Vue lagune', 'Photos'] },
  { name: 'Marché de Treichville', city: 'Abidjan', subCategory: 'Lieux à visiter', description: 'Pagnes, épices, artisanat : l’effervescence d’un grand marché', image: P('treichStreet'), price: 0, rating: 4.4, address: 'Abidjan, Treichville', features: ['Artisanat', 'Pagnes', 'Ambiance'] },
  { name: 'Musée des Civilisations', city: 'Abidjan', subCategory: 'Musées', description: 'Masques, statuaire et objets rituels des peuples ivoiriens', image: P('museeFacade'), price: 3000, unit: 'pers.', rating: 4.6, address: 'Abidjan, Plateau', features: ['Collections', 'Visite guidée', 'Boutique'] },
  { name: 'Parc national du Banco', city: 'Abidjan', subCategory: 'Nature & parcs', description: 'Forêt primaire au cœur de la ville, sentiers et arbres géants', image: P('banco'), price: 2000, unit: 'pers.', rating: 4.7, address: 'Abidjan, Adjamé / Yopougon', features: ['Randonnée', 'Forêt', 'Famille'] },
  { name: 'Zoo national d’Abidjan', city: 'Abidjan', subCategory: 'Nature & parcs', description: 'Parc zoologique familial dans la verdure de Cocody', image: P('comoeMonkey'), price: 2500, unit: 'pers.', rating: 4.2, address: 'Abidjan, Cocody', features: ['Animaux', 'Famille', 'Pique-nique'] },
  { name: 'Circuit lagune Ébrié', city: 'Abidjan', subCategory: 'Circuits touristiques', description: 'Tour en bateau, îles et villages de pêcheurs', image: P('lagoonBoat'), price: 12000, unit: 'pers.', rating: 4.8, address: 'Abidjan, embarcadère de Treichville', features: ['Bateau', '2 heures', 'Boissons'] },
  { name: 'Circuit Abidjan – Grand-Bassam', city: 'Abidjan', subCategory: 'Circuits touristiques', description: 'Journée découverte : Plateau, puis quartier France à Bassam', image: P('bassamColonial'), price: 20000, unit: 'pers.', rating: 4.7, address: 'Départ Abidjan, Plateau', features: ['1 journée', 'Transport', 'Guide'] },
  { name: 'Hôtel Ivoire', city: 'Abidjan', subCategory: 'Hôtels', description: 'Hôtel 5 étoiles iconique au bord de la lagune', image: P('hotelIvoirePool'), price: 85000, unit: 'nuit', rating: 4.8, address: 'Abidjan, Cocody', features: ['Piscine', 'Spa', 'Restaurants'] },
  { name: 'Golden Tulip Le Diplomate', city: 'Abidjan', subCategory: 'Hôtels', description: 'Confort moderne, idéal pour un séjour d’affaires', image: P('plateauCathedral'), price: 45000, unit: 'nuit', rating: 4.6, address: 'Abidjan, Deux-Plateaux', features: ['WiFi', 'Piscine', 'Navette'] },
  { name: 'Villa Sublime', city: 'Abidjan', subCategory: "Maisons d'hôtes", description: 'Maison d’hôtes de charme avec jardin tropical', image: P('hotelGarden'), price: 25000, unit: 'nuit', rating: 4.7, address: 'Abidjan, Deux-Plateaux', features: ['Petit-déjeuner', 'Jardin', 'WiFi'] },
  { name: 'Chez la Mère', city: 'Abidjan', subCategory: 'Maquis', description: 'Maquis de référence, cuisine généreuse et service soigné', image: P('ivorianDishes'), price: 5000, unit: 'pers.', rating: 4.7, stars: 3, address: 'Abidjan, Plateau', features: ['Poulet DG', 'Grillades', 'Climatisé'] },
  { name: 'Maquis du Val', city: 'Abidjan', subCategory: 'Maquis', description: 'Ambiance conviviale sous les paillotes, poulet braisé', image: P('maquisScene'), price: 4000, unit: 'pers.', rating: 4.8, stars: 3, address: 'Abidjan, Cocody', features: ['Poulet braisé', 'Attiéké', 'Terrasse'] },
  { name: 'Allocodrome de Cocody', city: 'Abidjan', subCategory: 'Maquis', description: 'Le temple de l’alloco et des brochettes, très animé le soir', image: P('allocoBuffet'), price: 2500, unit: 'pers.', rating: 4.5, stars: 2, address: 'Abidjan, Cocody', features: ['Alloco', 'Brochettes', 'Soirée'] },
  { name: 'Chez Amidou', city: 'Abidjan', subCategory: 'Maquis', description: 'Kedjenou mijoté en canari, ambiance de Yopougon', image: P('kedjenou'), price: 3500, unit: 'pers.', rating: 4.3, stars: 2, address: 'Abidjan, Yopougon', features: ['Kedjenou', 'Foutou', 'Musique'] },
  { name: 'Espace Faya', city: 'Abidjan', subCategory: 'Maquis', description: 'Grand maquis festif, poisson braisé et DJ le week-end', image: P('grills'), price: 6000, unit: 'pers.', rating: 4.6, stars: 2, address: 'Abidjan, Yopougon', features: ['Poisson braisé', 'DJ', 'Grand espace'] },
  { name: 'Maquis Banco', city: 'Abidjan', subCategory: 'Maquis', description: 'Petit maquis populaire, brochettes et alloco', image: P('brochettes'), price: 3000, unit: 'pers.', rating: 4.1, stars: 1, address: 'Abidjan, Adjamé', features: ['Brochettes', 'Alloco', 'Petit prix'] },
  { name: 'Le Jardin Gourmand', city: 'Abidjan', subCategory: 'Maquis', description: 'Garba et foutou à petit prix, cadre simple', image: P('garbaPlate'), price: 2000, unit: 'pers.', rating: 3.9, stars: 1, address: 'Abidjan, Marcory', features: ['Garba', 'Foutou', 'Rapide'] },
  { name: 'Le Méchoui', city: 'Abidjan', subCategory: 'Restaurants', description: 'Grillades et cuisine ivoirienne revisitée', image: P('allocoPlate'), price: 9000, unit: 'pers.', rating: 4.6, address: 'Abidjan, Zone 4', features: ['Grillades', 'Bar', 'Terrasse'] },
  { name: 'La Bâche', city: 'Abidjan', subCategory: 'Restaurants', description: 'Gastronomie franco-ivoirienne en terrasse sur la lagune', image: P('foutouSpread'), price: 15000, unit: 'pers.', rating: 4.8, address: 'Abidjan, Marcory', features: ['Vue lagune', 'Menu varié', 'Bar'] },
  { name: 'FEMUA', city: 'Abidjan', subCategory: 'Festivals', description: 'Festival des Musiques Urbaines d’Anoumabo, grands concerts gratuits et payants', image: P('folkDance'), price: 5000, unit: 'pers.', rating: 4.9, address: 'Abidjan, Anoumabo (Marcory)', month: 'Avril', date: 'Fin avril', features: ['Concerts', 'Artistes africains', 'Village festival'] },
  { name: 'MASA – Marché des Arts du Spectacle', city: 'Abidjan', subCategory: 'Festivals', description: 'Théâtre, danse et musique de toute l’Afrique (années paires)', image: P('zaouliDancer'), price: 3000, unit: 'pers.', rating: 4.8, address: 'Abidjan, Palais de la Culture', month: 'Mars', date: 'Mars (années paires)', features: ['Spectacles', 'Danse', 'Théâtre'] },
  { name: 'Mother Africa', city: 'Abidjan', subCategory: 'Événements', description: 'Grand show musical et concerts', image: P('folkWomen'), price: 10000, unit: 'pers.', rating: 4.5, address: 'Abidjan', month: 'Avril', date: '28 avril', features: ['Concert', 'Show', 'Soirée'] },
  { name: 'Fête de la Musique', city: 'Abidjan', subCategory: 'Événements', description: 'Concerts gratuits dans toute la ville', image: P('plateauNight'), price: 0, rating: 4.8, address: 'Abidjan, plusieurs lieux', month: 'Juin', date: '21 juin', features: ['Gratuit', 'Concerts', 'Ambiance'] },
  { name: 'Fête nationale', city: 'Abidjan', subCategory: 'Événements', description: 'Fête de l’Indépendance : défilés, concerts et feux d’artifice', image: P('masksFlag'), price: 0, rating: 4.7, address: 'Abidjan', month: 'Août', date: '7 août', features: ['Gratuit', 'Défilé', 'Feux d’artifice'] },
  { name: 'Journées du Cacao et du Chocolat', city: 'Abidjan', subCategory: 'Événements', description: 'Salon, dégustations et ateliers autour du cacao ivoirien', image: P('abengMarket'), price: 2000, unit: 'pers.', rating: 4.5, address: 'Abidjan, Plateau', month: 'Octobre', date: 'Début octobre', features: ['Dégustation', 'Ateliers', 'Salon'] },
  { name: 'Réveillon à Abidjan', city: 'Abidjan', subCategory: 'Événements', description: 'Concerts, soirées et feux d’artifice pour le Nouvel An', image: P('plateauNight'), price: 10000, unit: 'pers.', rating: 4.6, address: 'Abidjan, plusieurs lieux', month: 'Décembre', date: '31 décembre', features: ['Soirée', 'Concerts', 'Feux d’artifice'] },
  { name: 'Location 4x4 Premium', city: 'Abidjan', subCategory: '4x4', description: 'Toyota Land Cruiser pour vos circuits dans tout le pays', image: P('bouakeAvenue'), price: 50000, unit: 'jour', rating: 4.6, address: 'Abidjan, Marcory', features: ['Climatisation', 'GPS', 'Assurance'] },
  { name: 'Berlines Tourisme', city: 'Abidjan', subCategory: 'Berline', description: 'Berlines confortables avec chauffeur', image: P('plateauCathedral'), price: 30000, unit: 'jour', rating: 4.7, address: 'Abidjan, aéroport FHB', features: ['Chauffeur', 'Climatisé', 'Aéroport'] },
  { name: 'Mini Car Abidjan', city: 'Abidjan', subCategory: 'Mini car', description: 'Minibus 18 places pour groupes', image: P('bouakeAvenue'), price: 45000, unit: 'jour', rating: 4.4, address: 'Abidjan, Treichville', features: ['18 places', 'Chauffeur', 'Climatisé'] },
  { name: 'Ivoire Voyages', city: 'Abidjan', subCategory: 'Agences de voyages', description: 'Billets, circuits, hôtels et visas', image: P('plateauDay'), price: null, rating: 4.8, address: 'Abidjan, Plateau', features: ['Circuits', 'Réservations', 'Visa'] },
  { name: 'Sublime Travel Planner', city: 'Abidjan', subCategory: 'Travel planners', description: 'Circuits personnalisés sur mesure dans tout le pays', image: P('lagoonBoatYellow'), price: null, rating: 4.9, address: 'Abidjan, Cocody', features: ['Sur mesure', 'Assistance 24/7', 'Multilingue'] },

  // ======================= GRAND-BASSAM =======================
  { name: 'Quartier France', city: 'Grand-Bassam', subCategory: 'Lieux à visiter', description: 'Ancienne capitale coloniale, inscrite au patrimoine mondial de l’UNESCO', image: P('bassamColonial'), price: 0, rating: 4.8, address: 'Grand-Bassam, Quartier France', features: ['UNESCO', 'Architecture', 'Balade'] },
  { name: 'Musée national du Costume', city: 'Grand-Bassam', subCategory: 'Musées', description: 'Costumes et parures traditionnels dans l’ancien palais des gouverneurs', image: P('folkWomen'), price: 1500, unit: 'pers.', rating: 4.5, address: 'Grand-Bassam, Quartier France', features: ['Collections', 'Histoire', 'Guide'] },
  { name: 'Village artisanal', city: 'Grand-Bassam', subCategory: 'Lieux à visiter', description: 'Sculpteurs, tisserands et vendeurs de pagnes au bord de la route', image: P('beads'), price: 0, rating: 4.3, address: 'Grand-Bassam, entrée de ville', features: ['Artisanat', 'Souvenirs', 'Rencontres'] },
  { name: 'Plage de Grand-Bassam', city: 'Grand-Bassam', subCategory: 'Plages', description: 'Longue plage de sable, paillotes et coucher de soleil', image: P('jacqBeach'), price: 0, rating: 4.5, address: 'Grand-Bassam, bord de mer', features: ['Détente', 'Paillotes', 'Coucher de soleil'] },
  { name: 'Hôtel La Nouvelle Paillote', city: 'Grand-Bassam', subCategory: 'Hôtels', description: 'Hôtel en bord de mer, à deux pas du quartier France', image: P('jacqBeach'), price: 35000, unit: 'nuit', rating: 4.4, address: 'Grand-Bassam, bord de mer', features: ['Plage', 'Piscine', 'Restaurant'] },
  { name: 'Maison Coloniale Bassam', city: 'Grand-Bassam', subCategory: "Maisons d'hôtes", description: 'Chambres d’hôtes dans une demeure restaurée', image: P('palaisNzima'), price: 22000, unit: 'nuit', rating: 4.6, address: 'Grand-Bassam, Quartier France', features: ['Charme', 'Petit-déjeuner', 'Calme'] },
  { name: 'Chez Ambroise', city: 'Grand-Bassam', subCategory: 'Maquis', description: 'Poisson braisé et attiéké les pieds dans le sable', image: P('attiekeFish'), price: 5000, unit: 'pers.', rating: 4.6, stars: 3, address: 'Grand-Bassam, bord de mer', features: ['Poisson braisé', 'Attiéké', 'Vue mer'] },
  { name: 'Maquis La Lagune', city: 'Grand-Bassam', subCategory: 'Maquis', description: 'Crabes, crevettes et ambiance lagunaire', image: P('grillNight'), price: 4500, unit: 'pers.', rating: 4.3, stars: 2, address: 'Grand-Bassam, pont de la Victoire', features: ['Fruits de mer', 'Lagune', 'Terrasse'] },
  { name: 'Le Wharf de Bassam', city: 'Grand-Bassam', subCategory: 'Restaurants', description: 'Fruits de mer frais face à l’océan', image: P('foutouSpread'), price: 12000, unit: 'pers.', rating: 4.5, address: 'Grand-Bassam, Quartier France', features: ['Fruits de mer', 'Vue mer', 'Bar'] },
  { name: 'Fête de l’Abissa', city: 'Grand-Bassam', subCategory: 'Fêtes traditionnelles', description: 'Grande fête N’zima : tambours, danses et « jugement » public de l’année', image: P('abissa'), price: 0, rating: 5, address: 'Grand-Bassam, place de l’Abissa', month: 'Octobre', date: 'Fin oct. – début nov.', features: ['Gratuit', 'Tambours', 'Tradition N’zima'] },
  { name: 'Festival des Arts de Bassam', city: 'Grand-Bassam', subCategory: 'Festivals', description: 'Théâtre, peinture et spectacles de rue dans le quartier historique', image: P('zaouliGroup'), price: 2000, unit: 'pers.', rating: 4.5, address: 'Grand-Bassam, Quartier France', month: 'Avril', date: '20 – 25 avril', features: ['Arts de rue', 'Expositions', 'Théâtre'] },

  { name: 'Popo Carnaval de Bonoua', city: 'Grand-Bassam', subCategory: 'Festivals', description: 'Le grand carnaval abouré : défilés costumés, masques blancs et chars, à 20 km de Bassam', image: P('popo'), price: 0, rating: 4.9, address: 'Bonoua, à 20 km de Grand-Bassam', month: 'Avril', date: 'Avril', features: ['Gratuit', 'Défilés', 'Masques'] },

  // ======================= ASSINIE =======================
  { name: 'Plage d’Assinie', city: 'Assinie', subCategory: 'Plages', description: 'Sable fin entre océan et lagune, eaux calmes côté lagune', image: P('assinieBeach'), price: 0, rating: 4.9, address: 'Assinie-Mafia', features: ['Baignade', 'Détente', 'Photos'] },
  { name: 'Balade en pirogue sur la lagune Aby', city: 'Assinie', subCategory: 'Circuits touristiques', description: 'Mangroves, îlots et villages de pêcheurs', image: P('assinieLagoon'), price: 10000, unit: 'pers.', rating: 4.7, address: 'Assinie, embarcadère', features: ['Pirogue', '2 heures', 'Nature'] },
  { name: 'Sports nautiques d’Assinie', city: 'Assinie', subCategory: 'Plages', description: 'Jet-ski, kayak et paddle sur la lagune', image: P('lagoonBoatYellow'), price: 15000, unit: 'pers.', rating: 4.5, address: 'Assinie-Mafia', features: ['Jet-ski', 'Kayak', 'Paddle'] },
  { name: 'Maison d’Hôtes Assinie', city: 'Assinie', subCategory: "Maisons d'hôtes", description: 'Bungalows de charme les pieds dans l’eau', image: P('jacqPalms'), price: 25000, unit: 'nuit', rating: 4.7, address: 'Assinie-Mafia', features: ['Plage privée', 'Petit-déjeuner', 'Calme'] },
  { name: 'Assinie Beach Resort', city: 'Assinie', subCategory: 'Hôtels', description: 'Resort entre océan et lagune, piscine à débordement', image: P('resortNight'), price: 70000, unit: 'nuit', rating: 4.6, address: 'Assinie-Mafia', features: ['Piscine', 'Plage', 'Restaurant'] },
  { name: 'Maquis Le Cocotier', city: 'Assinie', subCategory: 'Maquis', description: 'Poisson braisé sous les cocotiers, sauce claire', image: P('maquisRoadside'), price: 4500, unit: 'pers.', rating: 4.5, stars: 2, address: 'Assinie, village', features: ['Poisson braisé', 'Attiéké', 'Plage'] },
  { name: 'Pâques à Assinie', city: 'Assinie', subCategory: 'Événements', description: 'Le grand week-end festif de la côte : plages, concerts et soirées', image: P('folkDance'), price: 0, rating: 4.6, address: 'Assinie-Mafia', month: 'Avril', date: 'Week-end de Pâques', features: ['Plage', 'Soirées', 'DJ'] },

  // ======================= JACQUEVILLE =======================
  { name: 'Complexe hôtelier Grand Roi', city: 'Jacqueville', subCategory: 'Hôtels', description: 'Hôtel moderne au cœur de la presqu’île', image: P('grandRoi'), price: 30000, unit: 'nuit', rating: 4.3, address: 'Jacqueville, centre', features: ['Climatisé', 'Restaurant', 'Parking'] },
  { name: 'Plages de Jacqueville', city: 'Jacqueville', subCategory: 'Plages', description: 'Plages peu fréquentées, idéales pour un week-end au calme', image: P('jacqBeach'), price: 0, rating: 4.4, address: 'Jacqueville, front de mer', features: ['Calme', 'Baignade', 'Nature'] },
  { name: 'Maisons coloniales de Jacqueville', city: 'Jacqueville', subCategory: 'Lieux à visiter', description: 'Anciennes demeures de commerçants, balade patrimoine', image: P('jacqPalms'), price: 0, rating: 4.1, address: 'Jacqueville, centre', features: ['Patrimoine', 'Balade', 'Photos'] },
  { name: 'Campement de la Presqu’île', city: 'Jacqueville', subCategory: 'Lodges & campements', description: 'Bungalows simples entre lagune et océan', image: P('jacqPalms'), price: 18000, unit: 'nuit', rating: 4.3, address: 'Jacqueville', features: ['Bungalows', 'Lagune', 'Calme'] },
  { name: 'Maquis du Pont', city: 'Jacqueville', subCategory: 'Maquis', description: 'Capitaine braisé et attiéké à la sortie du pont', image: P('attiekeFish'), price: 4000, unit: 'pers.', rating: 4.2, stars: 1, address: 'Jacqueville, pont Philippe-Grégoire-Yacé', features: ['Capitaine', 'Attiéké', 'Vue lagune'] },

  // ======================= SASSANDRA =======================
  { name: 'Embouchure du Sassandra en pirogue', city: 'Sassandra', subCategory: 'Circuits touristiques', description: 'Remontée du fleuve, mangroves et oiseaux', image: P('sassandraPalms'), price: 10000, unit: 'pers.', rating: 4.6, address: 'Sassandra, port de pêche', features: ['Pirogue', 'Oiseaux', 'Mangrove'] },
  { name: 'Vieux phare de Sassandra', city: 'Sassandra', subCategory: 'Lieux à visiter', description: 'Point de vue sur la baie et la ville coloniale', image: P('sassandraBay'), price: 0, rating: 4.3, address: 'Sassandra, colline du phare', features: ['Panorama', 'Histoire', 'Photos'] },
  { name: 'Plages de Sassandra', city: 'Sassandra', subCategory: 'Plages', description: 'Criques sauvages bordées de rochers et de cocotiers', image: P('sassandraRocks'), price: 0, rating: 4.6, address: 'Sassandra, route de San-Pédro', features: ['Criques', 'Surf', 'Sauvage'] },
  { name: 'Campement de la Baie', city: 'Sassandra', subCategory: 'Lodges & campements', description: 'Paillotes en bord de plage, ambiance nature', image: P('sassandraPalms'), price: 15000, unit: 'nuit', rating: 4.4, address: 'Sassandra, plage', features: ['Plage', 'Repas', 'Calme'] },
  { name: 'Maquis des Pêcheurs', city: 'Sassandra', subCategory: 'Maquis', description: 'Poisson du jour grillé au retour des pirogues', image: P('grillNight'), price: 3500, unit: 'pers.', rating: 4.5, stars: 2, address: 'Sassandra, port de pêche', features: ['Poisson du jour', 'Attiéké', 'Port'] },

  // ======================= SAN-PÉDRO =======================
  { name: 'Port de San-Pédro', city: 'San-Pédro', subCategory: 'Lieux à visiter', description: 'Premier port d’exportation de cacao au monde', image: P('sanpedroBeach'), price: 0, rating: 4.1, address: 'San-Pédro, zone portuaire', features: ['Industrie', 'Cacao', 'Photos'] },
  { name: 'Plage de Monogaga', city: 'San-Pédro', subCategory: 'Plages', description: 'Plage sauvage bordée de cocotiers, eau turquoise', image: P('berebyRiver'), price: 0, rating: 4.8, address: 'Monogaga, à 40 km de San-Pédro', features: ['Sauvage', 'Baignade', 'Pique-nique'] },
  { name: 'Plages de San-Pédro', city: 'San-Pédro', subCategory: 'Plages', description: 'Plages de la ville et spots de surf', image: P('sanpedroBeach'), price: 0, rating: 4.5, address: 'San-Pédro, bord de mer', features: ['Surf', 'Baignade', 'Détente'] },
  { name: 'Circuit Parc de Taï au départ de San-Pédro', city: 'San-Pédro', subCategory: 'Circuits touristiques', description: 'Excursion 3 jours en forêt primaire avec écoguides', image: P('taiForest'), price: 75000, unit: 'pers.', rating: 4.9, address: 'San-Pédro, départ agences', features: ['3 j / 2 n', 'Tout inclus', 'Guide'] },
  { name: 'Hôtel Balmer Lawson', city: 'San-Pédro', subCategory: 'Hôtels', description: 'Hôtel en bord de mer avec plage privée', image: P('resortNight'), price: 45000, unit: 'nuit', rating: 4.5, address: 'San-Pédro, boulevard maritime', features: ['Plage privée', 'Piscine', 'Restaurant'] },
  { name: 'Maquis Le Baobab', city: 'San-Pédro', subCategory: 'Maquis', description: 'Poisson braisé, kedjenou et bière fraîche', image: P('brochettes'), price: 4000, unit: 'pers.', rating: 4.4, stars: 2, address: 'San-Pédro, Bardot', features: ['Poisson braisé', 'Kedjenou', 'Terrasse'] },
  { name: 'Restaurant Le Wharf', city: 'San-Pédro', subCategory: 'Restaurants', description: 'Fruits de mer frais avec vue sur le port', image: P('foutouSpread'), price: 12000, unit: 'pers.', rating: 4.7, address: 'San-Pédro, zone portuaire', features: ['Fruits de mer', 'Vue mer', 'Bar'] },
  { name: 'Festival du Café-Cacao', city: 'San-Pédro', subCategory: 'Festivals', description: 'Salon des producteurs, dégustations et concerts', image: P('abengMarket'), price: 2000, unit: 'pers.', rating: 4.4, address: 'San-Pédro, centre-ville', month: 'Novembre', date: '22 – 25 novembre', features: ['Dégustation', 'Producteurs', 'Concerts'] },
  { name: 'Location 4x4 Côte Ouest', city: 'San-Pédro', subCategory: '4x4', description: '4x4 avec chauffeur pour Taï, Monogaga et Grand-Béréby', image: P('taiForest'), price: 55000, unit: 'jour', rating: 4.5, address: 'San-Pédro, centre', features: ['Chauffeur', 'Pistes', 'Assurance'] },

  // ======================= GRAND-BÉRÉBY =======================
  { name: 'Baie des Sirènes', city: 'Grand-Béréby', subCategory: 'Plages', description: 'L’une des plus belles baies du pays, sable blanc et rochers', image: P('berebySea'), price: 0, rating: 4.9, address: 'Grand-Béréby', features: ['Baignade', 'Snorkeling', 'Photos'] },
  { name: 'Observation des tortues marines', city: 'Grand-Béréby', subCategory: 'Nature & parcs', description: 'Sortie de nuit avec une association locale pour voir les pontes', image: P('berebyRiver'), price: 8000, unit: 'pers.', rating: 4.8, address: 'Grand-Béréby, plages de ponte', features: ['Nuit', 'Écotourisme', 'Guide'] },
  { name: 'Lodge de la Baie', city: 'Grand-Béréby', subCategory: 'Lodges & campements', description: 'Bungalows face à l’océan, cuisine de la mer', image: P('berebySea'), price: 40000, unit: 'nuit', rating: 4.6, address: 'Grand-Béréby, Baie des Sirènes', features: ['Vue mer', 'Restaurant', 'Calme'] },
  { name: 'Maquis de la Baie', city: 'Grand-Béréby', subCategory: 'Maquis', description: 'Langouste et poisson grillé à petit prix', image: P('attiekeFish'), price: 5000, unit: 'pers.', rating: 4.4, stars: 2, address: 'Grand-Béréby, village', features: ['Langouste', 'Poisson', 'Plage'] },

  // ======================= YAMOUSSOUKRO =======================
  { name: 'Basilique Notre-Dame de la Paix', city: 'Yamoussoukro', subCategory: 'Lieux à visiter', description: 'L’une des plus grandes églises du monde, vitraux monumentaux', image: P('basilique'), price: 2000, unit: 'pers.', rating: 5, address: 'Yamoussoukro, Riviera', features: ['Visite guidée', 'Vitraux', 'Coupole'] },
  { name: 'Lac aux Caïmans', city: 'Yamoussoukro', subCategory: 'Nature & parcs', description: 'Caïmans sacrés nourris en fin d’après-midi près du palais', image: P('croco'), price: 0, rating: 4.4, address: 'Yamoussoukro, palais présidentiel', features: ['Gratuit', 'Faune', 'Fin de journée'] },
  { name: 'Fondation Félix Houphouët-Boigny', city: 'Yamoussoukro', subCategory: 'Musées', description: 'Bâtiment monumental dédié à la paix et à l’histoire du pays', image: P('basilique'), price: 1000, unit: 'pers.', rating: 4.3, address: 'Yamoussoukro', features: ['Histoire', 'Architecture', 'Guide'] },
  { name: 'Circuit de la capitale', city: 'Yamoussoukro', subCategory: 'Circuits touristiques', description: 'Basilique, lacs, grandes avenues et mosquée en une journée', image: P('basilique'), price: 15000, unit: 'pers.', rating: 4.6, address: 'Départ Yamoussoukro, centre', features: ['1 journée', 'Transport', 'Guide'] },
  { name: 'Hôtel Président', city: 'Yamoussoukro', subCategory: 'Hôtels', description: 'Hôtel 5 étoiles, golf et restaurant panoramique', image: P('hotelPresident'), price: 75000, unit: 'nuit', rating: 4.7, address: 'Yamoussoukro', features: ['Golf', 'Piscine', 'Restaurant panoramique'] },
  { name: 'Résidence Les Lacs', city: 'Yamoussoukro', subCategory: "Maisons d'hôtes", description: 'Chambres calmes près des lacs', image: P('hotelGarden'), price: 18000, unit: 'nuit', rating: 4.3, address: 'Yamoussoukro, quartier Habitat', features: ['Calme', 'WiFi', 'Parking'] },
  { name: 'Maquis Le Lac', city: 'Yamoussoukro', subCategory: 'Maquis', description: 'Kedjenou de poulet et foutou banane au bord du lac', image: P('grillNight'), price: 4000, unit: 'pers.', rating: 4.6, stars: 3, address: 'Yamoussoukro, bord du lac', features: ['Kedjenou', 'Foutou', 'Vue lac'] },
  { name: 'Maquis Chez Koffi', city: 'Yamoussoukro', subCategory: 'Maquis', description: 'Sauce graine et agouti braisé, cuisine baoulé', image: P('foutou'), price: 3500, unit: 'pers.', rating: 4.3, stars: 2, address: 'Yamoussoukro, Dioulakro', features: ['Sauce graine', 'Agouti', 'Cuisine baoulé'] },
  { name: 'Le Panoramique', city: 'Yamoussoukro', subCategory: 'Restaurants', description: 'Restaurant au sommet de l’Hôtel Président, vue sur la ville', image: P('hotelPresident'), price: 15000, unit: 'pers.', rating: 4.5, address: 'Yamoussoukro, Hôtel Président', features: ['Vue panoramique', 'Gastronomie', 'Bar'] },
  { name: 'Paquinou', city: 'Yamoussoukro', subCategory: 'Fêtes traditionnelles', description: 'Les Pâques baoulé : retour au village, danses et retrouvailles', image: P('folkWomen'), price: 0, rating: 4.7, address: 'Yamoussoukro et villages baoulé', month: 'Avril', date: 'Week-end de Pâques', features: ['Gratuit', 'Danses', 'Tradition baoulé'] },
  { name: 'Mini Car Confort', city: 'Yamoussoukro', subCategory: 'Mini car', description: 'Minibus 12 places climatisé', image: P('bouakeAvenue'), price: 35000, unit: 'jour', rating: 4.5, address: 'Yamoussoukro, gare routière', features: ['12 places', 'Climatisé', 'Chauffeur'] },

  // ======================= BOUAKÉ =======================
  { name: 'Grand marché de Bouaké', city: 'Bouaké', subCategory: 'Lieux à visiter', description: 'L’un des plus grands marchés d’Afrique de l’Ouest', image: P('marketUmbrellas'), price: 0, rating: 4.3, address: 'Bouaké, centre', features: ['Pagnes', 'Épices', 'Ambiance'] },
  { name: 'Circuit villages baoulé et danse Goli', city: 'Bouaké', subCategory: 'Circuits touristiques', description: 'Villages, tisserands et démonstration des masques Goli', image: P('danMasks'), price: 18000, unit: 'pers.', rating: 4.7, address: 'Départ Bouaké', features: ['Masques Goli', 'Villages', 'Guide'] },
  { name: 'Hôtel Le Kpêlê', city: 'Bouaké', subCategory: 'Hôtels', description: 'Hôtel central, piscine et restaurant', image: P('hotelGarden'), price: 30000, unit: 'nuit', rating: 4.2, address: 'Bouaké, Commerce', features: ['Piscine', 'Restaurant', 'WiFi'] },
  { name: 'Maquis Chez Adjoua', city: 'Bouaké', subCategory: 'Maquis', description: 'Foutou igname et sauce graine comme au village', image: P('foutouPound'), price: 3000, unit: 'pers.', rating: 4.5, stars: 2, address: 'Bouaké, Koko', features: ['Foutou', 'Sauce graine', 'Cuisine baoulé'] },
  { name: 'Allocodrome de Bouaké', city: 'Bouaké', subCategory: 'Maquis', description: 'Alloco, brochettes et poulet braisé jusque tard', image: P('allocoPlate'), price: 2500, unit: 'pers.', rating: 4.2, stars: 1, address: 'Bouaké, Air France', features: ['Alloco', 'Brochettes', 'Soirée'] },
  { name: 'Carnaval de Bouaké', city: 'Bouaké', subCategory: 'Festivals', description: 'Chars, défilés costumés et danses traditionnelles dans toute la ville', image: P('folkDance'), price: 0, rating: 4.7, address: 'Bouaké, centre-ville', month: 'Mars', date: 'Mars', features: ['Gratuit', 'Défilés', 'Danses'] },

  // ======================= MAN =======================
  { name: 'Cascades de Man', city: 'Man', subCategory: 'Nature & parcs', description: 'Chutes d’eau au cœur de la forêt, baignade possible', image: P('cascade'), price: 5000, unit: 'pers.', rating: 4.9, address: 'Man, route de la cascade', features: ['Guide inclus', 'Baignade', 'Photos'] },
  { name: 'Dent de Man', city: 'Man', subCategory: 'Nature & parcs', description: 'Randonnée vers le sommet emblématique, vue sur les 18 montagnes', image: P('dentMan'), price: 7000, unit: 'pers.', rating: 4.8, address: 'Man, village de Zobale', features: ['Randonnée', 'Panorama', 'Guide'] },
  { name: 'Mont Tonkpi', city: 'Man', subCategory: 'Nature & parcs', description: 'Deuxième sommet du pays, panorama à 1 189 m', image: P('dentMan2'), price: 5000, unit: 'pers.', rating: 4.6, address: 'Man, route de Danané', features: ['Sommet', 'Panorama', 'Fraîcheur'] },
  { name: 'Forêt sacrée des singes', city: 'Man', subCategory: 'Nature & parcs', description: 'Singes protégés par la tradition du village de Gbêpleu', image: P('comoeMonkey'), price: 2000, unit: 'pers.', rating: 4.5, address: 'Man, Gbêpleu', features: ['Singes', 'Tradition', 'Famille'] },
  { name: 'Pont de lianes de Lieupleu', city: 'Man', subCategory: 'Lieux à visiter', description: 'Pont tissé de lianes au-dessus de la rivière, expérience unique', image: P('taiForest'), price: 3000, unit: 'pers.', rating: 4.7, address: 'Lieupleu, région de Danané', features: ['Accès guidé', 'Photos', 'Culture'] },
  { name: 'Circuit des 18 Montagnes', city: 'Man', subCategory: 'Circuits touristiques', description: 'Cascades, ponts de lianes et villages en 2 jours', image: P('cascade2'), price: 45000, unit: 'pers.', rating: 4.8, address: 'Man, départ centre-ville', features: ['2 j / 1 n', 'Repas inclus', 'Transport'] },
  { name: 'Hôtel Les Cascades', city: 'Man', subCategory: 'Hôtels', description: 'Hôtel avec vue sur les montagnes et piscine', image: P('dentMan2'), price: 35000, unit: 'nuit', rating: 4.6, address: 'Man, route des cascades', features: ['Piscine', 'Restaurant', 'WiFi'] },
  { name: 'Résidence touristique Man', city: 'Man', subCategory: "Maisons d'hôtes", description: 'Séjour authentique avec vue sur la Dent de Man', image: P('dentMan'), price: 18000, unit: 'nuit', rating: 4.6, address: 'Man, quartier Libreville', features: ['Petit-déjeuner', 'Jardin', 'Vue montagne'] },
  { name: 'Maquis Chez Tantie', city: 'Man', subCategory: 'Maquis', description: 'Poulet braisé, attiéké et alloco dans une ambiance conviviale', image: P('maquisScene'), price: 4000, unit: 'pers.', rating: 4.8, stars: 3, address: 'Man, quartier Commerce', features: ['Poulet braisé', 'Attiéké', 'Alloco'] },
  { name: 'Maquis Man Village', city: 'Man', subCategory: 'Maquis', description: 'Cuisine montagnarde : riz, sauce feuilles et gibier', image: P('foutou'), price: 3500, unit: 'pers.', rating: 4.6, stars: 2, address: 'Man, Domoraud', features: ['Sauce feuilles', 'Riz local', 'Cuisine yacouba'] },
  { name: 'Restaurant La Dent de Man', city: 'Man', subCategory: 'Restaurants', description: 'Cuisine locale et internationale avec terrasse', image: P('ivorianDishes'), price: 8000, unit: 'pers.', rating: 4.5, address: 'Man, centre-ville', features: ['Terrasse', 'Spécialités locales', 'Bar'] },
  { name: 'Festival des Masques de Man', city: 'Man', subCategory: 'Fêtes traditionnelles', description: 'Masques dan, échassiers et danses sacrées de la région', image: P('danMaskDance'), price: 10000, unit: 'pers.', rating: 5, address: 'Man, stade municipal', month: 'Novembre', date: '15 – 20 novembre', features: ['Échassiers', 'Danses', 'Artisanat'] },
  { name: 'Location 4x4 Aventure', city: 'Man', subCategory: '4x4', description: 'Land Cruiser pour les pistes de montagne', image: P('dentMan2'), price: 50000, unit: 'jour', rating: 4.6, address: 'Man, gare routière', features: ['Climatisation', 'GPS', 'Assurance'] },
  { name: 'Guide Kouamé', city: 'Man', subCategory: 'Guides touristiques', description: 'Guide expérimenté des cascades et des montagnes', image: P('cascade2'), price: 15000, unit: 'jour', rating: 5, address: 'Man', features: ['Français / Anglais', 'Langues locales', '10 ans d’expérience'] },
  { name: 'Agence Sublime Man', city: 'Man', subCategory: 'Agences de voyages', description: 'Organisation complète de votre séjour dans l’Ouest', image: P('weaverMan'), price: 25000, unit: 'jour', rating: 4.9, address: 'Man, avenue principale', features: ['Circuits', 'Réservations', 'Assistance'] },

  // ======================= TAÏ =======================
  { name: 'Parc national de Taï', city: 'Taï', subCategory: 'Nature & parcs', description: 'Forêt primaire classée au patrimoine mondial de l’UNESCO', image: P('taiForest'), price: 15000, unit: 'pers.', rating: 4.9, address: 'Taï, entrée du parc', features: ['UNESCO', 'Faune', 'Écoguide'] },
  { name: 'Suivi des chimpanzés', city: 'Taï', subCategory: 'Nature & parcs', description: 'Rencontre encadrée avec des groupes habitués à l’homme', image: P('chimp'), price: 35000, unit: 'pers.', rating: 4.9, address: 'Taï, station écotouristique', features: ['Chimpanzés', 'Départ à l’aube', 'Petits groupes'] },
  { name: 'Ascension du mont Niénokoué', city: 'Taï', subCategory: 'Nature & parcs', description: 'Randonnée jusqu’au sommet, vue sur la canopée', image: P('taiForest'), price: 12000, unit: 'pers.', rating: 4.7, address: 'Taï, parc national', features: ['Randonnée', 'Canopée', 'Guide'] },
  { name: 'Écolodge de Taï', city: 'Taï', subCategory: 'Lodges & campements', description: 'Cases en lisière de forêt, repas compris', image: P('taiForest'), price: 30000, unit: 'nuit', rating: 4.5, address: 'Taï, lisière du parc', features: ['Pension complète', 'Nature', 'Guides'] },
  { name: 'Maquis La Forêt', city: 'Taï', subCategory: 'Maquis', description: 'Riz sauce graine et plats du jour simples', image: P('attiekeFish'), price: 2500, unit: 'pers.', rating: 4.1, stars: 1, address: 'Taï, centre', features: ['Sauce graine', 'Plat du jour', 'Petit prix'] },
  { name: 'Écoguides de Taï', city: 'Taï', subCategory: 'Guides touristiques', description: 'Pisteurs et guides formés à la faune du parc', image: P('chimp'), price: 20000, unit: 'jour', rating: 4.9, address: 'Taï', features: ['Faune', 'Pistage', 'Sécurité'] },

  // ======================= KORHOGO =======================
  { name: 'Village des tisserands de Waraniéné', city: 'Korhogo', subCategory: 'Lieux à visiter', description: 'Tissage de pagnes sénoufo sur métiers traditionnels', image: P('waran'), price: 2000, unit: 'pers.', rating: 4.7, address: 'Waraniéné, à 6 km de Korhogo', features: ['Tissage', 'Artisans', 'Achats'] },
  { name: 'Toiles de Fakaha', city: 'Korhogo', subCategory: 'Lieux à visiter', description: 'Village des peintres de toiles de Korhogo', image: P('toile'), price: 2000, unit: 'pers.', rating: 4.6, address: 'Fakaha, région du Poro', features: ['Peinture', 'Artisans', 'Souvenirs'] },
  { name: 'Forgerons de Koni', city: 'Korhogo', subCategory: 'Lieux à visiter', description: 'Forge traditionnelle et extraction du fer', image: P('toile2'), price: 2000, unit: 'pers.', rating: 4.4, address: 'Koni, région du Poro', features: ['Forge', 'Tradition', 'Démonstration'] },
  { name: 'Musée Péléforo Gbon Coulibaly', city: 'Korhogo', subCategory: 'Musées', description: 'Histoire de la chefferie et art sénoufo', image: P('toile2'), price: 1500, unit: 'pers.', rating: 4.3, address: 'Korhogo, centre', features: ['Art sénoufo', 'Histoire', 'Guide'] },
  { name: 'Mont Korhogo', city: 'Korhogo', subCategory: 'Nature & parcs', description: 'Colline et panorama sur la savane', image: P('waran'), price: 0, rating: 4.2, address: 'Korhogo', features: ['Gratuit', 'Panorama', 'Coucher de soleil'] },
  { name: 'Hôtel Le Mont Korhogo', city: 'Korhogo', subCategory: 'Hôtels', description: 'Hôtel confortable avec piscine', image: P('hotelGarden'), price: 28000, unit: 'nuit', rating: 4.3, address: 'Korhogo, centre', features: ['Piscine', 'Restaurant', 'WiFi'] },
  { name: 'Maquis Le Tisserand', city: 'Korhogo', subCategory: 'Maquis', description: 'Tô et sauce gombo, pintade braisée', image: P('kedjenou2'), price: 3000, unit: 'pers.', rating: 4.5, stars: 2, address: 'Korhogo, Soba', features: ['Tô', 'Pintade', 'Cuisine sénoufo'] },
  { name: 'Maquis du Poro', city: 'Korhogo', subCategory: 'Maquis', description: 'Riz gras, brochettes et bissap frais', image: P('brochettes'), price: 2500, unit: 'pers.', rating: 4.2, stars: 1, address: 'Korhogo, Petit-Paris', features: ['Riz gras', 'Brochettes', 'Bissap'] },
  { name: 'Nuits culturelles sénoufo', city: 'Korhogo', subCategory: 'Fêtes traditionnelles', description: 'Danses boloye (danse des panthères), balafons et masques', image: P('zaouliGroup'), price: 5000, unit: 'pers.', rating: 4.8, address: 'Korhogo, place de la culture', month: 'Décembre', date: 'Mi-décembre', features: ['Balafon', 'Danse boloye', 'Masques'] },
  { name: 'Guide Sénoufo Korhogo', city: 'Korhogo', subCategory: 'Guides touristiques', description: 'Circuit des villages d’artisans du Poro', image: P('waran'), price: 15000, unit: 'jour', rating: 4.8, address: 'Korhogo', features: ['Villages', 'Artisans', 'Moto ou voiture'] },

  // ======================= KONG =======================
  { name: 'Grande mosquée de Kong', city: 'Kong', subCategory: 'Lieux à visiter', description: 'Mosquée de style soudanais classée à l’UNESCO', image: P('kong'), price: 1000, unit: 'pers.', rating: 4.7, address: 'Kong, vieille ville', features: ['UNESCO', 'Architecture', 'Guide local'] },
  { name: 'Vieille ville de Kong', city: 'Kong', subCategory: 'Circuits touristiques', description: 'Ancienne cité marchande, ruelles et maisons en banco', image: P('kong2'), price: 5000, unit: 'pers.', rating: 4.4, address: 'Kong', features: ['Histoire', 'Balade', 'Guide'] },
  { name: 'Campement de Kong', city: 'Kong', subCategory: 'Lodges & campements', description: 'Chambres simples, accueil familial', image: P('kong2'), price: 12000, unit: 'nuit', rating: 4.0, address: 'Kong, centre', features: ['Accueil familial', 'Repas', 'Calme'] },
  { name: 'Maquis Chez Fanta', city: 'Kong', subCategory: 'Maquis', description: 'Riz gras, tô et sauce arachide', image: P('garnish'), price: 2000, unit: 'pers.', rating: 4.3, stars: 1, address: 'Kong, marché', features: ['Riz gras', 'Sauce arachide', 'Petit prix'] },

  // ======================= BOUNA =======================
  { name: 'Parc national de la Comoé', city: 'Bouna', subCategory: 'Nature & parcs', description: 'Plus grand parc d’Afrique de l’Ouest, savane et galeries forestières (UNESCO)', image: P('comoeRiver'), price: 15000, unit: 'pers.', rating: 4.8, address: 'Bouna, entrée du parc', features: ['UNESCO', 'Safari', 'Faune'] },
  { name: 'Safari dans la Comoé', city: 'Bouna', subCategory: 'Circuits touristiques', description: 'Safari en 4x4 : antilopes, hippopotames, éléphants', image: P('comoeBuck'), price: 60000, unit: 'pers.', rating: 4.7, address: 'Bouna', features: ['4x4', '2 jours', 'Écoguide'] },
  { name: 'Campement de la Comoé', city: 'Bouna', subCategory: 'Lodges & campements', description: 'Base pour explorer le parc, pension complète', image: P('comoeRiver'), price: 25000, unit: 'nuit', rating: 4.3, address: 'Bouna, route du parc', features: ['Pension complète', 'Guides', 'Nature'] },
  { name: 'Maquis de la Comoé', city: 'Bouna', subCategory: 'Maquis', description: 'Pintade braisée et tô sauce feuille', image: P('kedjenou2'), price: 2500, unit: 'pers.', rating: 4.2, stars: 1, address: 'Bouna, centre', features: ['Pintade', 'Tô', 'Cuisine lobi'] },

  // ======================= BONDOUKOU =======================
  { name: 'Mosquée Samory', city: 'Bondoukou', subCategory: 'Lieux à visiter', description: 'Mosquée historique de style soudanais', image: P('bondoukou'), price: 1000, unit: 'pers.', rating: 4.5, address: 'Bondoukou, Kamagaya', features: ['Histoire', 'Architecture', 'Guide local'] },
  { name: 'Circuit de la ville aux mille mosquées', city: 'Bondoukou', subCategory: 'Circuits touristiques', description: 'Mosquées, marché et quartiers anciens à pied', image: P('bondoukou'), price: 6000, unit: 'pers.', rating: 4.4, address: 'Bondoukou, centre', features: ['À pied', 'Marché', 'Guide'] },
  { name: 'Hôtel Zanzan', city: 'Bondoukou', subCategory: 'Hôtels', description: 'Hôtel calme au centre-ville', image: P('hotelGarden'), price: 20000, unit: 'nuit', rating: 4.0, address: 'Bondoukou', features: ['Climatisé', 'Restaurant', 'Parking'] },
  { name: 'Maquis Le Zanzan', city: 'Bondoukou', subCategory: 'Maquis', description: 'Foutou igname et sauce claire', image: P('foutouPound'), price: 2500, unit: 'pers.', rating: 4.3, stars: 2, address: 'Bondoukou, marché', features: ['Foutou igname', 'Sauce claire', 'Cuisine abron'] },
  { name: 'Fête de l’Igname abron', city: 'Bondoukou', subCategory: 'Fêtes traditionnelles', description: 'Célébration des nouvelles récoltes, danses et cour royale', image: P('folkWomen'), price: 0, rating: 4.7, address: 'Bondoukou', month: 'Septembre', date: 'Septembre', features: ['Gratuit', 'Cour royale', 'Danses'] },

  // ======================= ABENGOUROU =======================
  { name: 'Palais royal de l’Indénié', city: 'Abengourou', subCategory: 'Lieux à visiter', description: 'Résidence du roi de l’Indénié et histoire du royaume agni', image: P('abengMarket'), price: 2000, unit: 'pers.', rating: 4.5, address: 'Abengourou, cour royale', features: ['Royauté', 'Histoire', 'Guide'] },
  { name: 'Visite de plantation de cacao', city: 'Abengourou', subCategory: 'Circuits touristiques', description: 'De la cabosse à la fève, avec un planteur', image: P('taiForest'), price: 8000, unit: 'pers.', rating: 4.6, address: 'Environs d’Abengourou', features: ['Cacao', 'Rencontre', 'Dégustation'] },
  { name: 'Hôtel Le Royal', city: 'Abengourou', subCategory: 'Hôtels', description: 'Hôtel confortable proche de la cour royale', image: P('hotelGarden'), price: 22000, unit: 'nuit', rating: 4.1, address: 'Abengourou, centre', features: ['Piscine', 'Restaurant', 'WiFi'] },
  { name: 'Maquis Chez Akissi', city: 'Abengourou', subCategory: 'Maquis', description: 'Foutou banane et sauce aubergine', image: P('foutou'), price: 3000, unit: 'pers.', rating: 4.4, stars: 2, address: 'Abengourou, Dioulakro', features: ['Foutou banane', 'Sauce aubergine', 'Cuisine agni'] },
  { name: 'Fête des Ignames de l’Indénié', city: 'Abengourou', subCategory: 'Fêtes traditionnelles', description: 'Grande fête agni autour du roi : parade, tambours parleurs et danses', image: P('abissa2'), price: 0, rating: 4.8, address: 'Abengourou, cour royale', month: 'Novembre', date: 'Novembre', features: ['Gratuit', 'Parade royale', 'Tambours'] },
]);

// ---------------------------------------------------------------------------
// Aides
// ---------------------------------------------------------------------------
export const isFestival = (i: CatalogItem) => i.category === 'Festivals & événements';
export const FESTIVALS = CATALOG.filter(isFestival).sort(
  (a, b) => MONTHS.indexOf(a.month ?? '') - MONTHS.indexOf(b.month ?? ''),
);
export const MAQUIS = CATALOG.filter(i => i.subCategory === 'Maquis');

export const itemsInCity = (city: string) => CATALOG.filter(i => i.city === city);

export function formatPrice(item: Pick<CatalogItem, 'price' | 'unit'>): string {
  if (item.price === null) return 'Sur devis';
  if (item.price === 0) return 'Gratuit';
  return `${item.price.toLocaleString('fr-FR')} FCFA${item.unit ? ` / ${item.unit}` : ''}`;
}

/** Minuscules, sans accents ni tirets : « san pedro » trouve « San-Pédro ». */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`\-_.]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** Chaque mot de la requête doit apparaître dans le nom, la ville, la région, la catégorie, la description ou les atouts. */
export function matchesQuery(item: CatalogItem, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  const region = getCity(item.city)?.region ?? '';
  const haystack = normalize(
    [item.name, item.city, region, item.category, item.subCategory, item.description, item.address, item.month ?? '', ...item.features].join(' '),
  );
  return q.split(' ').every(word => haystack.includes(word));
}

export function searchCities(query: string): CityInfo[] {
  const q = normalize(query);
  if (!q) return CITIES;
  return CITIES.filter(c => normalize(`${c.name} ${c.region} ${c.zone} ${c.tagline}`).includes(q));
}

export interface CatalogFilter {
  query?: string;
  city?: string | null;
  category?: Category | null;
  subCategory?: string | null;
}

export function filterCatalog({ query = '', city, category, subCategory }: CatalogFilter): CatalogItem[] {
  return CATALOG.filter(
    i =>
      (!city || i.city === city) &&
      (!category || i.category === category) &&
      (!subCategory || i.subCategory === subCategory) &&
      matchesQuery(i, query),
  );
}

// ---------------------------------------------------------------------------
// Suggestions de recherche (comme l'autocomplétion de Google)
// ---------------------------------------------------------------------------
export interface Suggestion {
  kind: 'city' | 'item';
  label: string;
  sub: string;
  city?: string;
  item?: CatalogItem;
}

/**
 * Propose des villes puis des lieux dont le nom commence par la saisie (ou contient un mot qui commence par elle).
 * `pool` limite les fiches proposées (ex. seulement les maquis).
 */
export function suggest(query: string, pool: CatalogItem[] = CATALOG, limit = 7, withCities = true): Suggestion[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  const score = (text: string) => {
    const t = normalize(text);
    if (t.startsWith(q)) return 0;
    if (t.split(' ').some(w => w.startsWith(q))) return 1;
    if (t.includes(q)) return 2;
    return -1;
  };
  const cities: Suggestion[] = withCities
    ? CITIES.map(c => ({ c, s: Math.min(...[score(c.name), score(c.region)].map(v => (v < 0 ? 9 : v))) }))
        .filter(x => x.s < 9)
        .sort((a, b) => a.s - b.s)
        .slice(0, 3)
        .map(({ c }) => ({ kind: 'city' as const, label: c.name, sub: `Ville · ${c.region}`, city: c.name }))
    : [];
  const items: Suggestion[] = pool
    .map(i => ({ i, s: score(i.name) }))
    .filter(x => x.s >= 0)
    .sort((a, b) => a.s - b.s || b.i.rating - a.i.rating)
    .map(({ i }) => ({ kind: 'item' as const, label: i.name, sub: `${i.subCategory} · ${i.city}`, item: i }));
  // Si aucun nom ne correspond, on propose les fiches qui correspondent au contenu (plat, quartier…)
  const fallback = items.length
    ? []
    : pool
        .filter(i => matchesQuery(i, query))
        .slice(0, limit)
        .map(i => ({ kind: 'item' as const, label: i.name, sub: `${i.subCategory} · ${i.city}`, item: i }));
  return [...cities, ...items, ...fallback].slice(0, limit);
}
