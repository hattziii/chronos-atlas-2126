import { useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
  Film,
} from 'lucide-react';
import type { EraYear } from '../types/atlas';

export interface TourStop {
  id: string;
  era: EraYear;
  title: string;
  locationLabel: string;
  caption: string;
  coords: [number, number];
  zoom: number;
  pitch: number;
  bearing: number;
  blocId?: string;
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'tour-istanbul',
    era: 2046,
    title: 'İstanbul ve Ege-Anadolu Uyanışı',
    locationLabel: 'Marmara — Ege Koridoru',
    caption:
      '2040’larda su ve enerji koridorları eski rekabeti bitirdi. İstanbul, İzmir ve Atina 40 dakikalık vakum tüpüyle tek bir mega-ekosisteme dönüştü; 2066’da ise Karadeniz’in oksijensiz dibi insanlığın yedek hafızasını saklayacak.',
    coords: [28.97, 40.9],
    zoom: 4.5,
    pitch: 42,
    bearing: -15,
    blocId: 'ege-anadolu-tekno',
  },
  {
    id: 'tour-usa',
    era: 2046,
    title: 'Dörde Bölünen Amerika',
    locationLabel: 'Kuzey Amerika · 2042 Ayrışması',
    caption:
      'Yapay zeka egemenliği ve eyalet vergi krizi sonrası ABD barışçıl biçimde dört cumhuriyete ayrıldı: algoritmik Pasifik-Kaskadya, füzyon üssü Teksas-Körfez, Sıfır-AI kasabalarıyla Heartland ve kanal şehirli Atlantik Federasyonu.',
    coords: [-98.5, 38.5],
    zoom: 2.9,
    pitch: 28,
    bearing: 8,
    blocId: 'teksas-korfez-fuzyon',
  },
  {
    id: 'tour-siberia',
    era: 2056,
    title: '60° Doğu Ural Hattı ve Sibirya',
    locationLabel: 'Sibirya Serbest Kaynak Cumhuriyeti',
    caption:
      'Rusya 2044’te Ural dağları boyunca ikiye ayrıldı. Erimeye başlayan permafrost Sibirya’yı dünyanın en verimli buğday ovasına dönüştürdü; Baykal havzası 80 milyon iklim göçmeninin yeni vatanına hazırlanıyor.',
    coords: [89.0, 58.0],
    zoom: 2.8,
    pitch: 32,
    bearing: -12,
    blocId: 'sibirya-serbest-kaynak',
  },
  {
    id: 'tour-gibraltar',
    era: 2066,
    title: 'Cebelitarık Barajı ve Sualtı Venedik',
    locationLabel: 'Akdeniz Havzası · +1.48m Deniz',
    caption:
      'Cebelitarık’a indirilen dev hidro-baraj Akdeniz’in seviyesini sabitlerken Avrupa ve Kuzey Afrika elektriğinin üçte birini üretiyor. Dışarıda kalan Venedik ise artık tamamen cam kubbeler altındaki bir dalgıç kenti.',
    coords: [2.5, 40.5],
    zoom: 3.7,
    pitch: 36,
    bearing: 14,
    blocId: 'avrupa-sivil-enerji',
  },
  {
    id: 'tour-doggerland',
    era: 2076,
    title: 'Yeni Doggerland ve Buzsuz Nuuk',
    locationLabel: 'Kuzey Denizi — Boreal Arktik',
    caption:
      'İnsanlık ilk kez okyanustan yeni bir ülke çıkardı: İngiltere, Hollanda ve Danimarka arasında kurutulan Yeni Doggerland 6 milyonluk teknoloji adası oldu. Kuzeyde ise buzsuz Grönland başkenti Nuuk, küresel finansı devraldı.',
    coords: [2.0, 57.5],
    zoom: 3.6,
    pitch: 40,
    bearing: -10,
    blocId: 'yeni-doggerland',
  },
  {
    id: 'tour-kilimanjaro',
    era: 2076,
    title: 'Sahra Helios ve Kilimanjaro Asansörü',
    locationLabel: 'Doğu Afrika Biyo-Federasyonu',
    caption:
      'Yüzyılın en büyük yükselişi Afrika’da yaşandı. Sahra güneşi Avrupa’yı aydınlatırken, Ekvator’daki Kilimanjaro’dan uzaya uzanan karbon nanotüp asansör Dünya dışı ticareti Nairobi borsasına taşıdı.',
    coords: [36.8, -1.8],
    zoom: 3.9,
    pitch: 46,
    bearing: 20,
    blocId: 'dogu-afrika-biyo',
  },
  {
    id: 'tour-pelagia',
    era: 2086,
    title: 'Göç Eden Ülke: Pelagia',
    locationLabel: 'Orta Pasifik · Hawaii Güneyi',
    caption:
      'Maldivler, Tuvalu ve Kiribati sular altında kalınca birleşip okyanusta yelken ve nükleer itkiyle yer değiştiren altıgen adalara dönüştü. Pelagia, tayfunlardan kaçarak Hawaii güneyinden Güney Amerika’ya süzülüyor.',
    coords: [-156.0, 14.5],
    zoom: 3.6,
    pitch: 34,
    bearing: -20,
    blocId: 'pelagia-yuzen-cumhuriyeti',
  },
  {
    id: 'tour-eyre',
    era: 2086,
    title: 'Çölün Kalbinde Bir Deniz: Eyre',
    locationLabel: 'Avustralya · Outback Otonomisi',
    caption:
      'Güneş enerjili dev pompalar Güney Okyanusu’ndan Avustralya’nın kurak merkezine su taşıdı ve Eyre Yapay İç Denizi doğdu. Çin de aynı on yılda 110° Doğu hattından Kuantum ve Tibet Biyo-Rezerv kutuplarına ayrıldı.',
    coords: [136.5, -27.5],
    zoom: 3.6,
    pitch: 38,
    bearing: 12,
    blocId: 'outback-ic-deniz-otonomisi',
  },
  {
    id: 'tour-verdea',
    era: 2096,
    title: 'Verdea: İnsan Yasaklı Egemen Orman',
    locationLabel: 'Amazon Biyosfer Cumhuriyeti',
    caption:
      'Brezilya, Peru ve Kolombiya’nın ortak yasasıyla Amazon’un çekirdeği hukuken insansız egemen bir biyolojik devlet ilan edildi. Milyonlarca biyo-dron ve yapay zeka gezegenin oksijen akciğerini koruyor.',
    coords: [-62.0, -3.5],
    zoom: 3.5,
    pitch: 30,
    bearing: -15,
    blocId: 'verdea-amazon-biyosferi',
  },
  {
    id: 'tour-antarctica',
    era: 2126,
    title: '2126: Antarktika Arşivi ve Ötesi',
    locationLabel: 'Antarktika Bilim Cumhuriyeti',
    caption:
      'Yüz yılın sonunda deniz +2,8 metrede sabitlendi. Antarktika’daki 40 üs insanlığın DNA tohum kasasını koruyan tarafsız bir cumhuriyet oldu. Yukarıda ise Ay, Mars, Venüs, Sıla-L5 ve Europa’da 1,23 milyon insan yaşıyor.',
    coords: [106.8, -73.0],
    zoom: 2.3,
    pitch: 24,
    bearing: 0,
    blocId: 'antarktika-bilim-cumhuriyeti',
  },
];

interface CinematicTourProps {
  active: boolean;
  stopIndex: number;
  paused: boolean;
  onNext: () => void;
  onPrev: () => void;
  onTogglePause: () => void;
  onExit: () => void;
}

export function CinematicTour({
  active,
  stopIndex,
  paused,
  onNext,
  onPrev,
  onTogglePause,
  onExit,
}: CinematicTourProps) {
  useEffect(() => {
    if (!active || paused) return;
    const timer = window.setTimeout(() => {
      onNext();
    }, 8500);
    return () => window.clearTimeout(timer);
  }, [active, paused, stopIndex, onNext]);

  if (!active) return null;
  const stop = TOUR_STOPS[stopIndex % TOUR_STOPS.length];

  return (
    <div
      id="cinematic-tour-bar"
      className="fixed bottom-[122px] left-1/2 -translate-x-1/2 z-40 w-[min(92vw,760px)] glass-modal rounded-2xl px-5 py-3.5 border border-sky-400/35"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[10px] font-mono-num tracking-[0.12em] uppercase text-sky-400 mb-1">
            <Film className="w-3.5 h-3.5" />
            <span>
              Belgesel Turu · Bölüm {stopIndex + 1}/{TOUR_STOPS.length}
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-300">{stop.era}</span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 hidden sm:inline">{stop.locationLabel}</span>
          </div>
          <h3 className="text-sm font-bold text-slate-100">{stop.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed mt-1">{stop.caption}</p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onPrev}
            title="Önceki Bölüm"
            className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-700/50 text-slate-200 hover:border-sky-400/50 cursor-pointer"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onTogglePause}
            title={paused ? 'Devam Et' : 'Duraklat'}
            className="p-1.5 rounded-lg bg-sky-500/20 border border-sky-400/50 text-sky-200 cursor-pointer"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onNext}
            title="Sonraki Bölüm"
            className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-700/50 text-slate-200 hover:border-sky-400/50 cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn-exit-tour"
            onClick={onExit}
            title="Belgesel Turunu Kapat"
            className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-400/40 text-rose-200 hover:bg-rose-500/25 cursor-pointer ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chapter progress dots */}
      <div className="flex items-center gap-1.5 mt-3">
        {TOUR_STOPS.map((s, idx) => (
          <div
            key={s.id}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              idx === stopIndex
                ? 'bg-sky-400'
                : idx < stopIndex
                  ? 'bg-sky-500/45'
                  : 'bg-slate-700/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
