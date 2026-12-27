import { useEffect, useRef, useState } from 'react';
import maplibregl, {
  type GeoJSONSource,
  type Map as MLMap,
  type StyleSpecification,
} from 'maplibre-gl';
import type { FeatureCollection, Geometry } from 'geojson';
import {
  CLIMATE_META,
  HEATMAP_META,
  type AnomalyItem,
  type ClimateStatus,
  type FlyTarget,
  type HeatmapMetric,
  type MapMode,
} from '../types/atlas';

export interface BlocLabelPoint {
  blocId: string;
  name: string;
  coords: [number, number];
  color: string;
  isSynthetic: boolean;
}

interface WorldMapProps {
  era: number;
  isGlobe: boolean;
  mapMode: MapMode;
  heatmapMetric: HeatmapMetric;
  showRoutes: boolean;
  showAnomalies: boolean;
  showMigrations: boolean;
  selectedBlocId: string | null;
  cinematicHideUI: boolean;
  flyTarget: FlyTarget | null;
  landGeoJSON: FeatureCollection<Geometry>;
  waterOverlayGeoJSON: FeatureCollection<Geometry>;
  graticuleGeoJSON: FeatureCollection<Geometry>;
  routesGeoJSON: FeatureCollection<Geometry>;
  routePacketsGeoJSON: FeatureCollection<Geometry>;
  migrationsGeoJSON: FeatureCollection<Geometry>;
  anomaliesGeoJSON: FeatureCollection<Geometry>;
  blocLabels: BlocLabelPoint[];
  onSelectBloc: (payload: {
    blocId: string;
    countryKey?: string;
    countryNameTr?: string;
    subRegionLabel?: string;
  }) => void;
  onSelectAnomaly: (anomalyId: string) => void;
  onUserInteract?: () => void;
}

const BASE_INLINE_STYLE: StyleSpecification = {
  version: 8,
  projection: { type: 'globe' },
  sky: {
    'sky-color': '#040a16',
    'sky-horizon-blend': 0.55,
    'horizon-color': '#0d3158',
    'horizon-fog-blend': 0.45,
    'fog-color': '#061428',
    'fog-ground-blend': 0.5,
    'atmosphere-blend': [
      'interpolate',
      ['linear'],
      ['zoom'],
      0,
      0.85,
      4,
      0.45,
      6,
      0.0,
    ],
  },
  sources: {},
  layers: [
    {
      id: 'ocean-bg',
      type: 'background',
      paint: {
        'background-color': '#050d1c',
      },
    },
  ],
};

function getFillColorExpression(
  mapMode: MapMode,
  heatmapMetric: HeatmapMetric
): maplibregl.ExpressionSpecification {
  if (mapMode === 'climate') {
    return [
      'match',
      ['get', 'climateStatus'],
      'stable',
      CLIMATE_META.stable.color,
      'warming',
      CLIMATE_META.warming.color,
      'submerged-risk',
      CLIMATE_META['submerged-risk'].color,
      'glass-desert',
      CLIMATE_META['glass-desert'].color,
      'greening',
      CLIMATE_META.greening.color,
      'polar-thaw',
      CLIMATE_META['polar-thaw'].color,
      'engineered-haven',
      CLIMATE_META['engineered-haven'].color,
      'biosphere-shield',
      CLIMATE_META['biosphere-shield'].color,
      '#1e293b',
    ];
  }
  if (mapMode === 'heatmap') {
    return [
      'interpolate',
      ['linear'],
      ['coalesce', ['to-number', ['get', heatmapMetric]], 50],
      0,
      '#0f172a',
      35,
      '#1e3a5f',
      60,
      '#0284c7',
      80,
      '#10b981',
      100,
      '#f59e0b',
    ];
  }
  return ['coalesce', ['get', 'color'], '#334155'];
}

export function WorldMap({
  era,
  isGlobe,
  mapMode,
  heatmapMetric,
  showRoutes,
  showAnomalies,
  showMigrations,
  selectedBlocId,
  cinematicHideUI,
  flyTarget,
  landGeoJSON,
  waterOverlayGeoJSON,
  graticuleGeoJSON,
  routesGeoJSON,
  routePacketsGeoJSON,
  migrationsGeoJSON,
  anomaliesGeoJSON,
  blocLabels,
  onSelectBloc,
  onSelectAnomaly,
  onUserInteract,
}: WorldMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const readyRef = useRef(false);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const onSelectBlocRef = useRef(onSelectBloc);
  const onSelectAnomalyRef = useRef(onSelectAnomaly);
  const onUserInteractRef = useRef(onUserInteract);

  onSelectBlocRef.current = onSelectBloc;
  onSelectAnomalyRef.current = onSelectAnomaly;
  onUserInteractRef.current = onUserInteract;

  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    title: string;
    subtitle: string;
    badge?: string;
    color?: string;
    isAnomaly?: boolean;
  } | null>(null);

  // Initialize MapLibre once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: BASE_INLINE_STYLE,
      center: [26, 26],
      zoom: 1.85,
      minZoom: 1.15,
      maxZoom: 8.5,
      pitch: 0,
      attributionControl: false,
      dragRotate: true,
      renderWorldCopies: true,
    });

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: true, showZoom: true }),
      'bottom-right'
    );

    const onLoad = () => {
      try {
        map.setProjection({ type: isGlobe ? 'globe' : 'mercator' });
      } catch {
        // Inline style already carries projection
      }

      map.addSource('graticule-src', { type: 'geojson', data: graticuleGeoJSON });
      map.addSource('land-src', { type: 'geojson', data: landGeoJSON });
      map.addSource('water-overlay-src', { type: 'geojson', data: waterOverlayGeoJSON });
      map.addSource('routes-src', { type: 'geojson', data: routesGeoJSON });
      map.addSource('packets-src', { type: 'geojson', data: routePacketsGeoJSON });
      map.addSource('migrations-src', { type: 'geojson', data: migrationsGeoJSON });
      map.addSource('anomalies-src', { type: 'geojson', data: anomaliesGeoJSON });

      // 1. Graticule lines
      map.addLayer({
        id: 'graticule-lines',
        type: 'line',
        source: 'graticule-src',
        paint: {
          'line-color': 'rgba(100, 148, 200, 0.14)',
          'line-width': 0.8,
        },
      });

      // 2. Country / Bloc Fills
      map.addLayer({
        id: 'blocs-fill',
        type: 'fill',
        source: 'land-src',
        paint: {
          'fill-color': getFillColorExpression(mapMode, heatmapMetric),
          'fill-opacity': 0.86,
          'fill-antialias': true,
        },
      });

      // 3. Synthetic inland water overlay (Eyre Artificial Inland Sea 2086+)
      map.addLayer({
        id: 'water-overlay-fill',
        type: 'fill',
        source: 'water-overlay-src',
        paint: {
          'fill-color': '#0ea5e9',
          'fill-opacity': 0.88,
        },
      });
      map.addLayer({
        id: 'water-overlay-line',
        type: 'line',
        source: 'water-overlay-src',
        paint: {
          'line-color': '#7dd3fc',
          'line-width': 1.4,
        },
      });

      // 4. Crisp borders & subtle coast highlight
      map.addLayer({
        id: 'blocs-borders',
        type: 'line',
        source: 'land-src',
        paint: {
          'line-color': 'rgba(6, 12, 24, 0.82)',
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            1,
            0.55,
            4,
            1.15,
            7,
            1.7,
          ],
        },
      });

      // 5. Selected bloc highlight border
      map.addLayer({
        id: 'blocs-selected-outline',
        type: 'line',
        source: 'land-src',
        filter: ['==', ['get', 'blocId'], selectedBlocId ?? '__NONE__'],
        paint: {
          'line-color': '#f8fafc',
          'line-width': 2.0,
          'line-opacity': 0.92,
        },
      });

      // 6. Synthetic lands subtle dashed halo
      map.addLayer({
        id: 'blocs-synthetic-outline',
        type: 'line',
        source: 'land-src',
        filter: ['==', ['get', 'isSynthetic'], true],
        paint: {
          'line-color': '#7dd3fc',
          'line-width': 1.6,
          'line-dasharray': [2, 1.5],
        },
      });

      // 7. Mega-routes glow + animated dash + moving packets
      map.addLayer({
        id: 'routes-glow',
        type: 'line',
        source: 'routes-src',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
          visibility: showRoutes ? 'visible' : 'none',
        },
        paint: {
          'line-color': ['coalesce', ['get', 'color'], '#38bdf8'],
          'line-width': 4.5,
          'line-opacity': 0.2,
          'line-blur': 2,
        },
      });

      map.addLayer({
        id: 'routes-line',
        type: 'line',
        source: 'routes-src',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
          visibility: showRoutes ? 'visible' : 'none',
        },
        paint: {
          'line-color': ['coalesce', ['get', 'color'], '#38bdf8'],
          'line-width': 1.55,
          'line-opacity': 0.85,
          'line-dasharray': [3, 2],
        },
      });

      map.addLayer({
        id: 'route-packets',
        type: 'circle',
        source: 'packets-src',
        layout: {
          visibility: showRoutes ? 'visible' : 'none',
        },
        paint: {
          'circle-radius': 3.2,
          'circle-color': '#f8fafc',
          'circle-stroke-width': 1.6,
          'circle-stroke-color': ['coalesce', ['get', 'color'], '#38bdf8'],
        },
      });

      // 8. Migration arcs
      map.addLayer({
        id: 'migrations-line',
        type: 'line',
        source: 'migrations-src',
        filter: ['==', ['geometry-type'], 'LineString'],
        layout: {
          'line-cap': 'round',
          visibility: showMigrations ? 'visible' : 'none',
        },
        paint: {
          'line-color': ['coalesce', ['get', 'color'], '#10b981'],
          'line-width': 2.0,
          'line-opacity': 0.78,
          'line-dasharray': [2, 2],
        },
      });
      map.addLayer({
        id: 'migrations-heads',
        type: 'circle',
        source: 'migrations-src',
        filter: ['==', ['geometry-type'], 'Point'],
        layout: {
          visibility: showMigrations ? 'visible' : 'none',
        },
        paint: {
          'circle-radius': 4.8,
          'circle-color': ['coalesce', ['get', 'color'], '#10b981'],
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#04070e',
        },
      });

      // 9. Anomalies & Classified Files
      map.addLayer({
        id: 'anomalies-pulse',
        type: 'circle',
        source: 'anomalies-src',
        layout: {
          visibility: showAnomalies ? 'visible' : 'none',
        },
        paint: {
          'circle-radius': [
            'case',
            ['==', ['get', 'category'], 'classified'],
            12,
            9,
          ],
          'circle-color': ['coalesce', ['get', 'markerColor'], '#38bdf8'],
          'circle-opacity': 0.25,
          'circle-stroke-width': [
            'case',
            ['==', ['get', 'category'], 'classified'],
            1.6,
            1.0,
          ],
          'circle-stroke-color': ['coalesce', ['get', 'markerColor'], '#38bdf8'],
          'circle-stroke-opacity': 0.7,
        },
      });

      map.addLayer({
        id: 'anomalies-core',
        type: 'circle',
        source: 'anomalies-src',
        layout: {
          visibility: showAnomalies ? 'visible' : 'none',
        },
        paint: {
          'circle-radius': [
            'case',
            ['==', ['get', 'category'], 'classified'],
            5.5,
            4.2,
          ],
          'circle-color': [
            'case',
            ['==', ['get', 'category'], 'classified'],
            '#f43f5e',
            ['coalesce', ['get', 'markerColor'], '#38bdf8'],
          ],
          'circle-stroke-width': 1.4,
          'circle-stroke-color': '#04070e',
        },
      });

      // Interactions — Anomaly clicks first (higher priority)
      map.on('click', (e) => {
        const anomalyHits = map.queryRenderedFeatures(e.point, {
          layers: ['anomalies-core', 'anomalies-pulse'],
        });
        if (anomalyHits.length > 0) {
          const props = anomalyHits[0].properties as Record<string, string>;
          if (props.id) {
            onSelectAnomalyRef.current(props.id);
            return;
          }
        }
        const landHits = map.queryRenderedFeatures(e.point, {
          layers: ['blocs-fill'],
        });
        if (landHits.length > 0) {
          const props = landHits[0].properties as Record<string, string>;
          if (props.blocId) {
            onSelectBlocRef.current({
              blocId: props.blocId,
              countryKey: props.countryKey,
              countryNameTr: props.countryNameTr,
              subRegionLabel: props.subRegionLabel || undefined,
            });
          }
        }
      });

      map.on('mousemove', (e) => {
        const anomalyHits = map.queryRenderedFeatures(e.point, {
          layers: ['anomalies-core', 'anomalies-pulse'],
        });
        if (anomalyHits.length > 0) {
          map.getCanvas().style.cursor = 'pointer';
          const p = anomalyHits[0].properties as Record<string, string>;
          setHoverInfo({
            x: e.point.x,
            y: e.point.y,
            title: p.name || 'Anomali',
            subtitle: p.locationLabel || '',
            badge: p.category === 'classified' ? 'SINIFLANDIRILMIŞ' : 'MEGA-YAPI',
            color: p.markerColor || '#38bdf8',
            isAnomaly: true,
          });
          return;
        }
        const landHits = map.queryRenderedFeatures(e.point, {
          layers: ['blocs-fill'],
        });
        if (landHits.length > 0) {
          map.getCanvas().style.cursor = 'pointer';
          const p = landHits[0].properties as Record<string, unknown>;
          const climateKey = String(p.climateStatus || 'stable') as ClimateStatus;
          setHoverInfo({
            x: e.point.x,
            y: e.point.y,
            title: String(p.blocName || ''),
            subtitle: p.countryNameTr
              ? `${String(p.countryNameTr)}${p.subRegionLabel ? ` · ${String(p.subRegionLabel)}` : ''}`
              : 'Yapay/Yüzen Kara',
            badge: CLIMATE_META[climateKey]?.label,
            color: String(p.color || '#38bdf8'),
          });
          return;
        }
        map.getCanvas().style.cursor = '';
        setHoverInfo(null);
      });

      map.on('mouseleave', () => setHoverInfo(null));
      map.on('dragstart', () => onUserInteractRef.current?.());
      map.on('wheel', () => onUserInteractRef.current?.());

      readyRef.current = true;
    };

    map.once('load', onLoad);
    mapRef.current = map;

    // Gentle pulse loop for anomalies ring radius
    let rafId = 0;
    const animatePulse = (t: number) => {
      if (readyRef.current && mapRef.current) {
        const pulse = (Math.sin(t * 0.0038) + 1) * 0.5;
        try {
          mapRef.current.setPaintProperty(
            'anomalies-pulse',
            'circle-radius',
            ['case', ['==', ['get', 'category'], 'classified'], 10 + pulse * 8, 7 + pulse * 5.5]
          );
          mapRef.current.setPaintProperty(
            'anomalies-pulse',
            'circle-opacity',
            0.14 + (1 - pulse) * 0.22
          );
        } catch {
          // Ignore during teardown
        }
      }
      rafId = requestAnimationFrame(animatePulse);
    };
    rafId = requestAnimationFrame(animatePulse);

    return () => {
      cancelAnimationFrame(rafId);
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      readyRef.current = false;
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync GeoJSON sources on era/filter changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('land-src') as GeoJSONSource | undefined)?.setData(landGeoJSON);
  }, [landGeoJSON]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('water-overlay-src') as GeoJSONSource | undefined)?.setData(
      waterOverlayGeoJSON
    );
  }, [waterOverlayGeoJSON]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('routes-src') as GeoJSONSource | undefined)?.setData(routesGeoJSON);
  }, [routesGeoJSON]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('packets-src') as GeoJSONSource | undefined)?.setData(
      routePacketsGeoJSON
    );
  }, [routePacketsGeoJSON]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('migrations-src') as GeoJSONSource | undefined)?.setData(
      migrationsGeoJSON
    );
  }, [migrationsGeoJSON]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    (map.getSource('anomalies-src') as GeoJSONSource | undefined)?.setData(anomaliesGeoJSON);
  }, [anomaliesGeoJSON]);

  // Sync projection toggle
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    try {
      map.setProjection({ type: isGlobe ? 'globe' : 'mercator' });
      if (isGlobe) {
        map.setSky({
          'sky-color': '#040a16',
          'sky-horizon-blend': 0.55,
          'horizon-color': '#0d3158',
          'horizon-fog-blend': 0.45,
          'fog-color': '#061428',
          'fog-ground-blend': 0.5,
          'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 0.85, 4, 0.45, 6, 0.0],
        });
      }
    } catch {
      // ignore if style busy
    }
  }, [isGlobe]);

  // Sync mapMode & heatmapMetric paint
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    try {
      map.setPaintProperty(
        'blocs-fill',
        'fill-color',
        getFillColorExpression(mapMode, heatmapMetric)
      );
    } catch {
      // ignore
    }
  }, [mapMode, heatmapMetric]);

  // Sync selected bloc outline filter
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    try {
      map.setFilter('blocs-selected-outline', [
        '==',
        ['get', 'blocId'],
        selectedBlocId ?? '__NONE__',
      ]);
    } catch {
      // ignore
    }
  }, [selectedBlocId]);

  // Sync layer visibility toggles
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    const vis = showRoutes ? 'visible' : 'none';
    ['routes-glow', 'routes-line', 'route-packets'].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis);
    });
  }, [showRoutes]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    const vis = showAnomalies ? 'visible' : 'none';
    ['anomalies-pulse', 'anomalies-core'].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis);
    });
  }, [showAnomalies]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    const vis = showMigrations ? 'visible' : 'none';
    ['migrations-line', 'migrations-heads'].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis);
    });
  }, [showMigrations]);

  // Sync clean HTML markers for major bloc labels with 3D backface culling & collision avoidance
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (cinematicHideUI) return;

    const sortedLabels = [...blocLabels].sort(
      (a, b) => Number(b.isSynthetic) - Number(a.isSynthetic)
    );

    const items: { marker: maplibregl.Marker; el: HTMLDivElement; coords: [number, number] }[] = [];
    for (const lbl of sortedLabels) {
      const el = document.createElement('div');
      el.className = 'chronos-map-label flex items-center gap-1';
      el.style.fontSize = lbl.isSynthetic ? '10px' : '9px';
      el.style.fontWeight = lbl.isSynthetic ? '700' : '600';
      el.style.color = lbl.isSynthetic ? '#7dd3fc' : 'rgba(241,245,249,0.88)';
      el.style.letterSpacing = '0.06em';
      el.style.textTransform = 'uppercase';
      el.style.transition = 'opacity 140ms ease';
      el.textContent = lbl.name;

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(lbl.coords)
        .addTo(map);
      items.push({ marker, el, coords: lbl.coords });
    }
    markersRef.current = items.map((i) => i.marker);

    const degToRad = Math.PI / 180;
    const updateVisibility = () => {
      if (!mapRef.current) return;
      const center = map.getCenter();
      const cLat = center.lat * degToRad;
      const cLon = center.lng * degToRad;
      const canvasW = map.getCanvas().clientWidth || 1280;
      const canvasH = map.getCanvas().clientHeight || 720;
      const placed: { x: number; y: number; w: number; h: number }[] = [];

      for (const item of items) {
        const [lon, lat] = item.coords;
        // Front-hemisphere occlusion in 3D globe mode
        if (isGlobe) {
          const latR = lat * degToRad;
          const lonR = lon * degToRad;
          const cosDist =
            Math.sin(cLat) * Math.sin(latR) +
            Math.cos(cLat) * Math.cos(latR) * Math.cos(lonR - cLon);
          if (cosDist < 0.32) {
            item.el.style.opacity = '0';
            item.el.style.visibility = 'hidden';
            continue;
          }
        }

        const pt = map.project([lon, lat]);
        if (pt.x < 10 || pt.x > canvasW - 10 || pt.y < 60 || pt.y > canvasH - 125) {
          item.el.style.opacity = '0';
          item.el.style.visibility = 'hidden';
          continue;
        }

        const w = Math.max(76, item.el.textContent ? item.el.textContent.length * 6.4 : 80);
        const h = 18;
        const collides = placed.some(
          (p) =>
            Math.abs(p.x - pt.x) < (p.w + w) * 0.5 + 8 &&
            Math.abs(p.y - pt.y) < (p.h + h) * 0.5 + 4
        );
        if (collides) {
          item.el.style.opacity = '0';
          item.el.style.visibility = 'hidden';
          continue;
        }

        placed.push({ x: pt.x, y: pt.y, w, h });
        item.el.style.visibility = 'visible';
        item.el.style.opacity = '1';
      }
    };

    updateVisibility();
    map.on('move', updateVisibility);
    map.on('zoom', updateVisibility);

    return () => {
      map.off('move', updateVisibility);
      map.off('zoom', updateVisibility);
      items.forEach((i) => i.marker.remove());
    };
  }, [blocLabels, cinematicHideUI, era, isGlobe]);

  // Imperative flyTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !flyTarget) return;
    map.flyTo({
      center: flyTarget.coords,
      zoom: flyTarget.zoom ?? Math.max(map.getZoom(), 3.2),
      pitch: flyTarget.pitch ?? 24,
      bearing: flyTarget.bearing ?? 0,
      duration: 1850,
      essential: true,
    });
  }, [flyTarget]);

  return (
    <div className="relative w-full h-full space-backdrop overflow-hidden">
      <div ref={containerRef} id="chronos-map-canvas" className="w-full h-full" />

      {/* Subtle corner indicator for current view mode */}
      {!cinematicHideUI && mapMode === 'heatmap' && (
        <div className="fixed top-[68px] left-1/2 -translate-x-1/2 z-20 pointer-events-none px-3 py-1 rounded-full glass-panel text-[10px] font-mono-num text-amber-300 uppercase tracking-[0.1em]">
          Isı Haritası: {HEATMAP_META[heatmapMetric].label} ({era})
        </div>
      )}

      {/* Hover Tooltip */}
      {hoverInfo && !cinematicHideUI && (
        <div
          className="fixed z-40 pointer-events-none px-3 py-2 rounded-lg glass-panel border border-slate-600/45 max-w-[260px]"
          style={{
            left: Math.min(window.innerWidth - 280, hoverInfo.x + 14),
            top: Math.max(66, hoverInfo.y - 12),
          }}
        >
          <div className="flex items-center gap-1.5 mb-0.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: hoverInfo.color }}
            />
            <span className="text-[11px] font-bold text-slate-100 leading-tight">
              {hoverInfo.title}
            </span>
          </div>
          {hoverInfo.subtitle && (
            <div className="text-[10px] text-slate-300 leading-snug">{hoverInfo.subtitle}</div>
          )}
          {hoverInfo.badge && (
            <div
              className={`text-[9px] font-mono-num uppercase tracking-[0.08em] mt-1 ${
                hoverInfo.isAnomaly ? 'text-amber-300' : 'text-sky-300'
              }`}
            >
              {hoverInfo.badge}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Re-export helper type solely for clean imports elsewhere if needed
export type { AnomalyItem };
