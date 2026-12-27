import { useState } from 'react';
import {
  Layers,
  ChevronLeft,
  ChevronRight,
  Route,
  Sparkles,
  ArrowRightLeft,
  ShieldAlert,
  Thermometer,
  BarChart3,
  Globe,
} from 'lucide-react';
import {
  CLIMATE_META,
  HEATMAP_META,
  type AnomalyCategory,
  type HeatmapMetric,
  type MapMode,
} from '../types/atlas';

interface LayerPanelProps {
  mapMode: MapMode;
  heatmapMetric: HeatmapMetric;
  showRoutes: boolean;
  showAnomalies: boolean;
  anomalyFilter: AnomalyCategory | 'all';
  showMigrations: boolean;
  discoveredCount: number;
  totalClassified: number;
  onChangeMapMode: (mode: MapMode) => void;
  onChangeHeatmapMetric: (metric: HeatmapMetric) => void;
  onToggleRoutes: () => void;
  onToggleAnomalies: () => void;
  onChangeAnomalyFilter: (filter: AnomalyCategory | 'all') => void;
  onToggleMigrations: () => void;
  onOpenClassifiedIndex: () => void;
}

const ANOMALY_CHIPS: { id: AnomalyCategory | 'all'; label: string; color: string }[] = [
  { id: 'all', label: 'Tümü', color: '#e2e8f0' },
  { id: 'engineering', label: 'Mühendislik', color: '#38bdf8' },
  { id: 'ecology', label: 'Ekoloji', color: '#10b981' },
  { id: 'science-data', label: 'Bilim/Veri', color: '#22d3ee' },
  { id: 'culture-ruin', label: 'Harabe/Kültür', color: '#f59e0b' },
  { id: 'classified', label: 'Gizli', color: '#f43f5e' },
];

export function LayerPanel({
  mapMode,
  heatmapMetric,
  showRoutes,
  showAnomalies,
  anomalyFilter,
  showMigrations,
  discoveredCount,
  totalClassified,
  onChangeMapMode,
  onChangeHeatmapMetric,
  onToggleRoutes,
  onToggleAnomalies,
  onChangeAnomalyFilter,
  onToggleMigrations,
  onOpenClassifiedIndex,
}: LayerPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button
        id="btn-expand-layers"
        onClick={() => setCollapsed(false)}
        className="fixed top-[68px] left-3 z-30 glass-panel rounded-lg px-2.5 py-2 flex items-center gap-1.5 text-[11px] text-slate-200 hover:border-sky-400/50 transition cursor-pointer"
        title="Katman panelini aç"
      >
        <Layers className="w-3.5 h-3.5 text-sky-400" />
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
      </button>
    );
  }

  return (
    <aside
      id="chronos-layer-panel"
      className="fixed top-[62px] left-3 z-30 w-[238px] max-h-[calc(100vh-198px)] overflow-y-auto glass-panel rounded-xl p-2.5 flex flex-col gap-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.1em] text-slate-200 uppercase">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span>Katmanlar</span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="p-1 rounded hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 cursor-pointer"
          title="Paneli daralt"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Primary Map Mode */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.08em] text-slate-400 uppercase">
          Harita Görünümü
        </span>
        <ModeBtn
          id="mode-political"
          active={mapMode === 'political'}
          onClick={() => onChangeMapMode('political')}
          icon={<Globe className="w-3.5 h-3.5" />}
          label="Siyasi Bloklar (11 Dönem)"
        />
        <ModeBtn
          id="mode-climate"
          active={mapMode === 'climate'}
          onClick={() => onChangeMapMode('climate')}
          icon={<Thermometer className="w-3.5 h-3.5" />}
          label="İklim & Deniz (+2.8m)"
        />
        <ModeBtn
          id="mode-heatmap"
          active={mapMode === 'heatmap'}
          onClick={() => onChangeMapMode('heatmap')}
          icon={<BarChart3 className="w-3.5 h-3.5" />}
          label="Metrik Isı Haritası"
        />
      </div>

      {/* Heatmap Metric Selector */}
      {mapMode === 'heatmap' && (
        <div className="flex flex-col gap-1 pt-1 border-t border-slate-700/40">
          <span className="text-[10px] tracking-[0.08em] text-slate-400 uppercase">
            Metrik Seçimi
          </span>
          {(Object.keys(HEATMAP_META) as HeatmapMetric[]).map((m) => (
            <button
              key={m}
              id={`metric-${m}`}
              onClick={() => onChangeHeatmapMetric(m)}
              className={`text-left px-2.5 py-1.5 rounded-lg text-[11px] border transition cursor-pointer ${
                heatmapMetric === m
                  ? 'bg-amber-500/18 border-amber-400/45 text-amber-200 font-medium'
                  : 'bg-slate-900/45 border-transparent text-slate-300 hover:bg-slate-800/70'
              }`}
            >
              {HEATMAP_META[m].label}
            </button>
          ))}
        </div>
      )}

      {/* Overlays */}
      <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-700/40">
        <span className="text-[10px] tracking-[0.08em] text-slate-400 uppercase">
          Dinamik Katmanlar
        </span>
        <ToggleRow
          id="toggle-routes"
          checked={showRoutes}
          onChange={onToggleRoutes}
          icon={<Route className="w-3.5 h-3.5 text-sky-400" />}
          label="Mega-Ağlar (22 Hat)"
        />
        <ToggleRow
          id="toggle-anomalies"
          checked={showAnomalies}
          onChange={onToggleAnomalies}
          icon={<Sparkles className="w-3.5 h-3.5 text-amber-400" />}
          label="Anomaliler & Yapılar"
        />
        <ToggleRow
          id="toggle-migrations"
          checked={showMigrations}
          onChange={onToggleMigrations}
          icon={<ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400" />}
          label="Nüfus Göç Akışları"
        />
      </div>

      {/* Anomaly Category Chips */}
      {showAnomalies && (
        <div className="flex flex-wrap gap-1 pt-1">
          {ANOMALY_CHIPS.map((c) => {
            const active = anomalyFilter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onChangeAnomalyFilter(c.id)}
                className={`px-1.5 py-0.5 rounded text-[10px] border transition cursor-pointer flex items-center gap-1 ${
                  active
                    ? 'bg-slate-800 border-slate-400/60 text-slate-100'
                    : 'bg-slate-900/50 border-slate-700/40 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                {c.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Classified Easter Egg Tracker */}
      <button
        id="btn-classified-tracker"
        onClick={onOpenClassifiedIndex}
        className="mt-1 px-2.5 py-2 rounded-lg bg-rose-500/10 border border-rose-400/30 hover:bg-rose-500/18 transition flex items-center justify-between text-[11px] cursor-pointer"
      >
        <span className="flex items-center gap-1.5 text-rose-200 font-medium">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          Sınıflandırılmış
        </span>
        <span className="font-mono-num text-[11px] font-bold text-rose-300">
          {discoveredCount}/{totalClassified}
        </span>
      </button>

      {/* Dynamic Legend */}
      {mapMode === 'climate' && (
        <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-700/40">
          <span className="text-[10px] tracking-[0.08em] text-slate-400 uppercase">
            İklim Göstergesi
          </span>
          <div className="grid grid-cols-2 gap-x-1.5 gap-y-1">
            {Object.entries(CLIMATE_META).map(([k, v]) => (
              <div key={k} className="flex items-center gap-1.5 text-[9.5px] text-slate-300 min-w-0">
                <span
                  className="w-2 h-2 rounded-sm shrink-0"
                  style={{ backgroundColor: v.color }}
                />
                <span className="truncate" title={v.label}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {mapMode === 'heatmap' && (
        <div className="flex flex-col gap-1 pt-2 border-t border-slate-700/40">
          <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-400">
            <span>0</span>
            <span>50</span>
            <span>100</span>
          </div>
          <div
            className="h-2 rounded-full w-full"
            style={{
              background:
                'linear-gradient(90deg, #0f172a 0%, #1e3a5f 35%, #0284c7 60%, #10b981 80%, #f59e0b 100%)',
            }}
          />
          <div className="text-[10px] text-slate-400">
            {HEATMAP_META[heatmapMetric].label} ({HEATMAP_META[heatmapMetric].unit})
          </div>
        </div>
      )}
    </aside>
  );
}

function ModeBtn({
  id,
  active,
  onClick,
  icon,
  label,
}: {
  id: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] flex items-center gap-2 border transition cursor-pointer ${
        active
          ? 'bg-sky-500/18 border-sky-400/50 text-sky-100 font-medium'
          : 'bg-slate-900/45 border-slate-700/35 text-slate-300 hover:bg-slate-800/75 hover:border-slate-600/60'
      }`}
    >
      <span className={active ? 'text-sky-400' : 'text-slate-400'}>{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  );
}

function ToggleRow({
  id,
  checked,
  onChange,
  icon,
  label,
}: {
  id: string;
  checked: boolean;
  onChange: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      id={id}
      onClick={onChange}
      className="w-full px-2 py-1.5 rounded-lg bg-slate-900/45 border border-slate-700/30 hover:border-slate-600/60 flex items-center justify-between gap-2 transition cursor-pointer"
    >
      <span className="flex items-center gap-2 text-[11px] text-slate-200 truncate">
        {icon}
        <span className="truncate">{label}</span>
      </span>
      <span
        className={`w-7 h-4 rounded-full p-0.5 transition flex items-center shrink-0 ${
          checked ? 'bg-sky-500/70 justify-end' : 'bg-slate-700/80 justify-start'
        }`}
      >
        <span className="w-3 h-3 rounded-full bg-slate-100 shadow-sm" />
      </span>
    </button>
  );
}
