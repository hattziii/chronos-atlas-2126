import worldAtlasRaw from 'world-atlas/countries-50m.json';
import { feature as topoToFeature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry } from 'geojson';
import { ERA_YEARS, PELAGIA_POSITIONS, getFeatureCountryKey } from '../src/types/atlas';
import {
  ALL_BLOCS,
  BLOC_MAP,
  COUNTRY_MAP,
  getCountryRuleForEra,
  resolveBlocSnapshot,
} from '../src/data/regions';
import { getEraGeoData } from '../src/utils/geoProcessor';
import { ANOMALIES } from '../src/data/anomalies';
import { MEGA_ROUTES, MIGRATION_FLOWS } from '../src/data/routes';
import { BUTTERFLY_EVENTS } from '../src/data/butterflyEvents';
import { OFFWORLD_COLONIES } from '../src/data/offworld';
import { ERAS } from '../src/data/eras';

let failures = 0;
function fail(msg: string) {
  console.error(`❌ ${msg}`);
  failures++;
}
function ok(msg: string) {
  console.log(`✅ ${msg}`);
}

const topo = worldAtlasRaw as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;
const fc = topoToFeature(topo, topo.objects.countries) as FeatureCollection<
  Geometry,
  { name?: string }
>;

console.log(`=== CHRONOS ATLAS 2126 DOĞRULAMA RAPORU ===`);
console.log(`world-atlas geometri sayısı: ${fc.features.length}`);
console.log(`Toplam tanımlı blok: ${ALL_BLOCS.length}`);
console.log(`Toplam ülke zaman çizelgesi: ${Object.keys(COUNTRY_MAP).length}`);

// 1. 100% coverage across ALL 11 eras
let uncoveredCount = 0;
for (const era of ERA_YEARS) {
  const missing: string[] = [];
  const brokenBlocs: string[] = [];
  for (const f of fc.features) {
    const key = getFeatureCountryKey(f);
    const rule = getCountryRuleForEra(key, era);
    if (!rule) {
      missing.push(`${key} (${f.properties?.name})`);
      continue;
    }
    const ids = rule.split ? rule.split.map((s) => s.blocId) : rule.blocId ? [rule.blocId] : [];
    if (ids.length === 0) missing.push(`${key} (empty rule)`);
    for (const id of ids) {
      if (!BLOC_MAP[id]) brokenBlocs.push(`${key}->${id} (no bloc def)`);
      else if (!resolveBlocSnapshot(id, era)) brokenBlocs.push(`${key}->${id} (no snap @${era})`);
    }
  }
  if (missing.length > 0 || brokenBlocs.length > 0) {
    uncoveredCount += missing.length + brokenBlocs.length;
    fail(`Era ${era}: missing=${missing.length} ${missing.slice(0, 5).join(', ')} | broken=${brokenBlocs.length} ${brokenBlocs.slice(0, 5).join(', ')}`);
  } else {
    const bundle = getEraGeoData(era);
    ok(`Era ${era}: 0 sahipsiz ülke (${fc.features.length}/${fc.features.length} kapsandı, ${bundle.land.features.length} çizilebilir poligon)`);
  }
}

// 2. Verify specific real @turf/bbox-clip splits
function checkSplit(countryKey: string, era: (typeof ERA_YEARS)[number], expectedMinBlocs: number, label: string) {
  const bundle = getEraGeoData(era);
  const blocs = new Set(
    bundle.land.features
      .filter((f) => (f.properties as Record<string, unknown>)?.countryKey === countryKey)
      .map((f) => String((f.properties as Record<string, unknown>)?.blocId))
  );
  if (blocs.size >= expectedMinBlocs) {
    ok(`Bölünme [${label}] @${era}: ${blocs.size} parça → ${[...blocs].join(', ')}`);
  } else {
    fail(`Bölünme [${label}] @${era}: beklenen >=${expectedMinBlocs}, bulunan ${blocs.size} (${[...blocs].join(', ')})`);
  }
}

checkSplit('056', 2036, 2, 'Belçika');
checkSplit('826', 2046, 2, 'Birleşik Krallık');
checkSplit('724', 2046, 2, 'İspanya');
checkSplit('643', 2046, 2, 'Rusya 60°E');
checkSplit('840', 2046, 4, 'ABD 4-parça');
checkSplit('840', 2056, 5, 'ABD + Boreal Alaska');
checkSplit('124', 2066, 2, 'Kanada 60°N');
checkSplit('356', 2066, 2, 'Hindistan 21.5°N');
checkSplit('566', 2066, 2, 'Nijerya 8.5°N');
checkSplit('360', 2056, 2, 'Endonezya (Sualtı Cakarta + Nusantara)');
checkSplit('076', 2076, 2, 'Brezilya (Verdea + Atlantik)');
checkSplit('604', 2076, 2, 'Peru (Verdea + And)');
checkSplit('170', 2076, 2, 'Kolombiya (Verdea + And)');
checkSplit('032', 2066, 2, 'Arjantin -38°S');
checkSplit('152', 2066, 2, 'Şili -38°S');
checkSplit('156', 2086, 2, 'Çin 110°E');
checkSplit('036', 2086, 2, 'Avustralya (Kıyı + Outback)');

// 3. Synthetic lands & Pelagia migration
const p66 = getEraGeoData(2066).land.features.find((f) => (f.properties as Record<string, unknown>)?.countryKey === 'SYN:PELAGIA');
const p86 = getEraGeoData(2086).land.features.find((f) => (f.properties as Record<string, unknown>)?.countryKey === 'SYN:PELAGIA');
const p06 = getEraGeoData(2106).land.features.find((f) => (f.properties as Record<string, unknown>)?.countryKey === 'SYN:PELAGIA');
const p26 = getEraGeoData(2126).land.features.find((f) => (f.properties as Record<string, unknown>)?.countryKey === 'SYN:PELAGIA');
if (p66 && p86 && p06 && p26) {
  const s66 = JSON.stringify(PELAGIA_POSITIONS[2066]);
  const s26 = JSON.stringify(PELAGIA_POSITIONS[2126]);
  if (s66 !== s26) ok(`Pelagia hareket testi: 2066 ${s66} → 2086 ${JSON.stringify(PELAGIA_POSITIONS[2086])} → 2106 ${JSON.stringify(PELAGIA_POSITIONS[2106])} → 2126 ${s26}`);
  else fail('Pelagia koordinatları değişmedi!');
} else fail('Pelagia sentetik poligonu eksik!');

const dog76 = getEraGeoData(2076).land.features.find((f) => (f.properties as Record<string, unknown>)?.countryKey === 'SYN:DOGGERLAND');
if (dog76) ok('Yeni Doggerland sentetik poligonu 2076+ aktif');
else fail('Yeni Doggerland eksik!');

const eyre86 = getEraGeoData(2086).waterOverlay.features.length;
if (eyre86 > 0) ok(`Eyre Yapay İç Denizi 2086+ aktif (${eyre86} su poligonu)`);
else fail('Eyre Yapay İç Denizi eksik!');

// 4. Content counts
const regularAnomalies = ANOMALIES.filter((a) => a.category !== 'classified').length;
const classifiedCount = ANOMALIES.filter((a) => a.category === 'classified').length;
const totalNews = ERAS.reduce((acc, e) => acc + e.newsHeadlines.length, 0);

if (regularAnomalies >= 40) ok(`Düzenli anomaliler/mega-yapılar: ${regularAnomalies}`);
else fail(`Yetersiz düzenli anomali: ${regularAnomalies}`);

if (classifiedCount === 10) ok(`Sınıflandırılmış gizli dosya: ${classifiedCount}/10`);
else fail(`Beklenen 10 gizli dosya, bulunan: ${classifiedCount}`);

if (MEGA_ROUTES.length >= 20) ok(`Mega-ağ rotaları: ${MEGA_ROUTES.length}`);
else fail(`Yetersiz mega-ağ rotası: ${MEGA_ROUTES.length}`);

if (totalNews >= 150) ok(`Haber başlıkları: ${totalNews}`);
else fail(`Yetersiz haber başlığı: ${totalNews}`);

if (OFFWORLD_COLONIES.length === 5) ok(`Dünya dışı koloniler: ${OFFWORLD_COLONIES.length}`);
else fail(`Beklenen 5 koloni, bulunan: ${OFFWORLD_COLONIES.length}`);

// Check butterfly references
const evIds = new Set(BUTTERFLY_EVENTS.map((e) => e.id));
let badEdges = 0;
for (const e of BUTTERFLY_EVENTS) {
  for (const t of e.triggers) if (!evIds.has(t)) badEdges++;
  for (const c of e.causedBy) if (!evIds.has(c)) badEdges++;
}
if (badEdges === 0) ok(`Kelebek etkisi olay zinciri: ${BUTTERFLY_EVENTS.length} olay, 0 kopuk bağ`);
else fail(`Kelebek etkisi kopuk bağ sayısı: ${badEdges}`);

console.log('-------------------------------------------');
if (failures === 0 && uncoveredCount === 0) {
  console.log('🎉 SONUÇ: 0 sahipsiz ülke, 0 hata — %100 DÜNYA KAPSAMA DOĞRULANDI!');
  process.exit(0);
} else {
  console.error(`⛔ ${failures} hata bulundu!`);
  process.exit(1);
}
