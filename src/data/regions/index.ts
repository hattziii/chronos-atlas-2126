import {
  ERA_YEARS,
  type BlocEraSnapshot,
  type CountryEraRule,
  type CountryTimeline,
  type EraYear,
  type GeoBlocDefinition,
  type ResolvedBlocSnapshot,
} from '../../types/atlas';
import { EURASIA_MENA_BLOCS, EURASIA_MENA_COUNTRIES } from './eurasiaMena';
import { ASIA_PACIFIC_BLOCS, ASIA_PACIFIC_COUNTRIES } from './asiaPacific';
import {
  AFRICA_ANTARCTICA_BLOCS,
  AFRICA_ANTARCTICA_COUNTRIES,
} from './africaAntarctica';
import { AMERICAS_BLOCS, AMERICAS_COUNTRIES } from './americas';

export const ALL_BLOCS: GeoBlocDefinition[] = [
  ...EURASIA_MENA_BLOCS,
  ...ASIA_PACIFIC_BLOCS,
  ...AFRICA_ANTARCTICA_BLOCS,
  ...AMERICAS_BLOCS,
];

export const BLOC_MAP: Record<string, GeoBlocDefinition> = Object.fromEntries(
  ALL_BLOCS.map((b) => [b.id, b])
);

export const COUNTRY_TIMELINES: CountryTimeline[] = [
  ...EURASIA_MENA_COUNTRIES,
  ...ASIA_PACIFIC_COUNTRIES,
  ...AFRICA_ANTARCTICA_COUNTRIES,
  ...AMERICAS_COUNTRIES,
];

export const COUNTRY_MAP: Record<string, CountryTimeline> = Object.fromEntries(
  COUNTRY_TIMELINES.map((c) => [c.key, c])
);

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Resolves a bloc snapshot for any target era inside (or near) [minEra, maxEra].
 * If an exact snapshot exists, returns it directly; otherwise interpolates metrics
 * smoothly between the nearest surrounding milestone snapshots.
 */
export function resolveBlocSnapshot(
  blocId: string,
  era: EraYear
): ResolvedBlocSnapshot | null {
  const bloc = BLOC_MAP[blocId];
  if (!bloc) return null;

  const exact = bloc.snapshots[era];
  if (exact) {
    return {
      ...exact,
      blocId: bloc.id,
      continent: bloc.continent,
      baseName: bloc.baseName,
      legacyCountries2026: bloc.legacyCountries2026,
      centerCoords: bloc.centerCoords,
      isSynthetic: Boolean(bloc.isSynthetic),
    };
  }

  const definedEras = (Object.keys(bloc.snapshots)
    .map(Number)
    .filter((y) => bloc.snapshots[y as EraYear] !== undefined)
    .sort((a, b) => a - b)) as EraYear[];

  if (definedEras.length === 0) return null;

  let prevEra = definedEras[0];
  let nextEra = definedEras[definedEras.length - 1];

  for (const y of definedEras) {
    if (y <= era) prevEra = y;
    if (y >= era) {
      nextEra = y;
      break;
    }
  }

  const prevSnap: BlocEraSnapshot = bloc.snapshots[prevEra]!;
  const nextSnap: BlocEraSnapshot = bloc.snapshots[nextEra]!;

  if (prevEra === nextEra) {
    return {
      ...prevSnap,
      era,
      blocId: bloc.id,
      continent: bloc.continent,
      baseName: bloc.baseName,
      legacyCountries2026: bloc.legacyCountries2026,
      centerCoords: bloc.centerCoords,
      isSynthetic: Boolean(bloc.isSynthetic),
    };
  }

  const t = Math.max(0, Math.min(1, (era - prevEra) / (nextEra - prevEra)));
  const anchor = t < 0.5 ? prevSnap : nextSnap;

  return {
    ...anchor,
    era,
    blocId: bloc.id,
    continent: bloc.continent,
    baseName: bloc.baseName,
    legacyCountries2026: bloc.legacyCountries2026,
    centerCoords: bloc.centerCoords,
    isSynthetic: Boolean(bloc.isSynthetic),
    metrics: {
      populationMillions: Number(
        lerp(prevSnap.metrics.populationMillions, nextSnap.metrics.populationMillions, t).toFixed(2)
      ),
      techIndex: Math.round(lerp(prevSnap.metrics.techIndex, nextSnap.metrics.techIndex, t)),
      qualityOfLife: Math.round(lerp(prevSnap.metrics.qualityOfLife, nextSnap.metrics.qualityOfLife, t)),
      autonomyIndex: Math.round(lerp(prevSnap.metrics.autonomyIndex, nextSnap.metrics.autonomyIndex, t)),
      climateResilience: Math.round(
        lerp(prevSnap.metrics.climateResilience, nextSnap.metrics.climateResilience, t)
      ),
      aiGovernance: Math.round(lerp(prevSnap.metrics.aiGovernance, nextSnap.metrics.aiGovernance, t)),
      gdpPerCapitaK: Number(
        lerp(prevSnap.metrics.gdpPerCapitaK, nextSnap.metrics.gdpPerCapitaK, t).toFixed(1)
      ),
      seaLevelImpactM: Number(
        lerp(prevSnap.metrics.seaLevelImpactM, nextSnap.metrics.seaLevelImpactM, t).toFixed(2)
      ),
    },
  };
}

export function getCountryRuleForEra(
  countryKey: string,
  era: EraYear
): CountryEraRule | null {
  const country = COUNTRY_MAP[countryKey];
  if (!country || country.timeline.length === 0) return null;
  let active = country.timeline[0];
  for (const rule of country.timeline) {
    if (rule.fromEra <= era) {
      active = rule;
    } else {
      break;
    }
  }
  return active;
}

export function getPrimaryBlocIdForCountryEra(
  countryKey: string,
  era: EraYear
): string | null {
  const rule = getCountryRuleForEra(countryKey, era);
  if (!rule) return null;
  if (rule.blocId) return rule.blocId;
  if (rule.split && rule.split.length > 0) return rule.split[0].blocId;
  return null;
}

export function getActiveBlocsForEra(era: EraYear): ResolvedBlocSnapshot[] {
  const activeIds = new Set<string>();

  for (const c of COUNTRY_TIMELINES) {
    const rule = getCountryRuleForEra(c.key, era);
    if (!rule) continue;
    if (rule.blocId) activeIds.add(rule.blocId);
    if (rule.split) {
      for (const p of rule.split) activeIds.add(p.blocId);
    }
  }

  for (const b of ALL_BLOCS) {
    if (b.isSynthetic && b.minEra <= era && b.maxEra >= era) {
      activeIds.add(b.id);
    }
  }

  const out: ResolvedBlocSnapshot[] = [];
  for (const id of activeIds) {
    const snap = resolveBlocSnapshot(id, era);
    if (snap) out.push(snap);
  }
  return out;
}

export function getBlocTrendSeries(blocId: string) {
  const bloc = BLOC_MAP[blocId];
  if (!bloc) return [];
  const rows: {
    era: number;
    techIndex: number;
    qualityOfLife: number;
    climateResilience: number;
  }[] = [];
  for (const y of ERA_YEARS) {
    if (y < bloc.minEra || y > bloc.maxEra) continue;
    const snap = resolveBlocSnapshot(blocId, y);
    if (snap) {
      rows.push({
        era: y,
        techIndex: snap.metrics.techIndex,
        qualityOfLife: snap.metrics.qualityOfLife,
        climateResilience: snap.metrics.climateResilience,
      });
    }
  }
  return rows;
}
