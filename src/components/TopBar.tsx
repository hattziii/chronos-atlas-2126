import {
  Search,
  GitCompare,
  Network,
  Orbit,
  Film,
  Shuffle,
  Globe2,
  Map as MapIcon,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { EraMeta } from '../types/atlas';

interface TopBarProps {
  eraMeta: EraMeta;
  isGlobe: boolean;
  soundEnabled: boolean;
  cinematicHideUI: boolean;
  tourActive: boolean;
  onToggleGlobe: () => void;
  onToggleSound: () => void;
  onToggleHideUI: () => void;
  onOpenSearch: () => void;
  onOpenCompare: () => void;
  onOpenButterfly: () => void;
  onOpenOffWorld: () => void;
  onStartTour: () => void;
  onTeleportRandom: () => void;
}

export function TopBar({
  eraMeta,
  isGlobe,
  soundEnabled,
  cinematicHideUI,
  tourActive,
  onToggleGlobe,
  onToggleSound,
  onToggleHideUI,
  onOpenSearch,
  onOpenCompare,
  onOpenButterfly,
  onOpenOffWorld,
  onStartTour,
  onTeleportRandom,
}: TopBarProps) {
  if (cinematicHideUI) {
    return (
      <button
        id="btn-exit-cinematic"
        onClick={onToggleHideUI}
        className="fixed top-4 right-4 z-50 glass-panel px-3 py-2 rounded-lg text-xs text-slate-200 flex items-center gap-2 hover:border-sky-400/50 transition cursor-pointer"
        title="Arayüzü Göster (H)"
      >
        <Eye className="w-3.5 h-3.5 text-sky-400" />
        <span>Arayüzü Göster (H)</span>
      </button>
    );
  }

  return (
    <header
      id="chronos-topbar"
      className="fixed top-3 left-3 right-3 z-40 glass-panel rounded-xl px-3 py-1.5 flex items-center justify-between gap-2"
    >
      {/* Brand */}
      <div className="flex items-center gap-2 shrink-0 min-w-0 max-w-[215px]">
        <div className="w-7.5 h-7.5 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0">
          <Globe2 className="w-4 h-4 text-sky-400" />
        </div>
        <div className="leading-tight hidden sm:block min-w-0">
          <h1 className="text-[12px] font-semibold tracking-[0.12em] text-slate-100 uppercase truncate">
            Chronos Atlas 2126
          </h1>
          <div className="text-[10px] tracking-[0.05em] text-slate-400 font-mono-num truncate">
            {eraMeta.year} · {eraMeta.codename}
          </div>
        </div>
      </div>

      {/* Live Global Telemetry */}
      <div className="hidden xl:flex items-center gap-3 px-2.5 py-1 rounded-lg bg-slate-950/55 border border-slate-700/35 shrink-0">
        <TelemetryStat
          label="NÜFUS"
          value={`${eraMeta.globalPopulationB.toFixed(2)} Mr`}
          tone="text-slate-100"
        />
        <Divider />
        <TelemetryStat
          label="DENİZ"
          value={`+${eraMeta.seaLevelRiseM.toFixed(2)} m`}
          tone={eraMeta.seaLevelRiseM >= 1.5 ? 'text-sky-400' : 'text-sky-300'}
        />
        <Divider />
        <TelemetryStat
          label="SICAKLIK"
          value={`+${eraMeta.tempAnomalyC.toFixed(2)} °C`}
          tone={eraMeta.tempAnomalyC >= 2.5 ? 'text-amber-400' : 'text-emerald-400'}
        />
        <Divider />
        <TelemetryStat
          label="YZ"
          value={`%${eraMeta.aiAutonomyPct}`}
          tone="text-emerald-400"
        />
        <Divider />
        <TelemetryStat
          label="UZAY"
          value={`${eraMeta.offworldPopK >= 1000 ? (eraMeta.offworldPopK / 1000).toFixed(2) + ' M' : Math.round(eraMeta.offworldPopK * 1000).toLocaleString('tr-TR')}`}
          tone="text-amber-300"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <ActionBtn
          id="btn-open-search"
          onClick={onOpenSearch}
          icon={<Search className="w-3.5 h-3.5" />}
          label="Ara"
          kbd="Ctrl+K"
          title="Ülke, blok veya anomali ara (Ctrl+K)"
        />
        <ActionBtn
          id="btn-open-compare"
          onClick={onOpenCompare}
          icon={<GitCompare className="w-3.5 h-3.5" />}
          label="Kıyasla"
          title="İki bloğu veya 2026 vs 2126 dönüşümünü kıyasla"
        />
        <ActionBtn
          id="btn-open-butterfly"
          onClick={onOpenButterfly}
          icon={<Network className="w-3.5 h-3.5" />}
          label="Kelebek"
          title="Tarihsel neden-sonuç grafiği"
        />
        <ActionBtn
          id="btn-open-offworld"
          onClick={onOpenOffWorld}
          icon={<Orbit className="w-3.5 h-3.5 text-amber-400" />}
          label="Uzay (5)"
          title="Dünya dışı koloniler ve yörünge haritası"
        />
        <ActionBtn
          id="btn-start-tour"
          onClick={onStartTour}
          icon={<Film className={`w-3.5 h-3.5 ${tourActive ? 'text-emerald-400' : 'text-sky-400'}`} />}
          label={tourActive ? 'Turda' : 'Tur'}
          active={tourActive}
          title="Sinematik Belgesel Turunu başlat"
        />
        <IconBtn
          id="btn-teleport"
          onClick={onTeleportRandom}
          title="Rastgele bölgeye ışınlan"
        >
          <Shuffle className="w-3.5 h-3.5" />
        </IconBtn>
        <IconBtn
          id="btn-toggle-globe"
          onClick={onToggleGlobe}
          active={isGlobe}
          title={isGlobe ? '2D Atlas görünümüne geç' : '3D Küre görünümüne geç'}
        >
          {isGlobe ? <Globe2 className="w-3.5 h-3.5 text-sky-400" /> : <MapIcon className="w-3.5 h-3.5 text-amber-400" />}
        </IconBtn>
        <IconBtn
          id="btn-toggle-sound"
          onClick={onToggleSound}
          active={soundEnabled}
          title={soundEnabled ? 'Prosedürel sesi kapat' : 'Prosedürel ambiyansı aç'}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
        </IconBtn>
        <IconBtn
          id="btn-cinematic-hide"
          onClick={onToggleHideUI}
          title="Sinematik Mod: Tüm panelleri gizle (H)"
        >
          <EyeOff className="w-3.5 h-3.5" />
        </IconBtn>
      </div>
    </header>
  );
}

function TelemetryStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="flex flex-col leading-none gap-0.5">
      <span className="text-[9px] tracking-[0.12em] text-slate-400">{label}</span>
      <span className={`text-[11px] font-semibold font-mono-num ${tone}`}>{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-5 bg-slate-700/50" />;
}

function ActionBtn({
  id,
  onClick,
  icon,
  label,
  kbd,
  title,
  active,
}: {
  id: string;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  kbd?: string;
  title: string;
  active?: boolean;
}) {
  return (
    <button
      id={id}
      onClick={onClick}
      title={title}
      className={`px-2 py-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1 border transition cursor-pointer shrink-0 ${
        active
          ? 'bg-emerald-500/18 border-emerald-400/45 text-emerald-200'
          : 'bg-slate-900/60 border-slate-700/40 text-slate-200 hover:bg-slate-800/80 hover:border-slate-500/60'
      }`}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
      {kbd && (
        <kbd className="hidden 2xl:inline text-[9px] font-mono-num px-1 py-0.5 rounded bg-slate-950/70 text-slate-400 border border-slate-700/50">
          {kbd}
        </kbd>
      )}
    </button>
  );
}

function IconBtn({
  id,
  onClick,
  title,
  active,
  children,
}: {
  id: string;
  onClick: () => void;
  title: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      id={id}
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded-lg border transition cursor-pointer shrink-0 ${
        active
          ? 'bg-slate-800/90 border-sky-400/45 text-slate-100'
          : 'bg-slate-900/60 border-slate-700/40 text-slate-300 hover:bg-slate-800/80 hover:border-slate-500/60'
      }`}
    >
      {children}
    </button>
  );
}
