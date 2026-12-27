export const ERA_YEARS = [
  2026, 2036, 2046, 2056, 2066, 2076, 2086, 2096, 2106, 2116, 2126,
] as const;

export type EraYear = (typeof ERA_YEARS)[number];

export type ContinentId =
  | 'eurasia-mena'
  | 'asia-pacific'
  | 'africa-antarctica'
  | 'americas'
  | 'oceanic-synthetic';

export type ClimateStatus =
  | 'stable'
  | 'warming'
  | 'submerged-risk'
  | 'glass-desert'
  | 'greening'
  | 'polar-thaw'
  | 'engineered-haven'
  | 'biosphere-shield';

export type MapMode = 'political' | 'climate' | 'heatmap';

export type HeatmapMetric =
  | 'techIndex'
  | 'qualityOfLife'
  | 'autonomyIndex'
  | 'climateResilience'
  | 'aiGovernance';

export type AnomalyCategory =
  | 'engineering'
  | 'ecology'
  | 'science-data'
  | 'culture-ruin'
  | 'classified';

export type RouteCategory =
  | 'maglev'
  | 'energy'
  | 'quantum'
  | 'maritime'
  | 'orbital'
  | 'water'
  | 'pelagia-track';

export interface BlocMetrics {
  populationMillions: number;
  techIndex: number; // 0-100
  qualityOfLife: number; // 0-100
  autonomyIndex: number; // 0-100
  climateResilience: number; // 0-100
  aiGovernance: number; // 0-100
  gdpPerCapitaK: number; // thousand USD eq.
  seaLevelImpactM: number; // meters
}

export interface BlocEraSnapshot {
  era: EraYear;
  name: string;
  regimeType: string;
  capital: string;
  capitalCoords: [number, number]; // [lon, lat]
  color: string;
  climateStatus: ClimateStatus;
  summary: string;
  keyEvent: string;
  currency: string;
  flagCode: string; // short 2-4 char code badge
  metrics: BlocMetrics;
}

export interface ResolvedBlocSnapshot extends BlocEraSnapshot {
  blocId: string;
  continent: ContinentId;
  baseName: string;
  legacyCountries2026: string[];
  centerCoords: [number, number];
  isSynthetic: boolean;
}

export interface GeoBlocDefinition {
  id: string;
  continent: ContinentId;
  baseName: string;
  legacyCountries2026: string[];
  centerCoords: [number, number];
  minEra: EraYear;
  maxEra: EraYear;
  isSynthetic?: boolean;
  snapshots: Partial<Record<EraYear, BlocEraSnapshot>>;
}

export interface SplitPartRule {
  blocId: string;
  /** [minLon, minLat, maxLon, maxLat] */
  bboxes: [number, number, number, number][];
  subRegionLabel: string;
}

export interface CountryEraRule {
  fromEra: EraYear;
  blocId?: string;
  split?: SplitPartRule[];
}

export interface CountryTimeline {
  key: string;
  name2026Tr: string;
  name2026En: string;
  localNote: string;
  timeline: CountryEraRule[];
}

export interface AnomalyItem {
  id: string;
  name: string;
  category: AnomalyCategory;
  builtYear: number;
  coords: [number, number]; // [lon, lat]
  locationLabel: string;
  continent: ContinentId;
  summary: string;
  detail: string;
  metricLabel?: string;
  metricValue?: string;
  blocId?: string;
  /** True if coordinates dynamically follow Pelagia each era */
  followsPelagia?: boolean;
  /** Classified Easter Egg fields */
  clearanceCode?: string;
  redactedHint?: string;
  secretReport?: string;
  discoveredDate?: string;
}

export interface MegaRoute {
  id: string;
  name: string;
  category: RouteCategory;
  builtYear: number;
  waypoints: [number, number][];
  color: string;
  capacity: string;
  description: string;
  isDynamicPelagia?: boolean;
}

export interface MigrationFlow {
  id: string;
  label: string;
  fromName: string;
  toName: string;
  fromCoords: [number, number];
  toCoords: [number, number];
  startEra: EraYear;
  endEra: EraYear;
  migrantsMillions: number;
  cause: string;
  color: string;
}

export type ButterflyCategory =
  | 'climate'
  | 'tech'
  | 'geopolitics'
  | 'megaproject'
  | 'space'
  | 'ecology';

export interface ButterflyEvent {
  id: string;
  era: EraYear;
  yearExact: number;
  title: string;
  summary: string;
  category: ButterflyCategory;
  coords: [number, number];
  blocId?: string;
  triggers: string[];
  causedBy: string[];
  impactScore: number; // 1-100
}

export interface OffWorldColony {
  id: string;
  name: string;
  body: string;
  location: string;
  foundedYear: number;
  populationByEra: Record<EraYear, number>;
  gravityG: string;
  habitatType: string;
  governance: string;
  earthLink: string;
  summary: string;
  dailyLife: string;
  keyMilestone: string;
  orbitalSlot: { x: number; y: number; color: string; radius: number };
  metrics: {
    selfSufficiency: number;
    techIndex: number;
    morale: number;
    autonomyDesire: number;
    hazardLevel: number;
  };
}

export interface CitizenProfile {
  name: string;
  age: number;
  era: EraYear;
  blocName: string;
  countryOrigin: string;
  profession: string;
  income: string;
  windowView: string;
  dinner: string;
  dailyDilemma: string;
  bioNote: string;
  accentColor: string;
}

export interface EraNewsHeadline {
  id: string;
  tag: string;
  headline: string;
  coords?: [number, number];
  blocId?: string;
}

export interface EraMeta {
  year: EraYear;
  codename: string;
  subtitle: string;
  summary: string;
  globalPopulationB: number;
  seaLevelRiseM: number;
  tempAnomalyC: number;
  aiAutonomyPct: number;
  offworldPopK: number;
  cleanEnergyPct: number;
  newsHeadlines: EraNewsHeadline[];
}

export interface FlyTarget {
  coords: [number, number];
  zoom?: number;
  pitch?: number;
  bearing?: number;
  ts: number;
}

export type ActiveModalType =
  | null
  | 'compare'
  | 'butterfly'
  | 'offworld'
  | 'classified'
  | 'search';

export function getFeatureCountryKey(feature: {
  id?: string | number | null;
  properties?: { name?: string } | null;
}): string {
  if (
    feature.id !== undefined &&
    feature.id !== null &&
    String(feature.id).trim() !== ''
  ) {
    return String(feature.id).padStart(3, '0');
  }
  const name = feature.properties?.name ?? 'UNKNOWN';
  return `NAME:${String(name).trim()}`;
}

export const PELAGIA_POSITIONS: Partial<Record<EraYear, [number, number]>> = {
  2056: [174.5, -6.5],
  2066: [-168.0, 2.0],
  2076: [-162.5, 9.5],
  2086: [-156.0, 14.5],
  2096: [-164.0, -9.0],
  2106: [177.0, -28.0],
  2116: [-126.0, -32.5],
  2126: [-86.5, -29.0],
};

export const CLIMATE_META: Record<
  ClimateStatus,
  { label: string; color: string; desc: string }
> = {
  stable: {
    label: 'Dengeli İklim',
    color: '#38bdf8',
    desc: 'Standart mevsimsel salınım ve kontrollü karbon dengesi.',
  },
  warming: {
    label: 'Aşırı Isınma',
    color: '#d97706',
    desc: 'Sıcak dalgaları, su stresi ve yoğun soğutma altyapısı.',
  },
  'submerged-risk': {
    label: 'Deniz Baskısı (+2.8m)',
    color: '#1d4ed8',
    desc: 'Yükselen deniz seviyesi nedeniyle set, kanal veya amfibi yaşam.',
  },
  'glass-desert': {
    label: 'Cam Çöl Kuşağı',
    color: '#dc2626',
    desc: '55°C üstü yazlar, terk edilmiş cam gökdelenler ve yeraltı şehirleri.',
  },
  greening: {
    label: 'Yeşeren Yeni Kuşak',
    color: '#059669',
    desc: 'Yapay sulama veya permafrost erimesiyle yeni tarım ve orman alanları.',
  },
  'polar-thaw': {
    label: 'Kutup Çözülmesi',
    color: '#0891b2',
    desc: 'Buzulların açılmasıyla doğan limanlar, maden ve soğuk-veri merkezleri.',
  },
  'engineered-haven': {
    label: 'Mühendislik Sığınağı',
    color: '#0284c7',
    desc: 'Kurutulmuş denizler, yüzen adalar veya kubbeli mikro-iklim yerleşimleri.',
  },
  'biosphere-shield': {
    label: 'Biyosfer Kalkanı',
    color: '#10b981',
    desc: 'Yapay zeka ve biyo-dronlarla korunan egemen ekolojik rezerv.',
  },
};

export const HEATMAP_META: Record<
  HeatmapMetric,
  { label: string; unit: string; short: string }
> = {
  techIndex: { label: 'Teknoloji Endeksi', unit: '/100', short: 'Teknoloji' },
  qualityOfLife: { label: 'Yaşam Kalitesi', unit: '/100', short: 'Yaşam' },
  autonomyIndex: { label: 'Özerklik & Bağımsızlık', unit: '/100', short: 'Özerklik' },
  climateResilience: { label: 'İklim Dayanıklılığı', unit: '/100', short: 'İklim' },
  aiGovernance: { label: 'YZ Yönetişim Oranı', unit: '%', short: 'YZ Oranı' },
};
