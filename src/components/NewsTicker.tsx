import { Radio } from 'lucide-react';
import type { EraMeta, EraNewsHeadline } from '../types/atlas';

interface NewsTickerProps {
  eraMeta: EraMeta;
  onSelectHeadline: (item: EraNewsHeadline) => void;
}

export function NewsTicker({ eraMeta, onSelectHeadline }: NewsTickerProps) {
  const items = [...eraMeta.newsHeadlines, ...eraMeta.newsHeadlines];

  return (
    <div
      id="chronos-news-ticker"
      className="fixed bottom-[102px] left-3 right-3 z-30 glass-panel rounded-lg h-7 flex items-center overflow-hidden"
    >
      <div className="relative z-10 shrink-0 h-full px-2.5 bg-[#121622] border-r border-amber-400/30 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] text-amber-300">
        <Radio className="w-3 h-3" />
        <span className="hidden sm:inline">KRONOS HABER</span>
        <span className="font-mono-num text-amber-200">{eraMeta.year}</span>
      </div>
      <div className="relative flex-1 min-w-0 overflow-hidden h-full flex items-center">
        <div className="kronos-ticker-track items-center gap-8 pl-4">
          {items.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              onClick={() => onSelectHeadline(item)}
              className="flex items-center gap-2 text-[11px] text-slate-300 hover:text-sky-300 transition whitespace-nowrap cursor-pointer"
              title="Habere uç ve ilgili bölgeyi aç"
            >
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono-num font-semibold bg-slate-800/90 border border-slate-600/40 text-sky-300">
                {item.tag}
              </span>
              <span>{item.headline}</span>
              <span className="text-slate-600 pl-3">◆</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
