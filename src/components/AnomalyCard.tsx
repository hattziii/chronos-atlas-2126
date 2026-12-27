import { X, Crosshair, Building2, Leaf, Database, Landmark } from 'lucide-react';
import type { AnomalyItem } from '../types/atlas';

interface AnomalyCardProps {
  anomaly: AnomalyItem;
  onClose: () => void;
  onFlyTo: (coords: [number, number]) => void;
  onOpenBloc?: (blocId: string) => void;
}

const CATEGORY_INFO = {
  engineering: { label: 'Mega-Mühendislik', color: '#38bdf8', Icon: Building2 },
  ecology: { label: 'Ekoloji & Biyosfer', color: '#10b981', Icon: Leaf },
  'science-data': { label: 'Bilim & Veri Üssü', color: '#22d3ee', Icon: Database },
  'culture-ruin': { label: 'Kültür & Harabe', color: '#f59e0b', Icon: Landmark },
  classified: { label: 'Sınıflandırılmış', color: '#f43f5e', Icon: Building2 },
};

export function AnomalyCard({ anomaly, onClose, onFlyTo, onOpenBloc }: AnomalyCardProps) {
  const meta = CATEGORY_INFO[anomaly.category];
  const Icon = meta.Icon;

  return (
    <div
      id="anomaly-detail-card"
      className="fixed bottom-[148px] left-1/2 -translate-x-1/2 z-40 w-[min(92vw,460px)] glass-modal rounded-2xl p-4 border border-slate-600/55 flex flex-col gap-2.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-[0.08em] border flex items-center gap-1"
              style={{
                color: meta.color,
                borderColor: `${meta.color}55`,
                backgroundColor: `${meta.color}18`,
              }}
            >
              <Icon className="w-3 h-3" />
              {meta.label}
            </span>
            <span className="text-[10px] font-mono-num text-slate-400">
              Kuruluş: {anomaly.builtYear}
            </span>
          </div>
          <h3 className="text-sm font-bold text-slate-100 leading-snug">{anomaly.name}</h3>
          <div className="text-[11px] text-slate-400">
            {anomaly.locationLabel} ·{' '}
            <span className="font-mono-num">
              {anomaly.coords[1].toFixed(2)}°, {anomaly.coords[0].toFixed(2)}°
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-slate-800/80 text-slate-400 hover:text-slate-100 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-slate-200 leading-relaxed">{anomaly.summary}</p>
      <p className="text-[11px] text-slate-400 leading-relaxed">{anomaly.detail}</p>

      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-700/45">
        {anomaly.metricLabel && anomaly.metricValue ? (
          <div className="text-[11px]">
            <span className="text-slate-400">{anomaly.metricLabel}: </span>
            <span className="font-mono-num font-semibold text-sky-300">
              {anomaly.metricValue}
            </span>
          </div>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-1.5 shrink-0">
          {anomaly.blocId && onOpenBloc && (
            <button
              onClick={() => onOpenBloc(anomaly.blocId!)}
              className="px-2.5 py-1 rounded-lg bg-sky-500/18 border border-sky-400/45 text-[11px] text-sky-200 hover:bg-sky-500/26 cursor-pointer"
            >
              Bölgeyi Aç
            </button>
          )}
          <button
            onClick={() => onFlyTo(anomaly.coords)}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-600/50 text-[11px] text-slate-200 hover:border-sky-400/50 flex items-center gap-1 cursor-pointer"
          >
            <Crosshair className="w-3 h-3 text-amber-400" />
            Yakınlaş
          </button>
        </div>
      </div>
    </div>
  );
}
