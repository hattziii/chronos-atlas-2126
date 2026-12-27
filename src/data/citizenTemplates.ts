import type {
  CitizenProfile,
  ClimateStatus,
  ContinentId,
  EraYear,
  ResolvedBlocSnapshot,
} from '../types/atlas';

function createPrng(seed?: number): () => number {
  if (seed === undefined || Number.isNaN(seed)) {
    return () => Math.random();
  }
  let state = (seed >>> 0) || 0x9e3779b9;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function randInt(min: number, max: number, rng: () => number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

interface NamePool {
  first: string[];
  last: string[];
}

const EURASIA_SUBPOOLS: Record<string, NamePool> = {
  turkishAegean: {
    first: ['Defne', 'Kerem', 'İdil', 'Ege', 'Bora', 'Zeynep', 'Nehir', 'Arda', 'Eleni', 'Nikos', 'Alya', 'Tuğra', 'Mina', 'Derya'],
    last: ['Yılmaz', 'Karahan', 'Demirel', 'Öztürk', 'Acar', 'Papadakis', 'Kalkan', 'Aksoy', 'Çetin', 'Aydemir'],
  },
  european: {
    first: ['Lukas', 'Freya', 'Mila', 'Hugo', 'Soren', 'Clara', 'Nora', 'Jules', 'Bram', 'Klara', 'Henrik', 'Aina', 'Liam', 'Maeve'],
    last: ['Lindqvist', 'Vermeer', 'Bauer', 'Moreau', 'Jensen', 'Soler', 'O’Connor', 'Richter', 'Vogel', 'Halen'],
  },
  slavic: {
    first: ['Anya', 'Darya', 'Maksim', 'Mikhail', 'Svetlana', 'Timur', 'Kseniya', 'Yuri', 'Olya', 'Kirill'],
    last: ['Volkov', 'Morozova', 'Orlov', 'Sokolova', 'Kuznetsov', 'Novik', 'Belov', 'Lebedeva'],
  },
  arabPersian: {
    first: ['Tariq', 'Layla', 'Yasmin', 'Zayd', 'Nour', 'Farid', 'Soraia', 'Kian', 'Darius', 'Rania', 'Samir', 'Shirin'],
    last: ['Al-Mansoor', 'Haddad', 'Farhadi', 'Rostami', 'Al-Harbi', 'Kasravi', 'Nasser', 'Shirazi'],
  },
  centralAsian: {
    first: ['Amina', 'Altan', 'Aydin', 'Bekzat', 'Dilnaz', 'Timurlenk', 'Jibek', 'Ruslan', 'Aysulu', 'Kadir'],
    last: ['Nurmagambet', 'Sadykov', 'Turanov', 'Bekmurat', 'Aytmat', 'Karimov', 'Kasenova'],
  },
};

const NAME_POOLS: Record<ContinentId, NamePool> = {
  'eurasia-mena': {
    first: [
      ...EURASIA_SUBPOOLS.turkishAegean.first,
      ...EURASIA_SUBPOOLS.european.first,
      ...EURASIA_SUBPOOLS.slavic.first,
      ...EURASIA_SUBPOOLS.arabPersian.first,
      ...EURASIA_SUBPOOLS.centralAsian.first,
    ],
    last: [
      ...EURASIA_SUBPOOLS.turkishAegean.last,
      ...EURASIA_SUBPOOLS.european.last,
      ...EURASIA_SUBPOOLS.slavic.last,
      ...EURASIA_SUBPOOLS.arabPersian.last,
      ...EURASIA_SUBPOOLS.centralAsian.last,
    ],
  },
  'asia-pacific': {
    first: ['Haruto', 'Mei', 'Sora', 'Jisoo', 'Minjun', 'Aarav', 'Ananya', 'Kavya', 'Bima', 'Sari', 'Aroha', 'Tane', 'Linh', 'Ravi', 'Yuki', 'Wei'],
    last: ['Sato', 'Chen', 'Kim', 'Park', 'Lin', 'Rao', 'Nair', 'Pratama', 'Wijaya', 'Nguyen', 'Tan', 'Subramanian', 'Patel', 'Takahashi'],
  },
  'africa-antarctica': {
    first: ['Amara', 'Kofi', 'Zola', 'Jabari', 'Tunde', 'Nia', 'Adewale', 'Imani', 'Kwame', 'Sipho', 'Lala', 'Sadio', 'Mireille', 'Bjorn', 'Elena'],
    last: ['Okafor', 'Mensah', 'Kamau', 'Diallo', 'Ndiaye', 'Khumalo', 'Moyo', 'Rakoto', 'Adeyemi', 'Mwangi', 'Dlamini', 'Bekele'],
  },
  americas: {
    first: ['Mateo', 'Valentina', 'Maya', 'Diego', 'Camila', 'Ezra', 'Noah', 'Lucia', 'Rafael', 'Sofia', 'Wyatt', 'Juniper', 'Thiago', 'Itzel', 'Ximena'],
    last: ['Reyes', 'Silva', 'Montoya', 'Bennett', 'Holloway', 'Quispe', 'Almeida', 'Herrera', 'Morales', 'Brooks', 'Cardenas', 'Mendes'],
  },
  'oceanic-synthetic': {
    first: ['Moana', 'Koa', 'Talia', 'Aukai', 'Lani', 'Marama', 'Niko', 'Kiran', 'Eren', 'Tessa', 'Rami', 'Sela', 'Hina', 'Viliami'],
    last: ['Tevita', 'Taufa', 'Mahuta', 'Kalani', 'Manu', 'Fale', 'Pula', 'Sione', 'Vaea', 'Solomona', 'Kavea'],
  },
};

function selectNamePool(bloc: ResolvedBlocSnapshot, countryOrigin: string): NamePool {
  if (bloc.continent !== 'eurasia-mena') {
    return NAME_POOLS[bloc.continent];
  }
  const key = `${bloc.blocId} ${countryOrigin}`.toLowerCase();
  if (/ege|anadolu|türk|turk|yunan|greece|istanbul|izmir|atina|kıbrıs|cyprus/.test(key)) {
    return EURASIA_SUBPOOLS.turkishAegean;
  }
  if (/moskova|rus|belarus|ukray|sibirya|volga|siberia|ukraine/.test(key)) {
    return EURASIA_SUBPOOLS.slavic;
  }
  if (/hicaz|basra|kızıldeniz|arab|suudi|katar|emirlik|dubai|doha|mısır|egypt|levant|zagros|iran/.test(key)) {
    return EURASIA_SUBPOOLS.arabPersian;
  }
  if (/turan|kazak|özbek|kırgız|türkmen|azer|baykonur|hazar/.test(key)) {
    return EURASIA_SUBPOOLS.centralAsian;
  }
  if (/avrupa|dogger|boreal|kelt|pirene|isveç|norveç|fransa|almanya|italya|ingiltere|hollanda|nuuk|grönland/.test(key)) {
    return EURASIA_SUBPOOLS.european;
  }
  return NAME_POOLS['eurasia-mena'];
}

interface ProfessionEntry {
  title: string;
  minEra: EraYear;
  note: string;
}

const PROFESSIONS: ProfessionEntry[] = [
  { title: 'Biyo-Dron Çobanı', minEra: 2046, note: 'Otonom tozlaştırıcı ve orman izleme sürülerinin saha koordinasyonunu yönetir.' },
  { title: 'Derin Deniz Veri Dalgıcı', minEra: 2056, note: 'Oksijensiz abisal kuvars arşiv kasetlerinin basınç altı bakımını üstlenir.' },
  { title: 'Hafıza Restoratörü', minEra: 2036, note: '2034–2038 veri fırtınasından kalan bozuk aile ve kültür kayıtlarını onarır.' },
  { title: 'Yörünge Kargo Pilotu', minEra: 2056, note: 'Dünya limanları ile Selene-1 ve Sıla-L5 arasında yük transfer uçuşları yapar.' },
  { title: 'Mercan Beton Mimarı', minEra: 2046, note: 'Elektrikle kireç üreten canlı resif duvarları ve amfibi ev iskeleleri tasarlar.' },
  { title: 'Kuantum Su Hakemi', minEra: 2066, note: 'Paylaşımlı havzalarda şeffaf algoritmik su tahsislerinin yerel denetimini yürütür.' },
  { title: 'Cam Harabeler Arkeoloğu', minEra: 2056, note: 'Terk edilen eski kıyı ve çöl gökdelenlerinden kültürel obje ve malzeme kurtarır.' },
  { title: 'Permafrost Toprak Ekolojisti', minEra: 2036, note: 'Çözülen kuzey topraklarında metan sızıntısını ölçüp yeni buğday türlerini dengeler.' },
  { title: 'Sıfır-AI Zanaat Ustası', minEra: 2046, note: 'Algoritmasız ahşap, seramik ve mekanik saat üretimiyle insan imzalı eserler çıkarır.' },
  { title: 'Güneş Yelkeni Mühendisi', minEra: 2056, note: 'Göçebe yüzen şehirler ve karbon yakalama filolarının rüzgar-foton yelkenlerini kalibre eder.' },
  { title: 'Aeroponik Hasat Şefi', minEra: 2026, note: 'Dikey cam kulelerde %94 su tasarruflu gıda ve alg protein menüleri geliştirir.' },
  { title: 'Kentsel Gölgelendirme Tasarımcısı', minEra: 2026, note: 'Isı adalarını kıran pasif rüzgar bacaları ve yansıtıcı kumaş kanopiler kurar.' },
  { title: 'Fotonik Ağ Teknisyeni', minEra: 2046, note: 'Sıfır-dinleme lazer fiber rölelerinin dalga kılavuzlarını ayarlar.' },
  { title: 'Longevity Mikrobiyom Uzmanı', minEra: 2066, note: '110 yaş üstü vatandaşların hücresel yenilenme kürlerini kişiselleştirir.' },
  { title: 'Vakum Tüpü Ray Denetçisi', minEra: 2056, note: '1.100 km/s hızla akan kıtalararası maglev kapsüllerinin sismik hizasını izler.' },
  { title: 'İklim Göçü Uyum Arabulucusu', minEra: 2036, note: 'Yeni yerleşen toplulukların konut, dil ve enerji kotası entegrasyonunu kolaylaştırır.' },
  { title: 'Biyo-Bilgisayar Protein Bahçıvanı', minEra: 2086, note: 'Canlı sinir ağlarını besleyen şeker-enzim çözeltilerini günlük olarak dengeler.' },
  { title: 'Yüzen Okul Öğretmeni', minEra: 2046, note: 'Gelgitle yer değiştiren modüler sınıf adalarında hibrit tarih ve ekoloji dersleri verir.' },
  { title: 'Okyanus Tuz Hasatçısı', minEra: 2036, note: 'Arıtma tesislerinden kalan mineralleri yapı tuğlası ve batarya hammaddesine dönüştürür.' },
  { title: 'Asteroit Sigorta Aktüeri', minEra: 2066, note: 'Yörünge asansörü ve Ay-Mars arası tedarik zinciri risklerini hesaplar.' },
  { title: 'Rüzgar Türbini Akustik Uzmanı', minEra: 2026, note: 'Kıyı türbinlerinin göçmen kuşlar ve deniz memelileri için sessiz çalışmasını sağlar.' },
  { title: 'Dijital Devlet Arşivcisi', minEra: 2026, note: 'Yükselen denizlerle risk altındaki kültürlerin sözlü tarih ve hukuk metinlerini yedekler.' },
  { title: 'Şehir Ormanı Kanopi Rehberi', minEra: 2026, note: 'Ağaç üstü yürüyüş ağlarında çocuklara ve turistlere ekoloji eğitimleri düzenler.' },
  { title: 'Füzyon Plazma Operatörü', minEra: 2046, note: 'Kompakt şehir reaktörlerinde manyetik denge ve ısı geri kazanım vardiyası tutar.' },
  { title: 'Organoid-Çip Etik Denetçisi', minEra: 2086, note: 'Biyolojik işlemcilerin bilinç sınırı ve insan hakları uyumluluğunu test eder.' },
  { title: 'Kutup Tohum Koruyucusu', minEra: 2076, note: 'Dondurulmuş genetik arşivlerdeki canlılık oranlarını yıllık mikro-testlerle doğrular.' },
];

const CLIMATE_WINDOW_VIEWS: Record<ClimateStatus, string[]> = {
  stable: [
    'Mavi-gri gökyüzü altında sessiz elektrikli tramvaylar, çatı güneş kanopileri ve ince bir yağmurdan ıslanmış yeşil avlular.',
    'Uzak tepelerde dönen beyaz rüzgar kanatları ve balkon saksılarından sarkan otomatik sulamalı fesleğenler.',
  ],
  warming: [
    'Öğleden sonra 43°C’ye çıkan sıcak dalgasına karşı çekilmiş beyaz serinletme tenteleri ve buharlı soğutma meydanları.',
    'Güneş panelleriyle gölgelenmiş dar sokaklar, su fıskiyesi etrafında akşam serinliğini bekleyen komşular.',
  ],
  'submerged-risk': [
    'Pencerenin üç metre altında tuzlu su kanallarında sessizce süzülen güneş feribotları ve eski taş cephelerdeki gelgit çizgileri.',
    'Uzakta parlayan şeffaf dalga seti, önünde yüzen istiridye bahçeleri ve güneş batarken suya yansıyan asma yürüyüş köprüleri.',
  ],
  'glass-desert': [
    'Yeraltı avlusunun kalın yansıtıcı ışık tünellerinden süzülen yumuşak gün ışığı ve 90 metre yukarıdaki fırtınalı ufku gösteren canlı ekran.',
    'Çöl kumunun ötesinde parlayan terk edilmiş cam kulelerin silueti ve serin 22°C kubbe duvarında yetiştirilen turunçgil ağaçları.',
  ],
  greening: [
    'Bir zamanlar kurak ya da donmuş olan arazide sıra sıra uzanan yeni buğday terasları ve uçuk yeşil sulama kanalları.',
    'Ufuk çizgisinde güneş kuleleriyle yan yana yükselmiş genç akasya ve çam ormanı şeritleri.',
  ],
  'polar-thaw': [
    'Buzsuz koyda geceyarısı güneşinin aydınlattığı sessiz hidrojen kargo gemileri ve jeotermal buhar tüten liman kubbeleri.',
    'Koyu bazalt fiyortlara yaslanmış renkli aerogel evler ve gökyüzünde hafifçe dalgalanan yeşil kutup ışıkları.',
  ],
  'engineered-haven': [
    'Ufukta kilitlenen titanyum bent kapıları, camdan tüp trenlerin aktığı parlak altıgen adalar ve kusursuz düzenli yapay lagün.',
    'İki katlı sualtı kemerlerinin üzerinden geçen sessiz deniz podları ve akşam ışığında mavi parlayan biyo-beton kuleler.',
  ],
  'biosphere-shield': [
    'Pencereden birkaç metre ötede sisli yağmur ormanı kanopisi ve yaprakların arasında hiç ses çıkarmadan süzülen kuş-formlu bir biyo-dron.',
    'Zemin katta yürüyen yaban hayatına saygılı yüksek bambu köprüler ve geceleri hafif biyolüminesan parlayan ağaç gövdeleri.',
  ],
};

const DINNERS_BY_ERA: Record<'early' | 'mid' | 'late', string[]> = {
  early: [
    'Fırınlanmış sebze tabağı, zeytinyağlı mercimek ve yerel seradan taze roka salatası.',
    'Baharatlı nohut yahnisi, ekşi mayalı tam tahıl ekmeği ve buzlu nane çayı.',
    'Izgara balık, közlenmiş patlıcan ve yerel kooperatiften taze mevsim meyvesi.',
    'Kremalı mantar eriştesi, kavrulmuş fındık ve taze sıkılmış turunçgil suyu.',
  ],
  mid: [
    'Dikey seradan hasat edilmiş çıtır alg cipsli kase, fermente tofu ve susamlı biber sosu.',
    'Tuz dirençli kırmızı pirinç pilavı, mikro-protein köftesi ve közlenmiş deniz börülcesi.',
    'Sera domatesli soğuk çorba, böcek-unsuz yüksek proteinli erişte ve mürver şerbeti.',
    'Buharda pişirilmiş kök sebze, mercimek ezmesi ve güneş fırınında çıtır yassı ekmek.',
  ],
  late: [
    'Hücresel kültürden yetiştirilmiş limonlu deniz levreği, biyo-çeşitli alg salatası ve Sıla-L5 çayından demlenmiş sıcak infüzyon.',
    '100% kapalı döngü çiftliğinden tatlı patates gnocchi, trüf aromalı mantar ve mavi spirulina sos.',
    'Geleneksel tarifle saklanan "İnsan İmzalı" zeytinyağında közlenmiş enginar ve soğuk üzüm özü.',
    'Yüzen bahçelerden toplanmış taze pirinç, deniz kestanesi esanslı etsiz ramen ve narenciye jelatı.',
  ],
};

const DILEMMAS: { minEra: EraYear; text: string }[] = [
  { minEra: 2026, text: 'Yeni güneş-batarya kooperatifine mi katılmalı yoksa iş yerinin taşınacağı kuzey şehrine mi yerleşmeli?' },
  { minEra: 2026, text: 'İşten arta kalan zamanı kişisel yapay zeka asistanını eğitmeye mi yoksa sokak bahçesi çalışmasına mı ayırmalı?' },
  { minEra: 2036, text: 'Bozulan aile fotoğraf arşivini bulut şirketinden mi kurtarmalı yoksa yerel kuvars diske mi yazdırmalı?' },
  { minEra: 2046, text: 'Yapay zeka destekli konut kredisiyle şehir içinde mi kalmalı yoksa "Sıfır-AI" zanaat kooperatifine mi yazılmalı?' },
  { minEra: 2056, text: 'Çocukların eğitimi için sabit kara okulunu mu yoksa göçebe Pelagia değişim dönemini mi tercih etmeli?' },
  { minEra: 2056, text: 'Eski kıyıdaki hatıra evine sualtı dalışı izni mi almalı yoksa gelecek kuşak için tamamen doğaya mı bırakmalı?' },
  { minEra: 2066, text: 'Aylık kişisel su ve karbon kotasının fazlasını yerel sanatçıya mı bağışlamalı yoksa yörünge bileti fonuna mı aktarmalı?' },
  { minEra: 2076, text: 'Yeni longevity kürünü kabul edip 120 yıllık çalışma-öğrenme planına mı geçmeli yoksa doğal ritmi mi seçmeli?' },
  { minEra: 2086, text: 'Biyolojik işlemciye hafif bir bellek köprüsü taktırmak mı yoksa tamamen biyolojik hafızada kalmak mı daha doğru?' },
  { minEra: 2096, text: 'Ailenin gençleri Sıla-L5 O’Neill Silindiri’ne göçüyor; Dünya’daki köklere sadık mı kalmalı yoksa yörünge vizesi mi almalı?' },
  { minEra: 2106, text: 'Ares-Prime Mars vatandaşlık oylamasında bağımsızlıktan yana mı yoksa Dünya-Mars çift paktından yana mı oy vermeli?' },
  { minEra: 2116, text: 'Europa-Derin’den gelen biyo-imza raporundan sonra derin uzay keşif fonuna ek katkı mı yoksa okyanus onarımına öncelik mi verilmeli?' },
];

function getAgeRange(era: EraYear): [number, number] {
  if (era <= 2036) return [19, 74];
  if (era <= 2056) return [20, 86];
  if (era <= 2076) return [22, 98];
  if (era <= 2096) return [23, 108];
  return [24, 118];
}

function getEraBucket(era: EraYear): 'early' | 'mid' | 'late' {
  if (era <= 2046) return 'early';
  if (era <= 2086) return 'mid';
  return 'late';
}

function formatIncome(
  bloc: ResolvedBlocSnapshot,
  era: EraYear,
  rng: () => number
): string {
  const gdpMonthlyK = Math.max(0.8, bloc.metrics.gdpPerCapitaK / 12);
  const variance = 0.65 + rng() * 0.9;
  const raw = Math.round(gdpMonthlyK * 1000 * variance);
  const rounded = Math.max(450, Math.round(raw / 50) * 50);
  const formatted = rounded.toLocaleString('tr-TR');
  const currency = bloc.currency?.trim() || 'Evrensel Kredi';

  if (era >= 2096 && bloc.metrics.aiGovernance >= 70) {
    return `${formatted} ${currency} / ay + Temel Enerji Hakkı`;
  }
  if (era >= 2066) {
    return `${formatted} ${currency} / ay`;
  }
  return `${formatted} ${currency} / ay (eşdeğer)`;
}

export function generateCitizen(
  bloc: ResolvedBlocSnapshot,
  era: EraYear,
  countryOrigin: string,
  seed?: number
): CitizenProfile {
  const rng = createPrng(seed);
  const namePool = selectNamePool(bloc, countryOrigin);
  const firstName = pick(namePool.first, rng);
  const lastName = pick(namePool.last, rng);

  const [minAge, maxAge] = getAgeRange(era);
  const age = randInt(minAge, maxAge, rng);

  const eligibleProfessions = PROFESSIONS.filter((p) => p.minEra <= era);
  const professionEntry =
    bloc.blocId === 'heartland-tarim-birligi' && rng() < 0.45
      ? PROFESSIONS.find((p) => p.title === 'Sıfır-AI Zanaat Ustası') ?? pick(eligibleProfessions, rng)
      : pick(eligibleProfessions, rng);

  const viewOptions = CLIMATE_WINDOW_VIEWS[bloc.climateStatus] ?? CLIMATE_WINDOW_VIEWS.stable;
  let windowView = pick(viewOptions, rng);
  if (bloc.blocId === 'pelagia-yuzen-cumhuriyeti') {
    windowView =
      'Altıgen konutun tuzlu güneş güvertesinden bakınca mavi Pasifik ufku, güneş yelkeni kuleleri ve diğer adalara uzanan yüzen yürüyüş köprüleri görünüyor.';
  } else if (bloc.blocId === 'yeni-doggerland') {
    windowView =
      'Uzakta Kuzey Denizi’ni tutan 80 metrelik titanyum bent kapıları ve önünde kurutulmuş arazide yükselmiş cam kuantum ofisleri parlıyor.';
  } else if (bloc.blocId === 'kubbe-hicaz-basra') {
    windowView =
      'Yüzeydeki 56°C fırtınadan 90 metre aşağıda sabit 22°C avluya açılan pencere, güneş tünelleriyle aydınlanan narenciye teraslarını görüyor.';
  }

  const bucket = getEraBucket(era);
  const dinner = pick(DINNERS_BY_ERA[bucket], rng);

  const eligibleDilemmas = DILEMMAS.filter((d) => d.minEra <= era);
  const dailyDilemma = pick(eligibleDilemmas, rng).text;

  const birthYear = era - age;
  const ageContext =
    age >= 95
      ? `${birthYear} doğumlu; hücresel longevity protokolleri sayesinde hâlâ aktif çalışıyor.`
      : era <= 2046
      ? `${birthYear} doğumlu; ${countryOrigin} kökenli olarak büyük dönüşüm dönemine tanıklık ediyor.`
      : `${birthYear} doğumlu; ${bloc.name} içinde ${bloc.regimeType.toLowerCase()} düzeninin gündelik ritmine alışkın.`;

  const bioNote = `${ageContext} ${professionEntry.note}`;

  return {
    name: `${firstName} ${lastName}`,
    age,
    era,
    blocName: bloc.name,
    countryOrigin,
    profession: professionEntry.title,
    income: formatIncome(bloc, era, rng),
    windowView,
    dinner,
    dailyDilemma,
    bioNote,
    accentColor: bloc.color,
  };
}
