import { feature as topoToFeature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import bboxClip from '@turf/bbox-clip';
import greatCircle from '@turf/great-circle';
import type {
  Feature,
  FeatureCollection,
  Geometry,
  LineString,
  MultiLineString,
  MultiPolygon,
  Point,
  Polygon,
  Position,
} from 'geojson';
import worldAtlasRaw from 'world-atlas/countries-50m.json';
import {
  ERA_YEARS,
  PELAGIA_POSITIONS,
  getFeatureCountryKey,
  type AnomalyCategory,
  type AnomalyItem,
  type EraYear,
} from '../types/atlas';
import {
  getCountryRuleForEra,
  COUNTRY_MAP,
  resolveBlocSnapshot,
  getActiveBlocsForEra,
} from '../data/regions';
import { MEGA_ROUTES, MIGRATION_FLOWS } from '../data/routes';
import { ANOMALIES } from '../data/anomalies';
import type { BlocLabelPoint } from '../components/WorldMap';

interface EraGeoBundle {
  land: FeatureCollection<Geometry>;
  waterOverlay: FeatureCollection<Geometry>;
  labels: BlocLabelPoint[];
}

const topo = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;

const BASE_FEATURES: Feature<Geometry, { name?: string }>[] = (
  topoToFeature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    { name?: string }
  >
).features;

const eraCache = new Map<EraYear, EraGeoBundle>();
let cachedGraticule: FeatureCollection<Geometry> | null = null;

function isValidRing(ring: Position[]): boolean {
  return Array.isArray(ring) && ring.length >= 4;
}

function cleanPolygonGeometry(geom: Geometry | null | undefined): Polygon | MultiPolygon | null {
  if (!geom) return null;
  if (geom.type === 'Polygon') {
    const rings = geom.coordinates.filter(isValidRing);
    if (rings.length === 0) return null;
    return { type: 'Polygon', coordinates: rings };
  }
  if (geom.type === 'MultiPolygon') {
    const polys = geom.coordinates
      .map((poly) => poly.filter(isValidRing))
      .filter((rings) => rings.length > 0);
    if (polys.length === 0) return null;
    if (polys.length === 1) return { type: 'Polygon', coordinates: polys[0] };
    return { type: 'MultiPolygon', coordinates: polys };
  }
  return null;
}

function makeHexPolygon(
  centerLon: number,
  centerLat: number,
  radiusLon: number,
  radiusLat: number
): Position[] {
  const pts: Position[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 6;
    const lon = centerLon + Math.cos(angle) * radiusLon;
    const lat = centerLat + Math.sin(angle) * radiusLat;
    pts.push([Math.max(-179.9, Math.min(179.9, lon)), Math.max(-85, Math.min(85, lat))]);
  }
  pts.push(pts[0]);
  return pts;
}

function buildPelagiaFeature(era: EraYear): Feature<MultiPolygon> | null {
  const pos = PELAGIA_POSITIONS[era];
  if (!pos) return null;
  const snap = resolveBlocSnapshot('pelagia-yuzen-cumhuriyeti', era);
  if (!snap) return null;

  const [cx, cy] = pos;
  const rLon = 1.65;
  const rLat = 1.5;
  const offsets: [number, number][] = [
    [0, 0],
    [rLon * 1.85, 0],
    [-rLon * 1.85, 0],
    [rLon * 0.92, rLat * 1.62],
    [-rLon * 0.92, rLat * 1.62],
    [rLon * 0.92, -rLat * 1.62],
    [-rLon * 0.92, -rLat * 1.62],
  ];

  const coordinates = offsets.map(([dx, dy]) => [
    makeHexPolygon(cx + dx, cy + dy, rLon * 0.94, rLat * 0.94),
  ]);

  return {
    type: 'Feature',
    properties: {
      blocId: snap.blocId,
      countryKey: 'SYN:PELAGIA',
      countryNameTr: 'Pelagia Altıgen Filosu',
      blocName: snap.name,
      color: snap.color,
      climateStatus: snap.climateStatus,
      techIndex: snap.metrics.techIndex,
      qualityOfLife: snap.metrics.qualityOfLife,
      autonomyIndex: snap.metrics.autonomyIndex,
      climateResilience: snap.metrics.climateResilience,
      aiGovernance: snap.metrics.aiGovernance,
      isSplit: false,
      isSynthetic: true,
      subRegionLabel: `Göç Koordinatı: ${cy.toFixed(1)}°, ${cx.toFixed(1)}°`,
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates,
    },
  };
}

function buildDoggerlandFeature(era: EraYear): Feature<Polygon> | null {
  if (era < 2076) return null;
  const snap = resolveBlocSnapshot('yeni-doggerland', era);
  if (!snap) return null;

  return {
    type: 'Feature',
    properties: {
      blocId: snap.blocId,
      countryKey: 'SYN:DOGGERLAND',
      countryNameTr: 'Kurutulmuş Kuzey Denizi',
      blocName: snap.name,
      color: snap.color,
      climateStatus: snap.climateStatus,
      techIndex: snap.metrics.techIndex,
      qualityOfLife: snap.metrics.qualityOfLife,
      autonomyIndex: snap.metrics.autonomyIndex,
      climateResilience: snap.metrics.climateResilience,
      aiGovernance: snap.metrics.aiGovernance,
      isSplit: false,
      isSynthetic: true,
      subRegionLabel: 'Yeni Doggerland Bent Karası',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [1.2, 54.45],
          [2.1, 55.65],
          [3.65, 56.05],
          [5.15, 55.35],
          [4.85, 54.35],
          [3.15, 54.05],
          [1.7, 54.15],
          [1.2, 54.45],
        ],
      ],
    },
  };
}

function buildRedSeaIslandFeature(era: EraYear): Feature<Polygon> | null {
  if (era < 2066) return null;
  const snap = resolveBlocSnapshot('kizildeniz-fotonik-adasi', era);
  if (!snap) return null;

  return {
    type: 'Feature',
    properties: {
      blocId: snap.blocId,
      countryKey: 'SYN:REDSEA',
      countryNameTr: 'Kızıldeniz Yapay Platformu',
      blocName: snap.name,
      color: snap.color,
      climateStatus: snap.climateStatus,
      techIndex: snap.metrics.techIndex,
      qualityOfLife: snap.metrics.qualityOfLife,
      autonomyIndex: snap.metrics.autonomyIndex,
      climateResilience: snap.metrics.climateResilience,
      aiGovernance: snap.metrics.aiGovernance,
      isSplit: false,
      isSynthetic: true,
      subRegionLabel: 'Fotonik Yapay Ada',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [makeHexPolygon(37.9, 21.5, 0.85, 0.82)],
    },
  };
}

function buildAntarcticCoastalDomesFeature(era: EraYear): Feature<MultiPolygon> | null {
  if (era < 2086) return null;
  const snap = resolveBlocSnapshot('antarktika-bilim-cumhuriyeti', era);
  if (!snap) return null;

  const domes: [number, number, number, number][] = [
    [-62.5, -64.4, 2.2, 1.0],
    [167.2, -77.1, 3.0, 1.1],
    [77.5, -68.4, 2.4, 0.95],
  ];

  return {
    type: 'Feature',
    properties: {
      blocId: snap.blocId,
      countryKey: 'SYN:ANTARCTIC_DOMES',
      countryNameTr: 'Buzsuz Kıyı Biyo-Kubbeleri',
      blocName: snap.name,
      color: '#38bdf8',
      climateStatus: 'engineered-haven',
      techIndex: snap.metrics.techIndex,
      qualityOfLife: snap.metrics.qualityOfLife,
      autonomyIndex: snap.metrics.autonomyIndex,
      climateResilience: snap.metrics.climateResilience,
      aiGovernance: snap.metrics.aiGovernance,
      isSplit: false,
      isSynthetic: true,
      subRegionLabel: 'Biyo-Kubbe Kıyı Yerleşimi',
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates: domes.map(([lon, lat, rLon, rLat]) => [
        makeHexPolygon(lon, lat, rLon, rLat),
      ]),
    },
  };
}

function buildEyreInlandSea(era: EraYear): Feature<Polygon> | null {
  if (era < 2086) return null;
  return {
    type: 'Feature',
    properties: {
      name: 'Eyre Yapay İç Denizi',
      blocId: 'outback-ic-deniz-otonomisi',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [135.4, -27.2],
          [136.7, -26.25],
          [138.6, -26.4],
          [139.8, -27.6],
          [139.4, -29.0],
          [137.9, -29.55],
          [136.1, -29.15],
          [135.2, -28.1],
          [135.4, -27.2],
        ],
      ],
    },
  };
}

function makeLandProps(
  blocId: string,
  era: EraYear,
  countryKey: string,
  countryNameTr: string,
  isSplit: boolean,
  subRegionLabel?: string
) {
  const snap = resolveBlocSnapshot(blocId, era);
  if (!snap) {
    return {
      blocId,
      countryKey,
      countryNameTr,
      blocName: blocId,
      color: '#475569',
      climateStatus: 'stable',
      techIndex: 50,
      qualityOfLife: 50,
      autonomyIndex: 50,
      climateResilience: 50,
      aiGovernance: 50,
      isSplit,
      isSynthetic: false,
      subRegionLabel: subRegionLabel ?? '',
    };
  }
  return {
    blocId: snap.blocId,
    countryKey,
    countryNameTr,
    blocName: snap.name,
    color: snap.color,
    climateStatus: snap.climateStatus,
    techIndex: snap.metrics.techIndex,
    qualityOfLife: snap.metrics.qualityOfLife,
    autonomyIndex: snap.metrics.autonomyIndex,
    climateResilience: snap.metrics.climateResilience,
    aiGovernance: snap.metrics.aiGovernance,
    isSplit,
    isSynthetic: false,
    subRegionLabel: subRegionLabel ?? '',
  };
}

export function getEraGeoData(era: EraYear): EraGeoBundle {
  const cached = eraCache.get(era);
  if (cached) return cached;

  const features: Feature<Geometry>[] = [];

  for (const raw of BASE_FEATURES) {
    const key = getFeatureCountryKey(raw);
    const meta = COUNTRY_MAP[key];
    const countryNameTr = meta?.name2026Tr ?? raw.properties?.name ?? key;
    const rule = getCountryRuleForEra(key, era);
    const baseGeom = cleanPolygonGeometry(raw.geometry);
    if (!baseGeom || !rule) continue;

    if (rule.split && rule.split.length > 0) {
      const polyFeature: Feature<Polygon | MultiPolygon> = {
        type: 'Feature',
        properties: {},
        geometry: baseGeom,
      };
      for (const part of rule.split) {
        for (const box of part.bboxes) {
          try {
            const clipped = bboxClip(polyFeature, box);
            const cleaned = cleanPolygonGeometry(clipped.geometry);
            if (cleaned) {
              features.push({
                type: 'Feature',
                properties: makeLandProps(
                  part.blocId,
                  era,
                  key,
                  countryNameTr,
                  true,
                  part.subRegionLabel
                ),
                geometry: cleaned,
              });
            }
          } catch {
            // Skip malformed ring intersections safely
          }
        }
      }
    } else if (rule.blocId) {
      features.push({
        type: 'Feature',
        properties: makeLandProps(rule.blocId, era, key, countryNameTr, false),
        geometry: baseGeom,
      });
    }
  }

  // Append synthetic lands
  const pelagia = buildPelagiaFeature(era);
  if (pelagia) features.push(pelagia);

  const doggerland = buildDoggerlandFeature(era);
  if (doggerland) features.push(doggerland);

  const redSea = buildRedSeaIslandFeature(era);
  if (redSea) features.push(redSea);

  const antDomes = buildAntarcticCoastalDomesFeature(era);
  if (antDomes) features.push(antDomes);

  const waterFeatures: Feature<Geometry>[] = [];
  const eyre = buildEyreInlandSea(era);
  if (eyre) waterFeatures.push(eyre);

  // Curated map labels for key blocs (kept concise so globe stays readable)
  const activeBlocs = getActiveBlocsForEra(era);
  const labelPickIds = new Set([
    'ege-anadolu-tekno',
    'yeni-doggerland',
    'pelagia-yuzen-cumhuriyeti',
    'boreal-arktik-konseyi',
    'avrupa-sivil-enerji',
    'kelt-ruzgar-pakti',
    'pirene-veri-cumhuriyeti',
    'kubbe-hicaz-basra',
    'dogu-akdeniz-su-baris',
    'zagros-fotonik',
    'turan-ipek-ray',
    'moskova-volga-federasyonu',
    'sibirya-serbest-kaynak',
    'dogu-kiyi-kuantum',
    'ic-asya-tibet-biyo',
    'neo-kuroshio-otomasyon',
    'birlesik-kore-yari-iletken',
    'kuzey-ganj-himalaya',
    'guney-deccan-uzay',
    'nusantara-mekong-mercan',
    'outback-ic-deniz-otonomisi',
    'avustralya-kiyi-refah',
    'yeni-zelanda-biyo-siginak',
    'sahra-helios-yesil',
    'abidjan-lagos-hiperkoridor',
    'sahel-enerji-federasyonu',
    'dogu-afrika-biyo',
    'kongo-biyo-kalkan',
    'umit-burnu-kuantum',
    'antarktika-bilim-cumhuriyeti',
    'pasifik-kaskadya',
    'teksas-korfez-fuzyon',
    'heartland-tarim-birligi',
    'atlantik-eski-federasyonu',
    'buyuk-goller-tatli-su',
    'neo-aztek-biyo-endustri',
    'verdea-amazon-biyosferi',
    'atlantik-brezilya',
    'and-lityum-gokyuzu',
    'patagonya-soguk-hesaplama',
  ]);

  const labels: BlocLabelPoint[] = activeBlocs
    .filter((b) => era === 2026 || labelPickIds.has(b.blocId) || b.isSynthetic)
    .slice(0, era === 2026 ? 18 : 34)
    .map((b) => ({
      blocId: b.blocId,
      name:
        b.blocId === 'pelagia-yuzen-cumhuriyeti'
          ? 'PELAGİA'
          : b.blocId === 'yeni-doggerland'
            ? 'YENİ DOGGERLAND'
            : b.blocId === 'kizildeniz-fotonik-adasi'
              ? 'KIZILDENİZ ADASI'
              : b.name
                  .replace(' Federasyonu', '')
                  .replace(' Cumhuriyeti', '')
                  .replace(' Tekno-Konfederasyonu', '')
                  .replace(' & Yeşil Koridor', '')
                  .replace(' ve İnsanlık Arşivi', ''),
      coords:
        b.blocId === 'pelagia-yuzen-cumhuriyeti' && PELAGIA_POSITIONS[era]
          ? PELAGIA_POSITIONS[era]!
          : b.centerCoords,
      color: b.color,
      isSynthetic: b.isSynthetic,
    }));

  const bundle: EraGeoBundle = {
    land: { type: 'FeatureCollection', features },
    waterOverlay: { type: 'FeatureCollection', features: waterFeatures },
    labels,
  };
  eraCache.set(era, bundle);
  return bundle;
}

export function buildGraticuleGeoJSON(): FeatureCollection<Geometry> {
  if (cachedGraticule) return cachedGraticule;
  const features: Feature<LineString>[] = [];

  for (let lon = -180; lon <= 180; lon += 20) {
    const coords: Position[] = [];
    for (let lat = -85; lat <= 85; lat += 5) coords.push([lon, lat]);
    features.push({
      type: 'Feature',
      properties: { kind: lon === 0 ? 'prime' : 'meridian' },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const coords: Position[] = [];
    for (let lon = -180; lon <= 180; lon += 5) coords.push([lon, lat]);
    features.push({
      type: 'Feature',
      properties: { kind: lat === 0 ? 'equator' : 'parallel' },
      geometry: { type: 'LineString', coordinates: coords },
    });
  }

  cachedGraticule = { type: 'FeatureCollection', features };
  return cachedGraticule;
}

function interpolateArcPoints(
  from: [number, number],
  to: [number, number],
  npoints = 32
): Position[][] {
  try {
    const gc = greatCircle(from, to, { npoints }) as Feature<LineString | MultiLineString>;
    if (gc.geometry.type === 'LineString') return [gc.geometry.coordinates];
    return gc.geometry.coordinates;
  } catch {
    const pts: Position[] = [];
    for (let i = 0; i <= npoints; i++) {
      const t = i / npoints;
      pts.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
    return [pts];
  }
}

export function buildRoutesGeoJSON(era: EraYear): {
  lines: FeatureCollection<Geometry>;
  packets: FeatureCollection<Point>;
} {
  const lineFeatures: Feature<LineString>[] = [];
  const packetFeatures: Feature<Point>[] = [];

  for (const r of MEGA_ROUTES) {
    if (r.builtYear > era) continue;

    let waypoints = r.waypoints;
    if (r.isDynamicPelagia) {
      const track: [number, number][] = [];
      for (const y of ERA_YEARS) {
        if (y <= era && PELAGIA_POSITIONS[y]) {
          track.push(PELAGIA_POSITIONS[y]!);
        }
      }
      if (track.length < 2) continue;
      waypoints = track;
    }

    for (let i = 0; i < waypoints.length - 1; i++) {
      const segs = interpolateArcPoints(waypoints[i], waypoints[i + 1], 28);
      for (const coords of segs) {
        if (coords.length < 2) continue;
        lineFeatures.push({
          type: 'Feature',
          properties: {
            id: r.id,
            name: r.name,
            category: r.category,
            color: r.color,
            capacity: r.capacity,
          },
          geometry: { type: 'LineString', coordinates: coords },
        });
        const mid = coords[Math.floor(coords.length * 0.5)];
        packetFeatures.push({
          type: 'Feature',
          properties: {
            id: `${r.id}-${i}`,
            color: r.color,
          },
          geometry: { type: 'Point', coordinates: mid },
        });
      }
    }
  }

  return {
    lines: { type: 'FeatureCollection', features: lineFeatures },
    packets: { type: 'FeatureCollection', features: packetFeatures },
  };
}

export function buildMigrationGeoJSON(era: EraYear): FeatureCollection<Geometry> {
  const features: Feature<Geometry>[] = [];

  for (const m of MIGRATION_FLOWS) {
    if (era < m.startEra || era > m.endEra) continue;
    const segs = interpolateArcPoints(m.fromCoords, m.toCoords, 26);
    for (const coords of segs) {
      features.push({
        type: 'Feature',
        properties: {
          id: m.id,
          label: m.label,
          migrantsMillions: m.migrantsMillions,
          color: m.color,
        },
        geometry: { type: 'LineString', coordinates: coords },
      });
    }
    features.push({
      type: 'Feature',
      properties: {
        id: `${m.id}-head`,
        label: m.label,
        color: m.color,
      },
      geometry: { type: 'Point', coordinates: m.toCoords },
    });
  }

  return { type: 'FeatureCollection', features };
}

const ANOMALY_COLORS: Record<AnomalyCategory, string> = {
  engineering: '#38bdf8',
  ecology: '#10b981',
  'science-data': '#22d3ee',
  'culture-ruin': '#f59e0b',
  classified: '#f43f5e',
};

export function getResolvedAnomalyCoords(a: AnomalyItem, era: EraYear): [number, number] {
  if (a.followsPelagia) {
    return PELAGIA_POSITIONS[era] ?? a.coords;
  }
  return a.coords;
}

export function buildAnomaliesGeoJSON(
  era: EraYear,
  filter: AnomalyCategory | 'all'
): FeatureCollection<Point> {
  const features: Feature<Point>[] = [];

  for (const a of ANOMALIES) {
    if (filter !== 'all' && a.category !== filter) continue;
    // Classified files are always discoverable; regular anomalies appear from builtYear - 10 or all visible once built
    if (a.category !== 'classified' && a.builtYear > era) continue;
    if (a.followsPelagia && !PELAGIA_POSITIONS[era]) continue;

    const coords = getResolvedAnomalyCoords(a, era);
    features.push({
      type: 'Feature',
      properties: {
        id: a.id,
        name: a.name,
        category: a.category,
        locationLabel: a.locationLabel,
        markerColor: ANOMALY_COLORS[a.category],
      },
      geometry: { type: 'Point', coordinates: coords },
    });
  }

  return { type: 'FeatureCollection', features };
}

export function getBaseCountryFeaturesCount(): number {
  return BASE_FEATURES.length;
}
