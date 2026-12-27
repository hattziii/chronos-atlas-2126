import { useMemo, useState } from 'react';
import { X, Network, ArrowRight, MapPin } from 'lucide-react';
import type { ButterflyCategory, ButterflyEvent, EraYear } from '../types/atlas';

interface ButterflyModalProps {
  events: ButterflyEvent[];
  currentEra: EraYear;
  onClose: () => void;
  onJumpToEvent: (ev: ButterflyEvent) => void;
}

const CAT_META: Record<ButterflyCategory, { label: string; color: string }> = {
  climate: { label: 'İklim', color: '#38bdf8' },
  tech: { label: 'Teknoloji', color: '#22d3ee' },
  geopolitics: { label: 'Jeopolitik', color: '#f59e0b' },
  megaproject: { label: 'Mega-Yapı', color: '#10b981' },
  space: { label: 'Uzay', color: '#fbbf24' },
  ecology: { label: 'Ekoloji', color: '#34d399' },
};

export function ButterflyModal({
  events,
  currentEra,
  onClose,
  onJumpToEvent,
}: ButterflyModalProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => a.yearExact - b.yearExact),
    [events]
  );

  // Compute clean causal positions on a horizontal scrollable SVG + cards canvas
  const layout = useMemo(() => {
    const colWidth = 230;
    const rowHeight = 148;
    const padX = 28;
    const padY = 34;

    const byEra = new Map<number, ButterflyEvent[]>();
    for (const ev of sortedEvents) {
      const list = byEra.get(ev.era) ?? [];
      list.push(ev);
      byEra.set(ev.era, list);
    }

    const eraList = [...byEra.keys()].sort((a, b) => a - b);
    const maxRows = Math.max(1, ...[...byEra.values()].map((l) => l.length));
    const pos = new Map<string, { x: number; y: number; w: number; h: number }>();

    eraList.forEach((era, colIdx) => {
      const group = byEra.get(era) ?? [];
      group.forEach((ev, rowIdx) => {
        const yOffset = ((maxRows - group.length) * rowHeight) / 2;
        pos.set(ev.id, {
          x: padX + colIdx * colWidth,
          y: padY + yOffset + rowIdx * rowHeight,
          w: 196,
          h: 118,
        });
      });
    });

    const width = padX * 2 + eraList.length * colWidth;
    const height = padY * 2 + maxRows * rowHeight;

    const edges: { from: string; to: string; path: string; color: string }[] = [];
    for (const ev of sortedEvents) {
      const a = pos.get(ev.id);
      if (!a) continue;
      for (const targetId of ev.triggers) {
        const b = pos.get(targetId);
        if (!b) continue;
        const x1 = a.x + a.w;
        const y1 = a.y + a.h / 2;
        const x2 = b.x;
        const y2 = b.y + b.h / 2;
        const cx = (x1 + x2) / 2;
        edges.push({
          from: ev.id,
          to: targetId,
          path: `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`,
          color: CAT_META[ev.category].color,
        });
      }
    }

    return { pos, edges, width, height, eraList };
  }, [sortedEvents]);

  const relatedSet = useMemo(() => {
    const set = new Set<string>();
    if (!hoveredId) return set;
    set.add(hoveredId);
    const target = sortedEvents.find((e) => e.id === hoveredId);
    if (target) {
      target.causedBy.forEach((id) => set.add(id));
      target.triggers.forEach((id) => set.add(id));
    }
    return set;
  }, [hoveredId, sortedEvents]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
      <div
        id="butterfly-modal"
        className="glass-modal w-full max-w-[95vw] h-[86vh] rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-700/45 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Network className="w-5 h-5 text-sky-400" />
            <div>
              <h2 className="text-sm font-bold tracking-[0.1em] text-slate-100 uppercase">
                Kelebek Etkisi — Tarihsel Neden-Sonuç Zinciri
              </h2>
              <div className="text-[11px] text-slate-400">
                Herhangi bir olayın üzerine gelip tetiklediği zinciri görün; tıklayarak haritada o yıla ve koordinata uçun.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2">
              {Object.entries(CAT_META).map(([k, v]) => (
                <span key={k} className="flex items-center gap-1 text-[10px] text-slate-300">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: v.color }}
                  />
                  {v.label}
                </span>
              ))}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800/80 text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Graph Canvas */}
        <div className="flex-1 overflow-auto p-4 relative bg-[#040812]/65">
          <div
            className="relative"
            style={{ width: layout.width, height: layout.height, minHeight: '100%' }}
          >
            {/* Era column headers */}
            {layout.eraList.map((yr, idx) => (
              <div
                key={yr}
                className={`absolute top-0 text-[11px] font-mono-num font-bold px-2 py-0.5 rounded border ${
                  yr === currentEra
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-300'
                    : 'bg-slate-900/70 border-slate-700/40 text-slate-400'
                }`}
                style={{ left: 28 + idx * 230 }}
              >
                {yr}
              </div>
            ))}

            {/* SVG Causal Edges */}
            <svg
              className="absolute inset-0 pointer-events-none"
              width={layout.width}
              height={layout.height}
            >
              {layout.edges.map((edge, idx) => {
                const isLit =
                  hoveredId !== null && (edge.from === hoveredId || edge.to === hoveredId);
                const dimmed = hoveredId !== null && !isLit;
                return (
                  <path
                    key={`${edge.from}-${edge.to}-${idx}`}
                    d={edge.path}
                    fill="none"
                    stroke={isLit ? edge.color : 'rgba(148,163,184,0.32)'}
                    strokeWidth={isLit ? 2.4 : 1.3}
                    strokeOpacity={dimmed ? 0.14 : isLit ? 0.95 : 0.6}
                    strokeDasharray={isLit ? undefined : '4 3'}
                  />
                );
              })}
            </svg>

            {/* Event Nodes */}
            {sortedEvents.map((ev) => {
              const p = layout.pos.get(ev.id)!;
              const cat = CAT_META[ev.category];
              const dimmed = hoveredId !== null && !relatedSet.has(ev.id);
              const isFocus = hoveredId === ev.id;
              return (
                <button
                  key={ev.id}
                  onMouseEnter={() => setHoveredId(ev.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => {
                    onJumpToEvent(ev);
                    onClose();
                  }}
                  style={{
                    left: p.x,
                    top: p.y,
                    width: p.w,
                    height: p.h,
                    opacity: dimmed ? 0.35 : 1,
                    borderColor: isFocus ? cat.color : undefined,
                  }}
                  className="absolute text-left rounded-xl p-2.5 bg-slate-900/90 border border-slate-700/55 hover:bg-slate-800/95 transition flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="text-[10px] font-mono-num font-bold"
                        style={{ color: cat.color }}
                      >
                        {ev.yearExact}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950/75 text-slate-300 border border-slate-700/40">
                        {cat.label}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-slate-100 leading-tight line-clamp-2">
                      {ev.title}
                    </div>
                    <div className="text-[10px] text-slate-400 leading-snug mt-1 line-clamp-2">
                      {ev.summary}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-mono-num text-slate-500 pt-1">
                    <span className="flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />
                      Etki {ev.impactScore}
                    </span>
                    <span className="flex items-center gap-0.5 text-sky-400">
                      Git <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
