import {
  X,
  GitCompare,
  MapPin,
  Landmark,
  Coins,
  Users,
  Crosshair,
  Thermometer,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  CLIMATE_META,
  type EraYear,
  type ResolvedBlocSnapshot,
} from '../types/atlas';
import { CitizenCard } from './CitizenCard';

interface RegionDrawerProps {
  bloc: ResolvedBlocSnapshot;
  era: EraYear;
  countryOrigin: string;
  countryLocalNote?: string;
  subRegionLabel?: string;
  trendData: {
    era: number;
    techIndex: number;
    qualityOfLife: number;
    climateResilience: number;
  }[];
  onClose: () => void;
  onCompare: (blocId: string) => void;
  onFlyTo: (coords: [number, number]) => void;
  onCitizenSFX?: () => void;
}

export function RegionDrawer({
  bloc,
  era,
  countryOrigin,
  countryLocalNote,
  subRegionLabel,
  trendData,
  onClose,
  onCompare,
  onFlyTo,
  onCitizenSFX,
}: RegionDrawerProps) {
  const climate = CLIMATE_META[bloc.climateStatus];

  return (
    <aside
      id="region-drawer"
      className="fixed top-[68px] right-3 bottom-[140px] z-30 w-[min(92vw,372px)] glass-panel rounded-xl overflow-hidden flex flex-col"
    >
      {/* Top accent strip */}
      <div className="h-1 w-full shrink-0" style={{ backgroundColor: bloc.color }} />

      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-700/40 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <span
              className="px-1.5 py-0.5 rounded text-[10px] font-mono-num font-bold border"
              style={{
                color: '#f8fafc',
                backgroundColor: `${bloc.color}33`,
                borderColor: `${bloc.color}77`,
              }}
            >
              {bloc.flagCode}
            </span>
            <span className="text-[10px] font-mono-num text-slate-400">{era}</span>
            {bloc.isSynthetic && (
              <span className="px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-400/40 text-[9px] font-semibold text-sky-300 uppercase">
                Yapay/Yüzen
              </span>
            )}
          </div>
          <h2 className="text-[15px] font-bold text-slate-100 leading-snug">{bloc.name}</h2>
          <div className="text-[11px] text-slate-400 mt-0.5">{bloc.regimeType}</div>
        </div>
        <button
          id="btn-close-drawer"
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-slate-800/80 text-slate-400 hover:text-slate-100 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5">
        {/* Climate badge & 2026 origin */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="px-2 py-0.5 rounded-md text-[10px] font-medium border flex items-center gap-1"
            style={{
              color: climate.color,
              borderColor: `${climate.color}55`,
              backgroundColor: `${climate.color}18`,
            }}
          >
            <Thermometer className="w-3 h-3" />
            {climate.label}
          </span>
          {countryOrigin && (
            <span className="text-[10px] text-slate-400">
              2026 kökeni: <strong className="text-slate-200">{countryOrigin}</strong>
              {subRegionLabel ? ` (${subRegionLabel})` : ''}
            </span>
          )}
        </div>

        {/* Key Facts */}
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <InfoPill icon={<Landmark className="w-3 h-3 text-sky-400" />} label="Başkent" value={bloc.capital} />
          <InfoPill
            icon={<Users className="w-3 h-3 text-emerald-400" />}
            label="Nüfus"
            value={
              bloc.metrics.populationMillions >= 1
                ? `${bloc.metrics.populationMillions.toFixed(1)} M`
                : `${Math.round(bloc.metrics.populationMillions * 1000)} B`
            }
          />
          <InfoPill icon={<Coins className="w-3 h-3 text-amber-400" />} label="Birim" value={bloc.currency} />
        </div>

        {/* Narrative */}
        <p className="text-xs text-slate-200 leading-relaxed">{bloc.summary}</p>

        <div className="p-2.5 rounded-lg bg-sky-500/8 border border-sky-400/25 text-[11px]">
          <span className="text-[9px] font-mono-num uppercase tracking-[0.1em] text-sky-400 block mb-0.5">
            {era} Dönemi Kırılma Noktası
          </span>
          <span className="text-slate-200 leading-snug">{bloc.keyEvent}</span>
        </div>

        {countryLocalNote && (
          <div className="p-2.5 rounded-lg bg-slate-900/65 border border-slate-700/40 text-[11px] text-slate-300 leading-relaxed">
            <span className="text-[9px] uppercase tracking-[0.08em] text-emerald-400 font-semibold block mb-0.5">
              Yerel Hafıza Notu ({countryOrigin})
            </span>
            {countryLocalNote}
          </div>
        )}

        {/* Telemetry Bars */}
        <div className="rounded-xl bg-slate-900/55 border border-slate-700/40 p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
              Bölge Telemetrisi
            </span>
            <span className="text-[10px] font-mono-num text-amber-300">
              ${bloc.metrics.gdpPerCapitaK.toFixed(0)}k KBG · +{bloc.metrics.seaLevelImpactM.toFixed(1)}m
            </span>
          </div>
          <BarRow label="Teknoloji" value={bloc.metrics.techIndex} color="#38bdf8" />
          <BarRow label="Yaşam Kalitesi" value={bloc.metrics.qualityOfLife} color="#10b981" />
          <BarRow label="Özerklik" value={bloc.metrics.autonomyIndex} color="#f59e0b" />
          <BarRow label="İklim Dayanıklılığı" value={bloc.metrics.climateResilience} color="#22d3ee" />
          <BarRow label="YZ Yönetişim Oranı" value={bloc.metrics.aiGovernance} color="#60a5fa" />
        </div>

        {/* Mini Evolution Chart */}
        {trendData.length > 1 && (
          <div className="rounded-xl bg-slate-900/55 border border-slate-700/40 p-3">
            <div className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase mb-2">
              Teknoloji & Yaşam Eğrisi
            </div>
            <div className="h-[110px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 4, right: 6, left: -24, bottom: 0 }}>
                  <XAxis dataKey="era" tick={{ fontSize: 9, fill: '#94a3b8' }} stroke="#334155" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#94a3b8' }} stroke="#334155" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0b1220',
                      border: '1px solid rgba(148,163,184,0.28)',
                      borderRadius: '8px',
                      fontSize: '11px',
                    }}
                  />
                  <Area type="monotone" dataKey="techIndex" name="Teknoloji" stroke="#38bdf8" fill="rgba(56,189,248,0.18)" strokeWidth={1.8} />
                  <Area type="monotone" dataKey="qualityOfLife" name="Yaşam" stroke="#10b981" fill="rgba(16,185,129,0.14)" strokeWidth={1.8} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Legacy member countries */}
        {bloc.legacyCountries2026.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {bloc.legacyCountries2026.slice(0, 14).map((name) => (
              <span
                key={name}
                className="px-1.5 py-0.5 rounded bg-slate-900/75 border border-slate-700/40 text-[10px] text-slate-300"
              >
                {name}
              </span>
            ))}
            {bloc.legacyCountries2026.length > 14 && (
              <span className="px-1.5 py-0.5 rounded bg-slate-900/75 text-[10px] text-slate-400">
                +{bloc.legacyCountries2026.length - 14} bölge
              </span>
            )}
          </div>
        )}

        {/* Citizen Simulator */}
        <CitizenCard
          key={`${bloc.blocId}-${era}`}
          bloc={bloc}
          era={era}
          countryOrigin={countryOrigin || bloc.capital}
          onGenerateSFX={onCitizenSFX}
        />

        {/* Quick Actions */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => onCompare(bloc.blocId)}
            className="flex-1 py-2 rounded-lg bg-sky-500/18 border border-sky-400/45 hover:bg-sky-500/26 text-xs font-medium text-sky-200 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <GitCompare className="w-3.5 h-3.5" />
            Karşılaştır
          </button>
          <button
            onClick={() => onFlyTo(bloc.capitalCoords)}
            className="px-3 py-2 rounded-lg bg-slate-900/75 border border-slate-700/50 hover:border-slate-500 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer"
            title="Başkente Odaklan"
          >
            <Crosshair className="w-3.5 h-3.5 text-amber-400" />
            <MapPin className="w-3 h-3 text-slate-400 hidden" />
            Başkent
          </button>
        </div>
      </div>
    </aside>
  );
}

function InfoPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-700/40 min-w-0">
      <div className="flex items-center gap-1 text-[9px] text-slate-400 uppercase">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-[11px] font-semibold text-slate-100 mt-0.5 truncate" title={value}>
        {value}
      </div>
    </div>
  );
}

function BarRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex justify-between text-[10px]">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono-num text-slate-200 font-semibold">{Math.round(value)}/100</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
