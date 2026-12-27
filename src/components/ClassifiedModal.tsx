import { useEffect, useState } from 'react';
import { X, ShieldAlert, Lock, Unlock, Crosshair, MapPin } from 'lucide-react';
import type { AnomalyItem } from '../types/atlas';

interface ClassifiedModalProps {
  activeFile: AnomalyItem | null;
  allClassified: AnomalyItem[];
  discoveredIds: string[];
  onClose: () => void;
  onSelectFile: (item: AnomalyItem) => void;
  onFlyTo: (coords: [number, number]) => void;
}

const GLITCH_CHARS = '█▓▒░#@$%&*01XZΩΔΠΨΛ';

function scrambleText(target: string, progress: number): string {
  if (progress >= 1) return target;
  const revealedCount = Math.floor(target.length * progress);
  let out = target.slice(0, revealedCount);
  const tailLen = Math.min(target.length - revealedCount, 120);
  for (let i = 0; i < tailLen; i++) {
    const ch = target[revealedCount + i];
    if (ch === ' ' || ch === '\n') {
      out += ch;
    } else {
      out += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
    }
  }
  return out;
}

export function ClassifiedModal({
  activeFile,
  allClassified,
  discoveredIds,
  onClose,
  onSelectFile,
  onFlyTo,
}: ClassifiedModalProps) {
  const [decodeProgress, setDecodeProgress] = useState(0);
  const [displayReport, setDisplayReport] = useState('');

  useEffect(() => {
    if (!activeFile) return;
    setDecodeProgress(0);
    const fullText = activeFile.secretReport || activeFile.detail;
    const start = performance.now();
    const duration = 1150;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setDecodeProgress(p);
      setDisplayReport(scrambleText(fullText, p));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeFile?.id]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
      <div
        id="classified-modal"
        role="dialog"
        aria-modal="true"
        className="glass-modal classified-scanline w-full max-w-4xl max-h-[86vh] rounded-2xl overflow-hidden flex flex-col border border-rose-500/35"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-rose-500/25 bg-rose-950/20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <div>
              <h2 className="text-sm font-bold tracking-[0.14em] text-rose-200 uppercase">
                Sınıflandırılmış Kronos Arşivi
              </h2>
              <div className="text-[11px] text-slate-400 font-mono-num">
                DEŞİFRE EDİLEN DOSYA: {discoveredIds.length} / {allClassified.length}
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

        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* File index */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-700/40 overflow-y-auto p-3 flex flex-col gap-1.5 max-h-48 md:max-h-none">
            {allClassified.map((item) => {
              const unlocked = discoveredIds.includes(item.id);
              const selected = activeFile?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectFile(item)}
                  className={`w-full text-left px-3 py-2 rounded-lg border transition cursor-pointer flex items-start gap-2 ${
                    selected
                      ? 'bg-rose-500/18 border-rose-400/50 text-rose-100'
                      : unlocked
                        ? 'bg-slate-900/60 border-slate-700/45 text-slate-200 hover:border-rose-400/35'
                        : 'bg-slate-950/50 border-slate-800/60 text-slate-400 hover:border-slate-600/60'
                  }`}
                >
                  {unlocked ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-rose-400/80 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 leading-tight">
                    <div className="text-[11px] font-semibold truncate">{item.name}</div>
                    <div className="text-[10px] font-mono-num text-slate-400 truncate">
                      {item.clearanceCode || 'SINIF-Ω'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active dossier */}
          <div className="md:col-span-8 p-5 overflow-y-auto flex flex-col gap-4">
            {!activeFile ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3 text-slate-400">
                <Crosshair className="w-10 h-10 text-rose-400/60" />
                <p className="text-sm text-slate-300 font-medium">
                  Deşifre etmek için sol listeden veya haritadan bir gizli sinyal seçin.
                </p>
                <p className="text-xs max-w-md text-slate-400">
                  Dünya genelinde Mariana Çukuru’ndan Antarktika Vostok buz altı gölüne, Karadeniz dip tabakasından Ay arka yüzü rölesine kadar 10 adet gizli dosya gizlendi.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-400/40 text-[10px] font-mono-num font-bold text-rose-200 tracking-[0.08em]">
                        {activeFile.clearanceCode || 'SINIFLANDIRILMIŞ'}
                      </span>
                      <span className="text-[10px] font-mono-num text-amber-300">
                        {decodeProgress < 1
                          ? `DEŞİFRE EDİLİYOR %${Math.round(decodeProgress * 100)}`
                          : 'ERİŞİM ONAYLANDI'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-100">{activeFile.name}</h3>
                    <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5 font-mono-num">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {activeFile.locationLabel} · [{activeFile.coords[1].toFixed(2)}°,{' '}
                      {activeFile.coords[0].toFixed(2)}°]
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onFlyTo(activeFile.coords);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-600/50 hover:border-sky-400/60 text-xs text-slate-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Crosshair className="w-3.5 h-3.5 text-sky-400" />
                    Konuma Git
                  </button>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all duration-100 ${
                      decodeProgress < 1 ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${Math.round(decodeProgress * 100)}%` }}
                  />
                </div>

                {activeFile.redactedHint && (
                  <div className="p-3 rounded-lg bg-slate-900/75 border border-slate-700/45 text-xs text-amber-200/90">
                    <span className="font-mono-num text-[10px] text-amber-400 uppercase tracking-[0.08em] block mb-1">
                      Sinyal İpucu
                    </span>
                    {activeFile.redactedHint}
                  </div>
                )}

                <div className="p-4 rounded-xl bg-slate-950/80 border border-rose-500/20 text-[13px] leading-relaxed text-slate-200 whitespace-pre-line font-mono-num">
                  {displayReport}
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/40">
                    <div className="text-[10px] text-slate-400 uppercase">İlk Tespit</div>
                    <div className="text-slate-100 font-mono-num font-semibold mt-0.5">
                      {activeFile.discoveredDate || activeFile.builtYear}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/40">
                    <div className="text-[10px] text-slate-400 uppercase">
                      {activeFile.metricLabel || 'Tehlike / Gizem Düzeyi'}
                    </div>
                    <div className="text-rose-300 font-mono-num font-semibold mt-0.5">
                      {activeFile.metricValue || 'OMEGA-KRİTİK'}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
