import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Globe, MapPin, ShieldAlert, Orbit, CornerDownLeft } from 'lucide-react';

export interface SearchEntry {
  id: string;
  kind: 'country' | 'bloc' | 'anomaly' | 'classified' | 'offworld';
  title: string;
  subtitle: string;
  keywords: string;
  coords?: [number, number];
  blocId?: string;
  countryNameTr?: string;
  anomalyId?: string;
  colonyId?: string;
}

interface SearchPaletteProps {
  entries: SearchEntry[];
  onSelect: (entry: SearchEntry) => void;
  onClose: () => void;
}

export function SearchPalette({ entries, onSelect, onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return entries.slice(0, 28);
    return entries
      .filter(
        (e) =>
          e.title.toLocaleLowerCase('tr-TR').includes(q) ||
          e.subtitle.toLocaleLowerCase('tr-TR').includes(q) ||
          e.keywords.toLocaleLowerCase('tr-TR').includes(q)
      )
      .slice(0, 36);
  }, [entries, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      onSelect(filtered[activeIdx]);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] bg-slate-950/72 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        id="search-palette-modal"
        className="glass-modal w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col border border-slate-600/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-slate-700/45 flex items-center gap-3">
          <Search className="w-4 h-4 text-sky-400 shrink-0" />
          <input
            ref={inputRef}
            id="search-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="2026 ülkesi (Türkiye, Brezilya, Kenya), blok (Pelagia, Doggerland) veya anomali ara..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto p-2 flex flex-col gap-0.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              “{query}” için eşleşen ülke, blok veya anomali bulunamadı.
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={entry.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect(entry);
                    onClose();
                  }}
                  className={`w-full px-3 py-2 rounded-lg text-left flex items-center justify-between gap-3 transition cursor-pointer ${
                    active
                      ? 'bg-sky-500/18 border border-sky-400/40'
                      : 'border border-transparent hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <KindIcon kind={entry.kind} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-100 truncate">
                        {entry.title}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {entry.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[9px] font-mono-num uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/50 text-slate-400">
                      {kindLabel(entry.kind)}
                    </span>
                    {active && <CornerDownLeft className="w-3 h-3 text-sky-400" />}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function KindIcon({ kind }: { kind: SearchEntry['kind'] }) {
  switch (kind) {
    case 'bloc':
      return <Globe className="w-4 h-4 text-sky-400 shrink-0" />;
    case 'country':
      return <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />;
    case 'anomaly':
      return <MapPin className="w-4 h-4 text-amber-400 shrink-0" />;
    case 'classified':
      return <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />;
    case 'offworld':
      return <Orbit className="w-4 h-4 text-amber-300 shrink-0" />;
  }
}

function kindLabel(kind: SearchEntry['kind']): string {
  switch (kind) {
    case 'bloc':
      return 'Blok';
    case 'country':
      return 'Ülke';
    case 'anomaly':
      return 'Yapı';
    case 'classified':
      return 'Gizli';
    case 'offworld':
      return 'Koloni';
  }
}
