import { useState } from 'react';
import { UserRound, RefreshCw, Eye, Utensils, AlertTriangle, Wallet } from 'lucide-react';
import type { CitizenProfile, EraYear, ResolvedBlocSnapshot } from '../types/atlas';
import { generateCitizen } from '../data/citizenTemplates';

interface CitizenCardProps {
  bloc: ResolvedBlocSnapshot;
  era: EraYear;
  countryOrigin: string;
  onGenerateSFX?: () => void;
}

export function CitizenCard({ bloc, era, countryOrigin, onGenerateSFX }: CitizenCardProps) {
  const [citizen, setCitizen] = useState<CitizenProfile | null>(null);
  const [seedCounter, setSeedCounter] = useState(1);

  const rollCitizen = () => {
    const nextSeed = seedCounter * 9973 + era + bloc.blocId.length * 37 + Math.floor(Math.random() * 10000);
    setSeedCounter((s) => s + 1);
    setCitizen(generateCitizen(bloc, era, countryOrigin, nextSeed));
    onGenerateSFX?.();
  };

  // Reset card when bloc or era changes cleanly via key in parent or guard
  const displayCitizen =
    citizen && citizen.era === era && citizen.blocName === bloc.name ? citizen : null;

  return (
    <div className="rounded-xl bg-slate-900/65 border border-slate-700/45 p-3.5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
          <UserRound className="w-4 h-4 text-emerald-400" />
          <span>{era} Vatandaş Simülatörü</span>
        </div>
        <button
          id="btn-meet-citizen"
          onClick={rollCitizen}
          className="px-2.5 py-1.5 rounded-lg bg-emerald-500/18 border border-emerald-400/45 hover:bg-emerald-500/28 text-[11px] font-medium text-emerald-200 flex items-center gap-1.5 transition cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3 h-3" />
          <span>{displayCitizen ? 'Başka Biriyle Tanış' : 'Vatandaşla Tanış'}</span>
        </button>
      </div>

      {!displayCitizen ? (
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Bu bölgede {era} yılında yaşayan sıradan bir vatandaşın hayatına, gelirine, penceresinden gördüğü manzaraya ve o günkü en büyük derdine rastgele bağlanın.
        </p>
      ) : (
        <div id="citizen-profile-card" className="flex flex-col gap-2.5 pt-1 border-t border-slate-700/40">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <span>{displayCitizen.name}</span>
                <span className="text-[10px] font-mono-num px-1.5 py-0.5 rounded bg-slate-800 border border-slate-600/50 text-sky-300">
                  {displayCitizen.age} yaş
                </span>
              </div>
              <div className="text-[11px] font-medium text-emerald-300 mt-0.5">
                {displayCitizen.profession}
              </div>
            </div>
            <span className="text-[10px] font-mono-num text-slate-400 shrink-0">
              {displayCitizen.countryOrigin}
            </span>
          </div>

          <p className="text-[11px] text-slate-300 italic leading-relaxed">
            “{displayCitizen.bioNote}”
          </p>

          <div className="grid grid-cols-1 gap-1.5 text-[11px]">
            <DetailRow
              icon={<Wallet className="w-3.5 h-3.5 text-amber-400" />}
              label="Aylık Gelir / Kredi"
              value={displayCitizen.income}
            />
            <DetailRow
              icon={<Eye className="w-3.5 h-3.5 text-sky-400" />}
              label="Pencereden Manzara"
              value={displayCitizen.windowView}
            />
            <DetailRow
              icon={<Utensils className="w-3.5 h-3.5 text-emerald-400" />}
              label="Akşam Yemeği"
              value={displayCitizen.dinner}
            />
            <DetailRow
              icon={<AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
              label="Bugünün En Büyük Derdi"
              value={displayCitizen.dailyDilemma}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="p-2 rounded-lg bg-slate-950/55 border border-slate-800/70 flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="leading-snug min-w-0">
        <div className="text-[9px] uppercase tracking-[0.08em] text-slate-400">{label}</div>
        <div className="text-[11px] text-slate-200 mt-0.5">{value}</div>
      </div>
    </div>
  );
}
