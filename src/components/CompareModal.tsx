import { useMemo, useState } from 'react';
import { X, GitCompare, History } from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts';
import type {
  CountryTimeline,
  EraYear,
  ResolvedBlocSnapshot,
} from '../types/atlas';

interface CompareModalProps {
  era: EraYear;
  activeBlocs: ResolvedBlocSnapshot[];
  countries: CountryTimeline[];
  initialLeftBlocId?: string;
  resolveBloc: (blocId: string, targetEra: EraYear) => ResolvedBlocSnapshot | null;
  getCountryBlocForEra: (countryKey: string, targetEra: EraYear) => string | null;
  onClose: () => void;
}

export function CompareModal({
  era,
  activeBlocs,
  countries,
  initialLeftBlocId,
  resolveBloc,
  getCountryBlocForEra,
  onClose,
}: CompareModalProps) {
  const [mode, setMode] = useState<'two-blocs' | 'century-diff'>('two-blocs');
  const [leftId, setLeftId] = useState<string>(
    initialLeftBlocId && activeBlocs.some((b) => b.blocId === initialLeftBlocId)
      ? initialLeftBlocId
      : activeBlocs[0]?.blocId ?? ''
  );
  const [rightId, setRightId] = useState<string>(
    activeBlocs.find((b) => b.blocId !== leftId)?.blocId ?? activeBlocs[0]?.blocId ?? ''
  );
  const [countryKey, setCountryKey] = useState<string>('792'); // Türkiye default!

  const sortedBlocs = useMemo(
    () => [...activeBlocs].sort((a, b) => a.name.localeCompare(b.name, 'tr-TR')),
    [activeBlocs]
  );

  const sortedCountries = useMemo(
    () => [...countries].sort((a, b) => a.name2026Tr.localeCompare(b.name2026Tr, 'tr-TR')),
    [countries]
  );

  const leftSnap = useMemo(() => {
    if (mode === 'two-blocs') return activeBlocs.find((b) => b.blocId === leftId) ?? null;
    const b2026 = getCountryBlocForEra(countryKey, 2026);
    return b2026 ? resolveBloc(b2026, 2026) : null;
  }, [mode, leftId, activeBlocs, countryKey, getCountryBlocForEra, resolveBloc]);

  const rightSnap = useMemo(() => {
    if (mode === 'two-blocs') return activeBlocs.find((b) => b.blocId === rightId) ?? null;
    const b2126 = getCountryBlocForEra(countryKey, 2126);
    return b2126 ? resolveBloc(b2126, 2126) : null;
  }, [mode, rightId, activeBlocs, countryKey, getCountryBlocForEra, resolveBloc]);

  const leftLabel =
    mode === 'two-blocs'
      ? leftSnap?.name ?? 'Sol Blok'
      : `2026 · ${leftSnap?.name ?? '-'}`;
  const rightLabel =
    mode === 'two-blocs'
      ? rightSnap?.name ?? 'Sağ Blok'
      : `2126 · ${rightSnap?.name ?? '-'}`;

  const radarData = useMemo(() => {
    if (!leftSnap || !rightSnap) return [];
    return [
      { metric: 'Teknoloji', A: leftSnap.metrics.techIndex, B: rightSnap.metrics.techIndex },
      { metric: 'Yaşam Kalitesi', A: leftSnap.metrics.qualityOfLife, B: rightSnap.metrics.qualityOfLife },
      { metric: 'Özerklik', A: leftSnap.metrics.autonomyIndex, B: rightSnap.metrics.autonomyIndex },
      { metric: 'İklim Direnci', A: leftSnap.metrics.climateResilience, B: rightSnap.metrics.climateResilience },
      { metric: 'YZ Yönetişim', A: leftSnap.metrics.aiGovernance, B: rightSnap.metrics.aiGovernance },
      {
        metric: 'Refah (Endeks)',
        A: Math.min(100, Math.round(leftSnap.metrics.gdpPerCapitaK * 0.7)),
        B: Math.min(100, Math.round(rightSnap.metrics.gdpPerCapitaK * 0.7)),
      },
    ];
  }, [leftSnap, rightSnap]);

  const tableRows = useMemo(() => {
    if (!leftSnap || !rightSnap) return [];
    return [
      { label: 'Nüfus (Milyon)', a: leftSnap.metrics.populationMillions, b: rightSnap.metrics.populationMillions, unit: 'M' },
      { label: 'Teknoloji Endeksi', a: leftSnap.metrics.techIndex, b: rightSnap.metrics.techIndex, unit: '/100' },
      { label: 'Yaşam Kalitesi', a: leftSnap.metrics.qualityOfLife, b: rightSnap.metrics.qualityOfLife, unit: '/100' },
      { label: 'Özerklik', a: leftSnap.metrics.autonomyIndex, b: rightSnap.metrics.autonomyIndex, unit: '/100' },
      { label: 'İklim Dayanıklılığı', a: leftSnap.metrics.climateResilience, b: rightSnap.metrics.climateResilience, unit: '/100' },
      { label: 'YZ Yönetişim Oranı', a: leftSnap.metrics.aiGovernance, b: rightSnap.metrics.aiGovernance, unit: '%' },
      { label: 'Kişi Başı Gelir', a: leftSnap.metrics.gdpPerCapitaK, b: rightSnap.metrics.gdpPerCapitaK, unit: 'k $' },
      { label: 'Deniz Seviyesi Etkisi', a: leftSnap.metrics.seaLevelImpactM, b: rightSnap.metrics.seaLevelImpactM, unit: 'm' },
    ];
  }, [leftSnap, rightSnap]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/76 backdrop-blur-sm p-4">
      <div
        id="compare-modal"
        className="glass-modal w-full max-w-5xl max-h-[88vh] rounded-2xl overflow-hidden flex flex-col"
      >
        <div className="px-5 py-3.5 border-b border-slate-700/45 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <GitCompare className="w-5 h-5 text-sky-400" />
            <div>
              <h2 className="text-sm font-bold tracking-[0.1em] text-slate-100 uppercase">
                Stratejik Karşılaştırma Laboratuvarı
              </h2>
              <div className="text-[11px] text-slate-400">
                İki farklı bloku veya aynı ülkenin 2026 vs 2126 dönüşümünü yan yana analiz edin.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg bg-slate-900/80 border border-slate-700/50 p-0.5 text-[11px]">
              <button
                onClick={() => setMode('two-blocs')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                  mode === 'two-blocs' ? 'bg-sky-500/25 text-sky-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GitCompare className="w-3 h-3" /> İki Blok ({era})
              </button>
              <button
                id="btn-compare-century"
                onClick={() => setMode('century-diff')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                  mode === 'century-diff' ? 'bg-amber-500/25 text-amber-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <History className="w-3 h-3" /> 2026 vs 2126
              </button>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800/80 text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* Selectors */}
          {mode === 'two-blocs' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-[11px]">
                <span className="text-sky-400 font-semibold uppercase tracking-[0.08em]">
                  Birinci Blok ({era})
                </span>
                <select
                  value={leftId}
                  onChange={(e) => setLeftId(e.target.value)}
                  className="bg-slate-900 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-400"
                >
                  {sortedBlocs.map((b) => (
                    <option key={b.blocId} value={b.blocId}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1 text-[11px]">
                <span className="text-amber-400 font-semibold uppercase tracking-[0.08em]">
                  İkinci Blok ({era})
                </span>
                <select
                  value={rightId}
                  onChange={(e) => setRightId(e.target.value)}
                  className="bg-slate-900 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-amber-400"
                >
                  {sortedBlocs.map((b) => (
                    <option key={b.blocId} value={b.blocId}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <label className="flex flex-col gap-1 text-[11px] max-w-md">
              <span className="text-emerald-400 font-semibold uppercase tracking-[0.08em]">
                2026 Ülkesi Seçin (Yüzyıllık Dönüşüm)
              </span>
              <select
                value={countryKey}
                onChange={(e) => setCountryKey(e.target.value)}
                className="bg-slate-900 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-emerald-400"
              >
                {sortedCountries.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.name2026Tr} ({c.name2026En})
                  </option>
                ))}
              </select>
            </label>
          )}

          {/* Chart + Table */}
          {leftSnap && rightSnap && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-6 rounded-xl bg-slate-900/60 border border-slate-700/45 p-3">
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(148,163,184,0.22)" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} />
                      <Radar name={leftLabel} dataKey="A" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.28} strokeWidth={2} />
                      <Radar name={rightLabel} dataKey="B" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.22} strokeWidth={2} />
                      <Legend wrapperStyle={{ fontSize: '11px', color: '#cbd5e1' }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0b1220',
                          border: '1px solid rgba(148,163,184,0.28)',
                          borderRadius: '8px',
                          fontSize: '11px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl bg-slate-900/60 border border-slate-700/45 overflow-hidden">
                <table className="w-full text-[11px]">
                  <thead className="bg-slate-950/70 text-slate-400">
                    <tr>
                      <th className="text-left px-3 py-2 font-medium">Metrik</th>
                      <th className="text-right px-3 py-2 font-medium text-sky-400">
                        {mode === 'two-blocs' ? leftSnap.flagCode : '2026'}
                      </th>
                      <th className="text-right px-3 py-2 font-medium text-amber-400">
                        {mode === 'two-blocs' ? rightSnap.flagCode : '2126'}
                      </th>
                      <th className="text-right px-3 py-2 font-medium">Fark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {tableRows.map((row) => {
                      const diff = row.b - row.a;
                      return (
                        <tr key={row.label} className="hover:bg-slate-800/40">
                          <td className="px-3 py-2 text-slate-300">{row.label}</td>
                          <td className="px-3 py-2 text-right font-mono-num text-slate-100">
                            {row.a.toFixed(row.unit === 'M' || row.unit === 'm' ? 1 : 0)}{row.unit}
                          </td>
                          <td className="px-3 py-2 text-right font-mono-num text-slate-100">
                            {row.b.toFixed(row.unit === 'M' || row.unit === 'm' ? 1 : 0)}{row.unit}
                          </td>
                          <td
                            className={`px-3 py-2 text-right font-mono-num font-semibold ${
                              diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-rose-400' : 'text-slate-400'
                            }`}
                          >
                            {diff > 0 ? '+' : ''}
                            {diff.toFixed(row.unit === 'M' || row.unit === 'm' ? 1 : 0)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Summaries */}
              <div className="lg:col-span-6 p-3.5 rounded-xl bg-sky-500/8 border border-sky-400/25 text-xs">
                <div className="font-bold text-sky-300 mb-1">{leftLabel}</div>
                <p className="text-slate-300 leading-relaxed">{leftSnap.summary}</p>
              </div>
              <div className="lg:col-span-6 p-3.5 rounded-xl bg-amber-500/8 border border-amber-400/25 text-xs">
                <div className="font-bold text-amber-300 mb-1">{rightLabel}</div>
                <p className="text-slate-300 leading-relaxed">{rightSnap.summary}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
