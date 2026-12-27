import { useState } from 'react';
import { X, Orbit, Users, ShieldCheck, Radio, Sparkles, ArrowRight } from 'lucide-react';
import { ERA_YEARS, type EraYear, type OffWorldColony } from '../types/atlas';

interface OffWorldModalProps {
  colonies: OffWorldColony[];
  era: EraYear;
  onJumpToEra: (year: EraYear) => void;
  onClose: () => void;
}

export function OffWorldModal({
  colonies,
  era,
  onJumpToEra,
  onClose,
}: OffWorldModalProps) {
  const [selectedId, setSelectedId] = useState<string>(colonies[0]?.id ?? '');
  const selected = colonies.find((c) => c.id === selectedId) ?? colonies[0];
  if (!selected) return null;

  const isFounded = era >= selected.foundedYear;
  const popNow = selected.populationByEra[era] ?? 0;
  const foundingEra =
    ERA_YEARS.find((y) => y >= selected.foundedYear) ?? 2126;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/78 backdrop-blur-sm p-4">
      <div
        id="offworld-modal"
        className="glass-modal w-full max-w-5xl max-h-[88vh] rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-700/45 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Orbit className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-bold tracking-[0.12em] text-slate-100 uppercase">
                Dünya Dışı Koloniler — Güneş Sistemi Ağı ({era})
              </h2>
              <div className="text-[11px] text-slate-400">
                Ay, Mars, Venüs, Lagrange Silindiri ve Jüpiter’in buz altı okyanusundaki 5 insan yerleşimi.
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800/80 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* Interactive Orbital Schematic */}
          <div className="shrink-0 rounded-xl bg-[#040916] border border-slate-700/55 p-3 relative overflow-hidden">
            <svg viewBox="0 0 900 260" className="w-full h-[220px] sm:h-[245px] block">
              <defs>
                <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#040916" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="180" cy="130" r="88" fill="url(#earthGlow)" />
              {/* Orbital guide rings */}
              <ellipse cx="180" cy="130" rx="102" ry="62" fill="none" stroke="rgba(125,211,252,0.28)" strokeWidth="1.2" strokeDasharray="3 5" />
              <ellipse cx="180" cy="130" rx="168" ry="96" fill="none" stroke="rgba(125,211,252,0.2)" strokeWidth="1.1" strokeDasharray="3 5" />
              <path d="M 180 130 Q 480 34 795 114" fill="none" stroke="rgba(56,189,248,0.3)" strokeWidth="1.2" strokeDasharray="5 5" />
              <line x1="180" y1="130" x2="840" y2="130" stroke="rgba(148,163,184,0.2)" />

              {/* Earth node */}
              <g>
                <circle cx="180" cy="130" r="30" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" strokeWidth="1.5" />
                <circle cx="180" cy="130" r="19" fill="#0284c7" />
                <path d="M 169 124 Q 178 119 186 128 Q 182 138 172 137 Z" fill="#10b981" opacity="0.85" />
                <text x="180" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">
                  DÜNYA ({era})
                </text>
              </g>

              {/* Colonies */}
              {colonies.map((col, idx) => {
                // Arrange cleanly across schematic ignoring overflow
                const slots: [number, number][] = [
                  [278, 86], // Selene-1
                  [345, 194], // Sila-L5
                  [490, 82], // Afrodit-Bulut
                  [628, 178], // Ares-Prime
                  [795, 114], // Europa-Derin
                ];
                const [cx, cy] = slots[idx] ?? [col.orbitalSlot.x, Math.min(220, col.orbitalSlot.y * 0.7)];
                const active = col.id === selected.id;
                const founded = era >= col.foundedYear;
                const r = col.orbitalSlot.radius || 14;
                return (
                  <g
                    key={col.id}
                    onClick={() => setSelectedId(col.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <line
                      x1="180"
                      y1="130"
                      x2={cx}
                      y2={cy}
                      stroke={active ? col.orbitalSlot.color : 'rgba(148,163,184,0.16)'}
                      strokeWidth={active ? 1.6 : 0.8}
                      strokeDasharray={founded ? undefined : '3 4'}
                    />
                    {active && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r + 11}
                        fill="none"
                        stroke={col.orbitalSlot.color}
                        strokeWidth="1.4"
                        strokeOpacity="0.65"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={founded ? col.orbitalSlot.color : '#1e293b'}
                      stroke={active ? '#f8fafc' : col.orbitalSlot.color}
                      strokeWidth={active ? 2 : 1.2}
                      opacity={founded ? 0.95 : 0.5}
                    />
                    <text
                      x={cx}
                      y={cy + r + 15}
                      textAnchor="middle"
                      fill={active ? '#f8fafc' : '#cbd5e1'}
                      fontSize="11"
                      fontWeight={active ? '700' : '500'}
                    >
                      {col.name}
                    </text>
                    <text
                      x={cx}
                      y={cy + r + 28}
                      textAnchor="middle"
                      fill={founded ? '#94a3b8' : '#64748b'}
                      fontSize="9"
                    >
                      {founded ? `${(col.populationByEra[era] || 0).toLocaleString('tr-TR')} kişi` : `Planlanan: ${col.foundedYear}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Colony selector tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {colonies.map((c) => {
              const active = c.id === selected.id;
              const founded = era >= c.foundedYear;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-slate-800/90 border-amber-400/55 text-slate-100'
                      : 'bg-slate-900/55 border-slate-700/40 text-slate-300 hover:border-slate-500/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold truncate">{c.name}</span>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: founded ? c.orbitalSlot.color : '#475569' }}
                    />
                  </div>
                  <div className="text-[10px] font-mono-num text-slate-400 mt-0.5">
                    {c.foundedYear} · {c.body}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dossier Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 rounded-xl bg-slate-900/60 border border-slate-700/45 p-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono-num font-bold border"
                      style={{
                        borderColor: `${selected.orbitalSlot.color}66`,
                        color: selected.orbitalSlot.color,
                        backgroundColor: `${selected.orbitalSlot.color}18`,
                      }}
                    >
                      {selected.body}
                    </span>
                    <span className="text-[10px] font-mono-num text-slate-400">
                      Kuruluş: {selected.foundedYear}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100">{selected.name}</h3>
                  <div className="text-xs text-slate-400">{selected.location}</div>
                </div>
                {!isFounded && (
                  <button
                    onClick={() => onJumpToEra(foundingEra)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-medium flex items-center gap-1.5 hover:bg-amber-500/30 cursor-pointer"
                  >
                    <span>{foundingEra} Yılına Atla</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {!isFounded ? (
                <div className="p-3 rounded-lg bg-slate-950/70 border border-amber-500/25 text-xs text-amber-200/90 leading-relaxed">
                  Bu koloni henüz kurulmadı ({era}). İlk insan yerleşimi {selected.foundedYear} yılında planlanıyor. Yukarıdaki düğmeyle kuruluş dönemine atlayıp canlı nüfusu görebilirsiniz.
                </div>
              ) : null}

              <p className="text-xs text-slate-200 leading-relaxed">{selected.summary}</p>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/70">
                <div className="text-[10px] uppercase tracking-[0.08em] text-sky-400 font-semibold mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Günlük Yaşam
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{selected.dailyLife}</p>
              </div>
              <div className="text-[11px] text-emerald-300/90 border-l-2 border-emerald-400/50 pl-2.5">
                {selected.keyMilestone}
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-3">
              <div className="rounded-xl bg-slate-900/60 border border-slate-700/45 p-4 grid grid-cols-2 gap-3 text-[11px]">
                <StatBox icon={<Users className="w-3.5 h-3.5 text-amber-400" />} label={`Nüfus (${era})`} value={isFounded ? popNow.toLocaleString('tr-TR') : 'Planlama'} />
                <StatBox icon={<Orbit className="w-3.5 h-3.5 text-sky-400" />} label="Yerçekimi" value={selected.gravityG} />
                <StatBox icon={<ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />} label="Yönetim" value={selected.governance} />
                <StatBox icon={<Radio className="w-3.5 h-3.5 text-cyan-400" />} label="Dünya Bağı" value={selected.earthLink} />
              </div>

              <div className="rounded-xl bg-slate-900/60 border border-slate-700/45 p-4 flex flex-col gap-2.5">
                <div className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                  Koloni Telemetrisi
                </div>
                <MetricBar label="Kendi Kendine Yeterlilik" value={selected.metrics.selfSufficiency} color="#10b981" />
                <MetricBar label="Teknoloji Seviyesi" value={selected.metrics.techIndex} color="#38bdf8" />
                <MetricBar label="Toplum Morali" value={selected.metrics.morale} color="#22d3ee" />
                <MetricBar label="Bağımsızlık Arzusu" value={selected.metrics.autonomyDesire} color="#f59e0b" />
                <MetricBar label="Çevresel Risk" value={selected.metrics.hazardLevel} color="#f43f5e" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-2 rounded-lg bg-slate-950/55 border border-slate-800/70">
      <div className="flex items-center gap-1 text-[9px] text-slate-400 uppercase">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <div className="text-[11px] font-semibold text-slate-100 mt-1 leading-snug">{value}</div>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-[10px]">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono-num text-slate-200 font-semibold">{value}/100</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
