export type TalukaId =
  | 'bidar'
  | 'basavakalyan'
  | 'bhalki'
  | 'humnabad'
  | 'aurad'
  | 'chitguppa'
  | 'hulsoor'
  | 'kamalnagar';

export type MainSection = 'tourism' | 'hospitality' | 'hospitals';

export type TourismCategory =
  | 'Historical'
  | 'Religious'
  | 'Park & Nature'
  | 'Culture & Craft';

export type HospitalityCategory =
  | 'Restaurant'
  | 'Hotel & Resort'
  | 'Lodge'
  | 'Cafe & Dhaba';

export type HospitalCategory =
  | 'Government Hospital'
  | 'Private Multi-Specialty'
  | 'Specialty & Nursing Home'
  | 'CHC & PHC';

export type PlaceCategory = TourismCategory | HospitalityCategory | HospitalCategory;

export interface BidarPlace {
  id: string;
  name: string;
  taluka: TalukaId;
  section: MainSection;
  category: PlaceCategory;
  image: string;
  location: string;
  landmark?: string;
  description: string;
  history?: string;
  attractions?: string[];
  timings?: string;
  bestTime?: string;
  specialty?: string;
  cuisineOrType?: string;
  mapQuery: string;
  featured?: boolean;
  era?: string;
}

export interface TalukaInfo {
  id: TalukaId;
  name: string;
  subDivision: 'Bidar Sub-Division' | 'Basavakalyan Sub-Division';
  tagline: string;
  overview: string;
  historyNote: string;
  highlights: string[];
  heroImage: string;
  distanceFromBidar: string;
  expectedHospitalityNote: string;
}
