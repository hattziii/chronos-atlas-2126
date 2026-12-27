import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { ERA_YEARS, type EraMeta, type EraYear } from '../types/atlas';

interface TimelineBarProps {
  era: EraYear;
  eraMeta: EraMeta;
  isPlaying: boolean;
  onChangeEra: (year: EraYear) => void;
  onTogglePlay: () => void;
}

export function TimelineBar({
  era,
  eraMeta,
  isPlaying,
  onChangeEra,
  onTogglePlay,
}: TimelineBarProps) {
  const currentIdx = ERA_YEARS.indexOf(era);

  const stepPrev = () => {
    if (currentIdx > 0) onChangeEra(ERA_YEARS[currentIdx - 1]);
  };
  const stepNext = () => {
    if (currentIdx < ERA_YEARS.length - 1) onChangeEra(ERA_YEARS[currentIdx + 1]);
  };

  return (
    <div
      id="chronos-timeline"
      className="fixed bottom-3 left-3 right-3 z-40 glass-panel rounded-xl px-4 py-2.5 flex flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-3">
        {/* Playback controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            id="btn-era-prev"
            onClick={stepPrev}
            disabled={currentIdx === 0}
            title="Önceki 10 Yıl (Sol Ok)"
            className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-700/40 text-slate-200 hover:border-sky-400/50 disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn-era-play"
            onClick={onTogglePlay}
            title={isPlaying ? 'Zaman akışını duraklat' : 'Zaman akışını başlat'}
            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition cursor-pointer ${
              isPlaying
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-sky-500/18 border-sky-400/45 text-sky-200 hover:bg-sky-500/25'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isPlaying ? 'Duraklat' : 'Oynat'}</span>
          </button>
          <button
            id="btn-era-next"
            onClick={stepNext}
            disabled={currentIdx === ERA_YEARS.length - 1}
            title="Sonraki 10 Yıl (Sağ Ok)"
            className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-700/40 text-slate-200 hover:border-sky-400/50 disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Era headline */}
        <div className="min-w-0 flex-1 flex items-center gap-2.5">
          <span className="font-mono-num text-base font-bold text-sky-400 shrink-0">
            {era}
          </span>
          <div className="min-w-0 leading-tight">
            <div className="text-[11px] font-semibold tracking-[0.06em] text-slate-100 truncate">
              {eraMeta.codename}
            </div>
            <div className="text-[10px] text-slate-400 truncate hidden sm:block">
              {eraMeta.subtitle}
            </div>
          </div>
        </div>

        {/* Sea & clean energy quick badge */}
        <div className="hidden md:flex items-center gap-2 shrink-0 text-[10px] font-mono-num">
          <span className="px-2 py-0.5 rounded bg-sky-500/12 border border-sky-400/25 text-sky-300">
            +{eraMeta.seaLevelRiseM.toFixed(1)}m Deniz
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/12 border border-emerald-400/25 text-emerald-300">
            %{eraMeta.cleanEnergyPct} Temiz
          </span>
        </div>
      </div>

      {/* 11-Stop Decade Scrubber */}
      <div className="relative flex items-center justify-between gap-1 pt-0.5">
        <div className="absolute left-2 right-2 top-[9px] h-[2px] bg-slate-700/60 rounded-full pointer-events-none" />
        <div
          className="absolute left-2 top-[9px] h-[2px] bg-sky-400 rounded-full pointer-events-none transition-all duration-300"
          style={{
            width: `calc(${(currentIdx / (ERA_YEARS.length - 1)) * 100}% - ${(currentIdx / (ERA_YEARS.length - 1)) * 16}px)`,
          }}
        />
        {ERA_YEARS.map((y) => {
          const active = y === era;
          const passed = y < era;
          return (
            <button
              key={y}
              id={`btn-era-${y}`}
              onClick={() => onChangeEra(y)}
              className="relative z-10 flex flex-col items-center gap-1 group cursor-pointer px-1"
            >
              <span
                className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                  active
                    ? 'bg-sky-400 border-sky-100 scale-125 shadow-[0_0_12px_rgba(56,189,248,0.75)]'
                    : passed
                      ? 'bg-sky-500/70 border-sky-300/60 group-hover:scale-110'
                      : 'bg-slate-900 border-slate-500/70 group-hover:border-sky-400/70 group-hover:scale-110'
                }`}
              />
              <span
                className={`text-[10px] font-mono-num transition ${
                  active
                    ? 'text-sky-300 font-bold'
                    : passed
                      ? 'text-slate-300'
                      : 'text-slate-500 group-hover:text-slate-300'
                }`}
              >
                {y}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
