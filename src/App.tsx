import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ERA_YEARS,
  PELAGIA_POSITIONS,
  type ActiveModalType,
  type AnomalyCategory,
  type ButterflyEvent,
  type EraNewsHeadline,
  type EraYear,
  type FlyTarget,
  type HeatmapMetric,
  type MapMode,
} from './types/atlas';
import { ERA_MAP } from './data/eras';
import {
  ALL_BLOCS,
  COUNTRY_MAP,
  COUNTRY_TIMELINES,
  getActiveBlocsForEra,
  getBlocTrendSeries,
  getPrimaryBlocIdForCountryEra,
  resolveBlocSnapshot,
} from './data/regions';
import { ANOMALIES } from './data/anomalies';
import { BUTTERFLY_EVENTS } from './data/butterflyEvents';
import { OFFWORLD_COLONIES } from './data/offworld';
import {
  buildAnomaliesGeoJSON,
  buildGraticuleGeoJSON,
  buildMigrationGeoJSON,
  buildRoutesGeoJSON,
  getEraGeoData,
  getResolvedAnomalyCoords,
} from './utils/geoProcessor';
import { soundEngine } from './utils/soundEngine';
import { WorldMap } from './components/WorldMap';
import { TopBar } from './components/TopBar';
import { LayerPanel } from './components/LayerPanel';
import { TimelineBar } from './components/TimelineBar';
import { NewsTicker } from './components/NewsTicker';
import { RegionDrawer } from './components/RegionDrawer';
import { AnomalyCard } from './components/AnomalyCard';
import { CompareModal } from './components/CompareModal';
import { ButterflyModal } from './components/ButterflyModal';
import { OffWorldModal } from './components/OffWorldModal';
import { ClassifiedModal } from './components/ClassifiedModal';
import { CinematicTour, TOUR_STOPS } from './components/CinematicTour';
import { SearchPalette, type SearchEntry } from './components/SearchPalette';

const CLASSIFIED_STORAGE_KEY = 'chronos_2126_discovered_classified';

export default function App() {
  const [era, setEra] = useState<EraYear>(2026);
  const [isGlobe, setIsGlobe] = useState(true);
  const [mapMode, setMapMode] = useState<MapMode>('political');
  const [heatmapMetric, setHeatmapMetric] = useState<HeatmapMetric>('techIndex');
  const [showRoutes, setShowRoutes] = useState(true);
  const [showAnomalies, setShowAnomalies] = useState(true);
  const [anomalyFilter, setAnomalyFilter] = useState<AnomalyCategory | 'all'>('all');
  const [showMigrations, setShowMigrations] = useState(false);

  const [selectedBlocId, setSelectedBlocId] = useState<string | null>(null);
  const [selectedCountryKey, setSelectedCountryKey] = useState<string | null>(null);
  const [selectedCountryNameTr, setSelectedCountryNameTr] = useState<string>('');
  const [selectedSubRegionLabel, setSelectedSubRegionLabel] = useState<string | undefined>(undefined);
  const [selectedAnomalyId, setSelectedAnomalyId] = useState<string | null>(null);
  const [activeClassifiedId, setActiveClassifiedId] = useState<string | null>(null);
  const [compareInitialLeft, setCompareInitialLeft] = useState<string | undefined>(undefined);

  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cinematicHideUI, setCinematicHideUI] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const [tourActive, setTourActive] = useState(false);
  const [tourStopIndex, setTourStopIndex] = useState(0);
  const [tourPaused, setTourPaused] = useState(false);

  const [flyTarget, setFlyTarget] = useState<FlyTarget | null>(null);

  const [discoveredClassifiedIds, setDiscoveredClassifiedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CLASSIFIED_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const markClassifiedDiscovered = useCallback((id: string) => {
    setDiscoveredClassifiedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(CLASSIFIED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const eraMeta = ERA_MAP[era];
  const graticuleGeoJSON = useMemo(() => buildGraticuleGeoJSON(), []);
  const eraBundle = useMemo(() => getEraGeoData(era), [era]);
  const routesBundle = useMemo(() => buildRoutesGeoJSON(era), [era]);
  const migrationsGeoJSON = useMemo(() => buildMigrationGeoJSON(era), [era]);
  const anomaliesGeoJSON = useMemo(
    () => buildAnomaliesGeoJSON(era, anomalyFilter),
    [era, anomalyFilter]
  );

  const activeBlocs = useMemo(() => getActiveBlocsForEra(era), [era]);
  const allClassified = useMemo(
    () => ANOMALIES.filter((a) => a.category === 'classified'),
    []
  );

  const selectedBloc = useMemo(
    () => (selectedBlocId ? resolveBlocSnapshot(selectedBlocId, era) : null),
    [selectedBlocId, era]
  );

  const selectedBlocTrend = useMemo(
    () => (selectedBlocId ? getBlocTrendSeries(selectedBlocId) : []),
    [selectedBlocId]
  );

  const selectedAnomaly = useMemo(
    () => (selectedAnomalyId ? ANOMALIES.find((a) => a.id === selectedAnomalyId) ?? null : null),
    [selectedAnomalyId]
  );

  const activeClassifiedFile = useMemo(() => {
    if (!activeClassifiedId) return null;
    const found = allClassified.find((c) => c.id === activeClassifiedId) ?? null;
    if (!found) return null;
    return {
      ...found,
      coords: getResolvedAnomalyCoords(found, era),
    };
  }, [activeClassifiedId, allClassified, era]);

  const searchEntries = useMemo<SearchEntry[]>(() => {
    const out: SearchEntry[] = [];

    for (const b of ALL_BLOCS) {
      const snap = resolveBlocSnapshot(b.id, era) ?? resolveBlocSnapshot(b.id, b.maxEra);
      out.push({
        id: `bloc-${b.id}`,
        kind: 'bloc',
        title: snap?.name ?? b.baseName,
        subtitle: `${b.minEra}–${b.maxEra} · ${snap?.capital ?? ''}`,
        keywords: `${b.baseName} ${b.legacyCountries2026.join(' ')} ${b.id}`,
        coords:
          b.id === 'pelagia-yuzen-cumhuriyeti' && PELAGIA_POSITIONS[era]
            ? PELAGIA_POSITIONS[era]
            : snap?.capitalCoords ?? b.centerCoords,
        blocId: b.id,
      });
    }

    for (const c of COUNTRY_TIMELINES) {
      const bId = getPrimaryBlocIdForCountryEra(c.key, era);
      const snap = bId ? resolveBlocSnapshot(bId, era) : null;
      out.push({
        id: `country-${c.key}`,
        kind: 'country',
        title: c.name2026Tr,
        subtitle: `${c.name2026En} → ${snap?.name ?? bId ?? '-'} (${era})`,
        keywords: `${c.name2026Tr} ${c.name2026En} ${c.localNote}`,
        coords: snap?.capitalCoords,
        blocId: bId ?? undefined,
        countryNameTr: c.name2026Tr,
      });
    }

    for (const a of ANOMALIES) {
      const resolvedCoords = getResolvedAnomalyCoords(a, era);
      out.push({
        id: `anm-${a.id}`,
        kind: a.category === 'classified' ? 'classified' : 'anomaly',
        title: a.name,
        subtitle: `${a.locationLabel} · ${a.category === 'classified' ? 'SINIFLANDIRILMIŞ' : a.builtYear}`,
        keywords: `${a.summary} ${a.locationLabel} ${a.clearanceCode ?? ''}`,
        coords: resolvedCoords,
        anomalyId: a.id,
        blocId: a.blocId,
      });
    }

    for (const col of OFFWORLD_COLONIES) {
      out.push({
        id: `col-${col.id}`,
        kind: 'offworld',
        title: col.name,
        subtitle: `${col.body} · Kuruluş ${col.foundedYear}`,
        keywords: `${col.location} ${col.habitatType} uzay koloni`,
        colonyId: col.id,
      });
    }

    return out;
  }, [era]);

  const flyTo = useCallback(
    (coords: [number, number], zoom = 3.6, pitch = 28, bearing = 0) => {
      setFlyTarget({ coords, zoom, pitch, bearing, ts: Date.now() });
    },
    []
  );

  const handleEraChange = useCallback((nextEra: EraYear) => {
    setEra(nextEra);
    soundEngine.playEraShift(nextEra);
    soundEngine.updateEraAmbient(nextEra);
  }, []);

  // Auto-play timeline loop
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setEra((prev) => {
        const idx = ERA_YEARS.indexOf(prev);
        const next = ERA_YEARS[(idx + 1) % ERA_YEARS.length];
        soundEngine.updateEraAmbient(next);
        return next;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Apply Cinematic Tour stop changes
  const applyTourStop = useCallback(
    (index: number) => {
      const stop = TOUR_STOPS[index % TOUR_STOPS.length];
      setEra(stop.era);
      soundEngine.updateEraAmbient(stop.era);
      setSelectedAnomalyId(null);
      setSelectedBlocId(null);
      flyTo(stop.coords, stop.zoom, stop.pitch, stop.bearing);
    },
    [flyTo]
  );

  const handleStartTour = useCallback(() => {
    setIsPlaying(false);
    setActiveModal(null);
    setTourActive(true);
    setTourPaused(false);
    setTourStopIndex(0);
    applyTourStop(0);
    soundEngine.playTeleport();
  }, [applyTourStop]);

  const handleTourNext = useCallback(() => {
    setTourStopIndex((prev) => {
      const next = (prev + 1) % TOUR_STOPS.length;
      applyTourStop(next);
      return next;
    });
  }, [applyTourStop]);

  const handleTourPrev = useCallback(() => {
    setTourStopIndex((prev) => {
      const next = (prev - 1 + TOUR_STOPS.length) % TOUR_STOPS.length;
      applyTourStop(next);
      return next;
    });
  }, [applyTourStop]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveModal((m) => (m === 'search' ? null : 'search'));
        return;
      }
      if (e.key === 'Escape') {
        if (activeModal) setActiveModal(null);
        else if (tourActive) setTourActive(false);
        else if (selectedAnomalyId) setSelectedAnomalyId(null);
        else if (selectedBlocId) setSelectedBlocId(null);
        return;
      }
      if (inInput) return;

      if (e.key.toLowerCase() === 'h') {
        setCinematicHideUI((v) => !v);
      } else if (e.key === 'ArrowRight') {
        const idx = ERA_YEARS.indexOf(era);
        if (idx < ERA_YEARS.length - 1) handleEraChange(ERA_YEARS[idx + 1]);
      } else if (e.key === 'ArrowLeft') {
        const idx = ERA_YEARS.indexOf(era);
        if (idx > 0) handleEraChange(ERA_YEARS[idx - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, tourActive, selectedAnomalyId, selectedBlocId, era, handleEraChange]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next, era);
    if (next) soundEngine.playClick();
  };

  const handleSelectBloc = useCallback(
    (payload: {
      blocId: string;
      countryKey?: string;
      countryNameTr?: string;
      subRegionLabel?: string;
    }) => {
      soundEngine.playClick();
      setSelectedAnomalyId(null);
      setSelectedBlocId(payload.blocId);
      setSelectedCountryKey(payload.countryKey ?? null);
      setSelectedCountryNameTr(payload.countryNameTr ?? '');
      setSelectedSubRegionLabel(payload.subRegionLabel);
    },
    []
  );

  const handleSelectAnomaly = useCallback(
    (anomalyId: string) => {
      const found = ANOMALIES.find((a) => a.id === anomalyId);
      if (!found) return;
      if (found.category === 'classified') {
        soundEngine.playDecode();
        setSelectedAnomalyId(null);
        setActiveClassifiedId(found.id);
        setActiveModal('classified');
        markClassifiedDiscovered(found.id);
        window.setTimeout(() => soundEngine.playUnlock(), 1100);
      } else {
        soundEngine.playClick();
        setSelectedBlocId(null);
        setSelectedAnomalyId(found.id);
        flyTo(getResolvedAnomalyCoords(found, era), 4.2, 30);
      }
    },
    [era, flyTo, markClassifiedDiscovered]
  );

  const handleSelectHeadline = useCallback(
    (item: EraNewsHeadline) => {
      soundEngine.playTeleport();
      if (item.coords && !(item.coords[0] === 0 && item.coords[1] === 0)) {
        flyTo(item.coords, 3.9, 28);
      } else if (item.tag === 'SELENE-1' || item.tag === 'MARS' || item.tag === 'SILA-L5' || item.tag === 'AFRODİT' || item.tag === 'EUROPA') {
        setActiveModal('offworld');
        return;
      }
      if (item.blocId && resolveBlocSnapshot(item.blocId, era)) {
        setSelectedBlocId(item.blocId);
        setSelectedAnomalyId(null);
      }
    },
    [era, flyTo]
  );

  const handleTeleportRandom = useCallback(() => {
    const pool = activeBlocs;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const targetCoords =
      pick.blocId === 'pelagia-yuzen-cumhuriyeti' && PELAGIA_POSITIONS[era]
        ? PELAGIA_POSITIONS[era]!
        : pick.capitalCoords;
    soundEngine.playTeleport();
    setSelectedAnomalyId(null);
    setSelectedBlocId(pick.blocId);
    setSelectedCountryKey(null);
    setSelectedCountryNameTr(pick.legacyCountries2026[0] ?? '');
    setSelectedSubRegionLabel(undefined);
    flyTo(targetCoords, 3.6, 26);
  }, [activeBlocs, era, flyTo]);

  const handleSearchSelect = useCallback(
    (entry: SearchEntry) => {
      soundEngine.playTeleport();
      if (entry.kind === 'offworld') {
        setActiveModal('offworld');
        return;
      }
      if (entry.kind === 'classified' && entry.anomalyId) {
        handleSelectAnomaly(entry.anomalyId);
        return;
      }
      if (entry.kind === 'anomaly' && entry.anomalyId) {
        handleSelectAnomaly(entry.anomalyId);
        return;
      }
      if (entry.coords) {
        flyTo(entry.coords, 3.7, 26);
      }
      if (entry.blocId) {
        const snap = resolveBlocSnapshot(entry.blocId, era);
        if (!snap) {
          const def = ALL_BLOCS.find((b) => b.id === entry.blocId);
          if (def) setEra(def.minEra);
        }
        setSelectedAnomalyId(null);
        setSelectedBlocId(entry.blocId);
        setSelectedCountryNameTr(entry.countryNameTr ?? '');
        setSelectedSubRegionLabel(undefined);
      }
    },
    [era, flyTo, handleSelectAnomaly]
  );

  const handleButterflyJump = useCallback(
    (ev: ButterflyEvent) => {
      setEra(ev.era);
      soundEngine.playTeleport();
      soundEngine.updateEraAmbient(ev.era);
      flyTo(ev.coords, 3.8, 30);
      if (ev.blocId) {
        setSelectedBlocId(ev.blocId);
        setSelectedAnomalyId(null);
      }
    },
    [flyTo]
  );

  const countryLocalNote = selectedCountryKey
    ? COUNTRY_MAP[selectedCountryKey]?.localNote
    : undefined;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#04070e] select-none">
      {/* Fullscreen 3D Globe / 2D Atlas */}
      <WorldMap
        era={era}
        isGlobe={isGlobe}
        mapMode={mapMode}
        heatmapMetric={heatmapMetric}
        showRoutes={showRoutes}
        showAnomalies={showAnomalies}
        showMigrations={showMigrations}
        selectedBlocId={selectedBlocId}
        cinematicHideUI={cinematicHideUI}
        flyTarget={flyTarget}
        landGeoJSON={eraBundle.land}
        waterOverlayGeoJSON={eraBundle.waterOverlay}
        graticuleGeoJSON={graticuleGeoJSON}
        routesGeoJSON={routesBundle.lines}
        routePacketsGeoJSON={routesBundle.packets}
        migrationsGeoJSON={migrationsGeoJSON}
        anomaliesGeoJSON={anomaliesGeoJSON}
        blocLabels={eraBundle.labels}
        onSelectBloc={handleSelectBloc}
        onSelectAnomaly={handleSelectAnomaly}
        onUserInteract={() => {
          if (tourActive && !tourPaused) setTourPaused(true);
        }}
      />

      {/* Top HUD */}
      <TopBar
        eraMeta={eraMeta}
        isGlobe={isGlobe}
        soundEnabled={soundEnabled}
        cinematicHideUI={cinematicHideUI}
        tourActive={tourActive}
        onToggleGlobe={() => {
          setIsGlobe((g) => !g);
          soundEngine.playClick();
        }}
        onToggleSound={handleToggleSound}
        onToggleHideUI={() => setCinematicHideUI((v) => !v)}
        onOpenSearch={() => setActiveModal('search')}
        onOpenCompare={() => {
          setCompareInitialLeft(selectedBlocId ?? undefined);
          setActiveModal('compare');
        }}
        onOpenButterfly={() => setActiveModal('butterfly')}
        onOpenOffWorld={() => setActiveModal('offworld')}
        onStartTour={handleStartTour}
        onTeleportRandom={handleTeleportRandom}
      />

      {/* Left Layer Controls */}
      {!cinematicHideUI && (
        <LayerPanel
          mapMode={mapMode}
          heatmapMetric={heatmapMetric}
          showRoutes={showRoutes}
          showAnomalies={showAnomalies}
          anomalyFilter={anomalyFilter}
          showMigrations={showMigrations}
          discoveredCount={discoveredClassifiedIds.length}
          totalClassified={allClassified.length}
          onChangeMapMode={(m) => {
            setMapMode(m);
            soundEngine.playClick();
          }}
          onChangeHeatmapMetric={(m) => {
            setHeatmapMetric(m);
            soundEngine.playClick();
          }}
          onToggleRoutes={() => {
            setShowRoutes((v) => !v);
            soundEngine.playClick();
          }}
          onToggleAnomalies={() => {
            setShowAnomalies((v) => !v);
            soundEngine.playClick();
          }}
          onChangeAnomalyFilter={setAnomalyFilter}
          onToggleMigrations={() => {
            setShowMigrations((v) => !v);
            soundEngine.playClick();
          }}
          onOpenClassifiedIndex={() => setActiveModal('classified')}
        />
      )}

      {/* Right Region Dossier Drawer */}
      {!cinematicHideUI && selectedBloc && (
        <RegionDrawer
          bloc={selectedBloc}
          era={era}
          countryOrigin={selectedCountryNameTr || selectedBloc.legacyCountries2026[0] || ''}
          countryLocalNote={countryLocalNote}
          subRegionLabel={selectedSubRegionLabel}
          trendData={selectedBlocTrend}
          onClose={() => setSelectedBlocId(null)}
          onCompare={(bId) => {
            setCompareInitialLeft(bId);
            setActiveModal('compare');
          }}
          onFlyTo={(coords) => flyTo(coords, 4.3, 30)}
          onCitizenSFX={() => soundEngine.playClick()}
        />
      )}

      {/* Floating Regular Anomaly Detail Card */}
      {!cinematicHideUI && selectedAnomaly && (
        <AnomalyCard
          anomaly={{
            ...selectedAnomaly,
            coords: getResolvedAnomalyCoords(selectedAnomaly, era),
          }}
          onClose={() => setSelectedAnomalyId(null)}
          onFlyTo={(coords) => flyTo(coords, 4.8, 36)}
          onOpenBloc={(blocId) => {
            if (resolveBlocSnapshot(blocId, era)) {
              setSelectedAnomalyId(null);
              setSelectedBlocId(blocId);
            }
          }}
        />
      )}

      {/* Cinematic Auto-Director Documentary Tour */}
      {!cinematicHideUI && (
        <CinematicTour
          active={tourActive}
          stopIndex={tourStopIndex}
          paused={tourPaused}
          onNext={handleTourNext}
          onPrev={handleTourPrev}
          onTogglePause={() => setTourPaused((p) => !p)}
          onExit={() => setTourActive(false)}
        />
      )}

      {/* News Ticker & Timeline Bar */}
      {!cinematicHideUI && (
        <>
          <NewsTicker eraMeta={eraMeta} onSelectHeadline={handleSelectHeadline} />
          <TimelineBar
            era={era}
            eraMeta={eraMeta}
            isPlaying={isPlaying}
            onChangeEra={(y) => {
              setIsPlaying(false);
              handleEraChange(y);
            }}
            onTogglePlay={() => {
              setTourActive(false);
              setIsPlaying((p) => !p);
              soundEngine.playClick();
            }}
          />
        </>
      )}

      {/* Modals */}
      {activeModal === 'compare' && (
        <CompareModal
          era={era}
          activeBlocs={activeBlocs}
          countries={COUNTRY_TIMELINES}
          initialLeftBlocId={compareInitialLeft}
          resolveBloc={resolveBlocSnapshot}
          getCountryBlocForEra={getPrimaryBlocIdForCountryEra}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'butterfly' && (
        <ButterflyModal
          events={BUTTERFLY_EVENTS}
          currentEra={era}
          onClose={() => setActiveModal(null)}
          onJumpToEvent={handleButterflyJump}
        />
      )}

      {activeModal === 'offworld' && (
        <OffWorldModal
          colonies={OFFWORLD_COLONIES}
          era={era}
          onJumpToEra={(y) => handleEraChange(y)}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'classified' && (
        <ClassifiedModal
          activeFile={activeClassifiedFile}
          allClassified={allClassified}
          discoveredIds={discoveredClassifiedIds}
          onClose={() => setActiveModal(null)}
          onSelectFile={(item) => {
            soundEngine.playDecode();
            setActiveClassifiedId(item.id);
            markClassifiedDiscovered(item.id);
            window.setTimeout(() => soundEngine.playUnlock(), 1100);
          }}
          onFlyTo={(coords) => flyTo(coords, 4.6, 30)}
        />
      )}

      {activeModal === 'search' && (
        <SearchPalette
          entries={searchEntries}
          onSelect={handleSearchSelect}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
