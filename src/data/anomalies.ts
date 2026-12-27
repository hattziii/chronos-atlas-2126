import type { AnomalyItem } from '../types/atlas';

/**
 * CHRONOS ATLAS 2126 — Mega-Yapılar, Ekolojik Anomaliler ve 10 Gizli Dosya
 * Toplam: 53 düzenli anomali/mega-yapı + 10 'classified' gizli keşif dosyası.
 */
export const ANOMALIES: AnomalyItem[] = [
  // =========================================================================
  // EURASIA-MENA (18 düzenli mega-yapı / anomali)
  // =========================================================================
  {
    id: 'anm-gibraltar-dam',
    name: 'Cebelitarık Akıllı Hidro-Barajı',
    category: 'engineering',
    builtYear: 2066,
    coords: [-5.58, 35.97],
    locationLabel: 'Cebelitarık Boğazı',
    continent: 'eurasia-mena',
    blocId: 'avrupa-sivil-enerji',
    summary:
      'Atlantik’ten Akdeniz’e giren akıntıyı dinamik türbin kapaklarıyla dengeleyen 14 kilometrelik akıllı enerji barajı.',
    detail:
      '2038 veri krizinden sonra başlanan jeolojik testler 2066’da tamamlandı. Deniz seviyesindeki +2,8 metrelik küresel baskıyı Akdeniz kıyılarında sabitlerken, Avrupa ve Kuzey Afrika şebekesinin neredeyse üçte birini sürekli yenilenebilir hidro-akım enerjisiyle besler. Altında otonom gemi asansörleri ve tuzluluk dengeleme kanalları çalışır.',
    metricLabel: 'Sürekli Güç',
    metricValue: '185 GW',
  },
  {
    id: 'anm-venice-glass-museum',
    name: 'Venedik Sualtı Cam Müzesi',
    category: 'culture-ruin',
    builtYear: 2058,
    coords: [12.33, 45.44],
    locationLabel: 'Venedik Lagünü, İtalya',
    continent: 'eurasia-mena',
    blocId: 'avrupa-sivil-enerji',
    summary:
      'Yükselen Adriyatik sularına teslim olan tarihi kent, şeffaf borosilikat kubbelerle korunan dünyanın ilk sualtı açık hava müzesi oldu.',
    detail:
      'MOSE bariyerleri 2046’daki büyük fırtına zincirinde yetersiz kalınca Venedik tamamen boşaltılmak yerine camdan geçirgen basınç kubbeleriyle mühürlendi. Eski gondolların yerini sessiz cam podlar ve dalgıç rehberler aldı. San Marco Meydanı’nda ışık kırılımları eşliğinde Rönesans freskleri deniz çayırlarıyla yan yana sergileniyor.',
    metricLabel: 'Kubbe Derinliği',
    metricValue: '3,4 m – 9,2 m',
  },
  {
    id: 'anm-chernobyl-biolum',
    name: 'Çernobil Biyolüminesan Yaban Cenneti',
    category: 'ecology',
    builtYear: 2081,
    coords: [30.1, 51.39],
    locationLabel: 'Polesye Koruma Havzası',
    continent: 'eurasia-mena',
    blocId: 'avrupa-sivil-enerji',
    summary:
      'Radyasyon temizleyici genetiği değiştirilmiş mantar ve ağaçlarla onarılan bölge, geceleri mavi-yeşil parlayan dev bir ormana dönüştü.',
    detail:
      'Topraktaki sezyum ve stronsiyumu nötralize eden sentetik mikoriza ağları, beklenmedik bir estetik yan etkiyle geceleyin hafif biyolüminesan parıltı üretmeye başladı. Kurt, vaşak ve geri döndürülmüş Avrupa bizonlarının özgürce yaşadığı park, 2116’da Gezegen Mirası ilan edildi ve yalnızca sessiz zeplin turlarına açık.',
    metricLabel: 'Biyo-Onarım Alanı',
    metricValue: '4.800 km²',
  },
  {
    id: 'anm-alps-quantum-tunnels',
    name: 'Alpler Soğuk Kuantum Tünelleri',
    category: 'science-data',
    builtYear: 2069,
    coords: [8.23, 46.62],
    locationLabel: 'Gotthard-Bern Dağ Çekirdeği',
    continent: 'eurasia-mena',
    blocId: 'avrupa-sivil-enerji',
    summary:
      'Granit dağ kütlesinin 1.400 metre altına oyulmuş, buzul suyuyla soğutulan ve EMP kalkanlı Avrupa kuantum omurgası.',
    detail:
      '2034 Güneş Süper Fırtınası’ndan alınan derslerle inşa edilen 14 paralel galeri, Avrupa’nın tüm hukuk, sağlık, iklim simülasyonu ve bilimsel hesaplama yükünü sıfır gecikmeli süperiletken odalarda taşır. Dağın zirvesindeki eski kayak istasyonları bugün jeotermal soğutma bacalarını gizleyen sessiz gözlemevleridir.',
    metricLabel: 'İşlem Kapasitesi',
    metricValue: '640 ZettaFLOP eşd.',
  },
  {
    id: 'anm-doggerland-dikes',
    name: 'Yeni Doggerland Bent Kapıları',
    category: 'engineering',
    builtYear: 2076,
    coords: [3.2, 55.1],
    locationLabel: 'Kuzey Denizi Kurutulmuş Havza',
    continent: 'eurasia-mena',
    blocId: 'yeni-doggerland',
    summary:
      'İngiltere, Hollanda ve Danimarka arasında dev yüzer bentlerle yüzeye çıkarılan buzul çağı karasının 80 metrelik titanyum savunma hattı.',
    detail:
      'Kuzey Denizi’nin sığ kum bankları on sekiz yıllık pompalama maratonuyla kurutularak 6 milyonluk modüler bir teknoloji ülkesine dönüştürüldü. Kendini onaran biyo-beton kapaklar kuzey fırtınalarında otomatik kilitlenirken, eski petrol platformları bugün dikey rüzgar ve deniz tuzu arıtma kuleleri olarak çalışıyor.',
    metricLabel: 'Kurutulan Kara',
    metricValue: '42.000 km²',
  },
  {
    id: 'anm-nuuk-finance-port',
    name: 'Nuuk Buzsuz Finans Limanı',
    category: 'engineering',
    builtYear: 2059,
    coords: [-51.72, 64.18],
    locationLabel: 'Grönland Batı Fiyordu',
    continent: 'eurasia-mena',
    blocId: 'boreal-arktik-konseyi',
    summary:
      'Eriyen Arktik buzul şeridiyle yıl boyu açık kalan ve kuzey yarımkürenin yeni yeşil finans başkentine dönüşen derin su limanı.',
    detail:
      '2076’ya gelindiğinde 2 milyonu, 2106’da ise 5 milyonu aşan nüfusuyla Nuuk, sularla mücadele eden eski kıyı başkentlerinin ticaretini devraldı. Buzul sularıyla soğutulan güneş-hidro veri blokları, Boreal Arktik Konseyi’nin karbon kredisi ve nadir toprak borsasına ev sahipliği yapar.',
    metricLabel: 'Yıllık Transit Yük',
    metricValue: '240 Milyon Ton',
  },
  {
    id: 'anm-marmara-aegean-vacuum',
    name: 'İstanbul-İzmir-Atina Vakum İstasyonu',
    category: 'engineering',
    builtYear: 2056,
    coords: [27.14, 38.42],
    locationLabel: 'İzmir Merkez Transfer Kubbesi',
    continent: 'eurasia-mena',
    blocId: 'ege-anadolu-tekno',
    summary:
      'Üç metropolü deniz altından ve kıyı dağlarından geçen düşük basınçlı vakum tüpleriyle 40 dakikaya indiren bölgesel merkez.',
    detail:
      'Ege-Anadolu Tekno-Konfederasyonu’nun kuruluş sembolü olan dairesel İzmir düğümü, sabah İstanbul’da kahve içen mühendisleri öğle yemeğine Atina’ya ulaştırır. Manyetik kaldırma rayları Ege’nin yüzen rüzgar çiftliklerinden gelen temiz enerjiyle beslenir; günlük 120 bin yolcu ve soğuk zincir kargosu taşır.',
    metricLabel: 'Seyir Hızı',
    metricValue: '1.120 km/s',
  },
  {
    id: 'anm-bosphorus-dual-tubes',
    name: 'İstanbul Boğazı Çift Katlı Sualtı Tüpleri',
    category: 'engineering',
    builtYear: 2074,
    coords: [29.04, 41.06],
    locationLabel: 'Boğaziçi, İstanbul',
    continent: 'eurasia-mena',
    blocId: 'ege-anadolu-tekno',
    summary:
      'Üst katında yayalar ve biyo-tramvaylar, alt katında yüksek hızlı yük kapsülleri taşıyan şeffaf denizaltı geçit ağı.',
    detail:
      'Tarihi silueti bozmamak için asma köprülerin yanına yeni çelik kule dikmek yerine boğaz akıntısına esneyen çift katlı kompozit tüpler yerleştirildi. Üzerlerine entegre edilen yüzen modüler bahçe adaları, 2116’da Avrupa ve Asya yakalarını ekolojik yürüyüş köprüleriyle birbirine dikti.',
    metricLabel: 'Tüp Uzunluğu',
    metricValue: '28,6 km toplam',
  },
  {
    id: 'anm-blacksea-data-tomb',
    name: 'Karadeniz Derin Kuantum Veri Mezarlığı',
    category: 'science-data',
    builtYear: 2066,
    coords: [31.95, 42.65],
    locationLabel: 'Batı Karadeniz Abisal Çanağı',
    continent: 'eurasia-mena',
    blocId: 'ege-anadolu-tekno',
    summary:
      '2.000 metre derindeki oksijensiz ve korozyonsuz hidrojen sülfür tabakasında insanlık tarihini bin yıllarca saklayan veri siloları.',
    detail:
      '2034 Güneş Fırtınası ve 2038 Küresel Veri Reset Krizi sonrası kurulan tesis, tüm dillerin sözlüklerini, sanat eserlerini, genom kataloglarını ve bilimsel literatürü sentetik kuvars kristallerine işlenmiş halde barındırır. Derin su basıncı ve oksijen yokluğu, dış müdahalelere ve manyetik fırtınalara karşı doğal bir zırh yaratır.',
    metricLabel: 'Arşiv Hacmi',
    metricValue: '8,4 YottaByte',
  },
  {
    id: 'anm-gulf-glass-ruins',
    name: 'Dubai/Doha "Cam Harabeler"',
    category: 'culture-ruin',
    builtYear: 2052,
    coords: [55.27, 25.2],
    locationLabel: 'Eski Basra Körfezi Kıyısı',
    continent: 'eurasia-mena',
    blocId: 'kubbe-hicaz-basra',
    summary:
      '55°C’yi aşan kavurucu yazlar ve petrolün bitişiyle boşaltılan cam gökdelenlerin kum fırtınalarına teslim olmuş görkemli silueti.',
    detail:
      '2050’lerin ortasında klima enerjisi maliyetleri sürdürülemez düzeye çıkınca nüfusun çoğu yeraltındaki Kubbe-i Hicaz kentlerine taşındı. Güneşte eriyen dış cepheleri ve içinde yuva yapan çöl şahinleriyle terk edilmiş kuleler, 2096’da küresel sinema ve endüstriyel arkeoloji mirası statüsü kazandı.',
    metricLabel: 'Yaz Pik Sıcaklığı',
    metricValue: '58,4 °C',
  },
  {
    id: 'anm-kubbe-hicaz-underground',
    name: 'Kubbe-i Hicaz Yeraltı Kubbesi',
    category: 'engineering',
    builtYear: 2061,
    coords: [46.68, 24.71],
    locationLabel: 'Necd Platosu Yeraltı Vahası',
    continent: 'eurasia-mena',
    blocId: 'kubbe-hicaz-basra',
    summary:
      'Kızgın çölün 90 metre altında sabit 22°C iklim, yapay güneş tünelleri ve kapalı su döngüsüyle yaşayan yeraltı metropolü.',
    detail:
      'Yüzeyde yalnızca dev yansıtıcı güneş panelleri ve hava yakalama bacaları görünürken, aşağıda katmanlı teras bahçeleri, cam avlular ve sessiz manyetik tramvaylar uzanır. 40 milyona yakın Körfez sakini gündüz sıcağından tamamen kopmuş, serin ve yüksek yoğunluklu bir vaha mimarisinde yaşar.',
    metricLabel: 'Sabit İç İklim',
    metricValue: '22 °C / %46 Nem',
  },
  {
    id: 'anm-baikonur-spaceport',
    name: 'Baykonur Küresel Uzay Limanı',
    category: 'engineering',
    builtYear: 2071,
    coords: [63.3, 45.96],
    locationLabel: 'Sirderya Stepleri, Turan Birliği',
    continent: 'eurasia-mena',
    blocId: 'turan-ipek-ray',
    summary:
      'Füzyon destekli manyetik fırlatma rampalarıyla Avrasya’yı Ay, Mars ve Sıla-L5 silindirine bağlayan dev uzay üssü.',
    detail:
      '20. yüzyılın tarihi roket sahası, Turan İpek-Ray & Füzyon Birliği döneminde on iki eşzamanlı manyetik kızakla yenilendi. Yıllık 4.800’ü aşkın kargo ve yolcu seferi buradan kalkar; bozkırda 300 kilometrelik güneş-hidrojen tarlaları yalnızca bir fırlatma penceresinin enerjisini saniyeler içinde depolar.',
    metricLabel: 'Yıllık Fırlatış',
    metricValue: '4.820 / yıl',
  },
  {
    id: 'anm-caspian-lithium-cities',
    name: 'Hazar Lityum Şehirleri',
    category: 'engineering',
    builtYear: 2063,
    coords: [51.95, 44.3],
    locationLabel: 'Kuzey Hazar Çekilmiş Havzası',
    continent: 'eurasia-mena',
    blocId: 'turan-ipek-ray',
    summary:
      'Hazar Denizi’nin çekilmesiyle ortaya çıkan tuz düzlüklerinde kurulu otonom sodyum-lityum rafineri ve batarya kentleri.',
    detail:
      'Buharlaşmanın açtığı mineral zengini taban, kapalı devre iyonik süzme tesisleriyle çevreyi kirletmeden işlenir. Altıgen konut halkalarının etrafında İpek-Ray trenleri doğrudan Çin, Avrupa ve Körfez sanayi merkezlerine dev enerji depolama modülleri taşır.',
    metricLabel: 'Depolama Payı',
    metricValue: '%34 Küresel Üretim',
  },
  {
    id: 'anm-bering-strait-tunnel',
    name: 'Bering Boğazı Kıta Tüneli',
    category: 'engineering',
    builtYear: 2096,
    coords: [-168.9, 65.8],
    locationLabel: 'Çukçi – Seward Boğazı',
    continent: 'eurasia-mena',
    blocId: 'sibirya-serbest-kaynak',
    summary:
      'Avrasya ile Kuzey Amerika’yı deniz tabanının 180 metre altından birleştiren 86 kilometrelik vakum tren ve fiber tüneli.',
    detail:
      'İki kutup hattını birleştiren yüzyılın mühendislik finali 2096’da açıldı. Sibirya’nın kaynak şehirlerinden Alaska’ya vakum trenle 22 dakikada geçilir; tünelin ikincil kılıfı kıtalararası soğutulmuş süper-veri ve enerji dengeleme kablolarını taşır.',
    metricLabel: 'Geçiş Süresi',
    metricValue: '22 Dakika',
  },
  {
    id: 'anm-baikal-water-shield',
    name: 'Sibirya Baykal Tatlı Su Kalkanı',
    category: 'ecology',
    builtYear: 2068,
    coords: [108.05, 53.52],
    locationLabel: 'Baykal Havzası, Sibirya',
    continent: 'eurasia-mena',
    blocId: 'sibirya-serbest-kaynak',
    summary:
      'Dünya yüzeyindeki sıvı tatlı suyun beşte birini barındıran gölü mikro-plastiklerden ve sanayi etkisinden koruyan otonom biyo-filtre zırhı.',
    detail:
      'Sibirya’daki iklim göçmeni nüfus 70 milyonu aşınca Baykal dokunulmaz ekolojik çekirdek ilan edildi. Göl tabanında sessizce dolaşan alg-tabanlı temizleyici podlar ve sınır dışı edilen ağır sanayi yasağı sayesinde su berraklığı 45 metrenin üstünde tutulur.',
    metricLabel: 'Korunan Hacim',
    metricValue: '23.600 km³',
  },
  {
    id: 'anm-zagros-photonic-valley',
    name: 'Zagros Fotonik Vadisi',
    category: 'science-data',
    builtYear: 2065,
    coords: [51.38, 32.65],
    locationLabel: 'Yüksek Zagros Platosu',
    continent: 'eurasia-mena',
    blocId: 'zagros-fotonik',
    summary:
      'Berrak dağ havası ve yoğun güneş radyasyonundan beslenen, elektronik yerine saf ışık darbeleriyle çalışan işlemci vadisi.',
    detail:
      'Isınan ovalardan çekilen mühendisler Zagros yüksek platolarında kristal dalga kılavuzlu optik çipler geliştirdi. Sıfıra yakın ısınma kaybıyla çalışan bu fotonik sunucu bahçeleri, Orta Doğu’nun ve Güney Asya’nın derin iklim ve tıp modellerini ışık hızında çözer.',
    metricLabel: 'Optik Bant Genişliği',
    metricValue: '19 Petabit/sn',
  },
  {
    id: 'anm-levant-ai-water-tower',
    name: 'Doğu Akdeniz AI Su Hakem Kulesi',
    category: 'science-data',
    builtYear: 2075,
    coords: [35.48, 32.02],
    locationLabel: 'Doğu Akdeniz Ortak Havzası',
    continent: 'eurasia-mena',
    blocId: 'dogu-akdeniz-su-baris',
    summary:
      'Doğu Akdeniz’deki tüm nehir, yeraltı suyu ve deniz suyu arıtma kotalarını şeffaf ve tarafsız algoritmalarla dağıtan diplomasi kulesi.',
    detail:
      'Yüzyıl boyu çatışma nedeni olan su paylaşımı, 2075’te tüm bölge ülkelerinin açık kaynak kodunu denetlediği nötr bir yapay zeka hakemine devredildi. Her vatandaşa canlı panelden saniyelik yağış, tüketim ve adil dağıtım defterini izleme hakkı tanıyan kule barışın mimari sembolüdür.',
    metricLabel: 'Adalet Skoru',
    metricValue: '%99,2 Uzlaşı',
  },
  {
    id: 'anm-redsea-photonic-island',
    name: 'Kızıldeniz Fotonik Adası',
    category: 'science-data',
    builtYear: 2066,
    coords: [37.9, 21.5],
    locationLabel: 'Orta Kızıldeniz Derin Yarığı',
    continent: 'eurasia-mena',
    blocId: 'kizildeniz-fotonik-adasi',
    summary:
      'Yüzeyi ayna-güneş kuleleriyle kaplı, alt katmanları ise aşırı tuzlu deniz suyu arıtma ve kuantum optik istasyonu olarak çalışan yapay ada.',
    detail:
      'Akdeniz, Afrika ve Hint Okyanusu fiber optik omurgalarının tam düğümünde yer alan ada, hem veri trafiğini şifrelenmiş lazerlerle yönlendirir hem de günde 4 milyon metreküp tatlı suyu kıyılardaki yeraltı borularına pompalar.',
    metricLabel: 'Tatlı Su Üretimi',
    metricValue: '4,2M m³/gün',
  },

  // =========================================================================
  // ASIA-PACIFIC (10 düzenli mega-yapı / anomali)
  // =========================================================================
  {
    id: 'anm-jakarta-coral-domes',
    name: 'Sualtı Cakarta Mercan Kubbeleri',
    category: 'engineering',
    builtYear: 2058,
    coords: [106.84, -6.18],
    locationLabel: 'Java Denizi Amfibi Kuşağı',
    continent: 'asia-pacific',
    blocId: 'sualti-cakarta-amfibi',
    summary:
      '2052’de okyanusa gömülen eski başkentin üstüne canlı mercan-beton kabuklarla örülen 9 milyonluk amfibi şehir.',
    detail:
      'Çöken toprağa karşı savaşmak yerine suyla bütünleşmeyi seçen mühendisler, elektrik akımıyla kireç taşı üreten biyolojik mercan iskeleleri kurdu. Alt katlarda dalga enerjili metro tünelleri çalışırken üst halkalarda balık çiftlikleri, gelgit bahçeleri ve güneş çatılı okullar yüzer.',
    metricLabel: 'Amfibi Nüfus',
    metricValue: '9,1 Milyon',
  },
  {
    id: 'anm-nusantara-forest-metro',
    name: 'Nusantara Orman Metropolü',
    category: 'ecology',
    builtYear: 2054,
    coords: [116.7, -0.97],
    locationLabel: 'Doğu Kalimantan, Borneo',
    continent: 'asia-pacific',
    blocId: 'nusantara-mekong-mercan',
    summary:
      'Bambu-karbon gökdelenlerin yağmur ormanı kanopisi içine gömüldüğü, zemin katı tamamen yaban hayatına bırakılmış başkent.',
    detail:
      'Eski Cakarta’nın tahliyesiyle hızlanan taşınma, doğayı kazıyan klasik beton kentler yerine ağaçların üstünden geçen asma köprüler ve biyokütle havalandırmalı kulelerle tamamlandı. Kentin ısısı çevre ormandan yalnızca 0,6°C yüksektir; orangutan ve endemik kuş koridorları mahallelerin altından kesintisiz sürer.',
    metricLabel: 'Yeşil Örtü Oranı',
    metricValue: '%78 Kanopi',
  },
  {
    id: 'anm-singapore-biotower',
    name: 'Singapur 1 km Biyo-Kulesi',
    category: 'engineering',
    builtYear: 2076,
    coords: [103.82, 1.35],
    locationLabel: 'Marina Güney Uzantısı, Singapur',
    continent: 'asia-pacific',
    blocId: 'nusantara-mekong-mercan',
    summary:
      'Kendi yağmurunu, oksijenini, gıdasını ve enerjisini üreten 1.020 metrelik ilk tam kapalı dikey ekosistem şehri.',
    detail:
      'Dar ada toprağı yükselen denizlerle daha da sıkışınca Singapur gökyüzüne genişledi. 240 katlı spiral kulede her 30 katta bir tropikal hava bahçesi, dikey hidroponik çiftlik ve gri su arıtma şelalesi bulunur; 180 bin sakin hiç asfalta inmeden yaşayabilir.',
    metricLabel: 'Kule Yüksekliği',
    metricValue: '1.020 m',
  },
  {
    id: 'anm-dmz-wildlife-park',
    name: 'Eski DMZ Yaban Doğası Parkı',
    category: 'ecology',
    builtYear: 2054,
    coords: [127.5, 38.12],
    locationLabel: 'Birleşik Kore Orta Koridoru',
    continent: 'asia-pacific',
    blocId: 'birlesik-kore-yari-iletken',
    summary:
      '2054 barışçıl birleşmesi sonrası bir asır insan ayağı değmemiş sınır hattının dönüştürüldüğü kutsal biyoçeşitlilik parkı.',
    detail:
      'Mayın temizleyici mikro-robot sürülerinin altı yıllık sessiz mesaisinden sonra bölge yapılaşmaya tamamen kapatıldı. Kırmızı taçlı turnalar, Sibirya kaplanı soyundan gelen korunan yırtıcılar ve nadir bataklık çiçekleri yarımadanın tam ortasında barışın yaşayan anıtını oluşturur.',
    metricLabel: 'Korunan Hat',
    metricValue: '248 km uzunluk',
  },
  {
    id: 'anm-taiwan-organoid-valley',
    name: 'Tayvan Organoid-Çip Vadisi',
    category: 'science-data',
    builtYear: 2084,
    coords: [121.01, 24.78],
    locationLabel: 'Hsinchu-Taichung Bilim Kuşağı',
    continent: 'asia-pacific',
    blocId: 'neo-kuroshio-otomasyon',
    summary:
      'Silikon litografinin ötesine geçip canlı nöral dokulu biyolojik işlemciler üreten dünyanın en ileri hesaplama vadisi.',
    detail:
      'Klasik transistörler kuantum sınırına dayanınca Tayvanlı laboratuvarlar sentetik sinir ağlarını sıvı besin mikro-kanallarıyla birleştirdi. İnsan beyniyle %99 uyumlu nöro-köprüler ve kendi hatasını onaran öğrenen çipler burada yılda yalnızca birkaç megavat enerjiyle üretilir.',
    metricLabel: 'Enerji Tasarrufu',
    metricValue: '1.400x / Silikon',
  },
  {
    id: 'anm-bengal-floating-farms',
    name: 'Bengal Yüzen Tarım Adaları',
    category: 'ecology',
    builtYear: 2056,
    coords: [90.42, 22.58],
    locationLabel: 'Ganj-Brahmaputra Deltası',
    continent: 'asia-pacific',
    blocId: 'bengal-amfibi-cumhuriyeti',
    summary:
      'Tuzlu gelgitlere ve muson taşkınlarına uyum sağlayan 4.000’den fazla yüzen pirinç, su yosunu ve okul platformu.',
    detail:
      'Eski kara tarımının tuzlanması üzerine kadim Bengal "dhap" tekniği robotik kompozit dubalarla ölçeklendirildi. Her altıgen platform yüksek tuz dirençli genetiği iyileştirilmiş pirinç, tatlı su balığı havuzu ve güneş destekli damıtma kubbesini bir arada barındırır.',
    metricLabel: 'Aktif Platform',
    metricValue: '4.300+ Adacık',
  },
  {
    id: 'anm-eyre-inland-sea-pump',
    name: 'Eyre Yapay İç Denizi Pompa Terminali',
    category: 'engineering',
    builtYear: 2082,
    coords: [137.75, -32.45],
    locationLabel: 'Spencer Körfezi – Kati Thanda',
    continent: 'asia-pacific',
    blocId: 'outback-ic-deniz-otonomisi',
    summary:
      'Güney Okyanusu’ndan güneş enerjisiyle yüzlerce kilometre su basarak Avustralya çölünün ortasında yeni bir iç deniz yaratan sistem.',
    detail:
      'Yüzyılın en cüretkar iklim mühendisliği projesi, Outback’te yerel yağış bulutları oluşturarak kuraklığı tersine çevirdi. Pompa istasyonları tuzu ayırarak mineral tuğlaları üretirken, lagün çevresinde Nova Cooper gibi ekolojik balıkçılık ve serinleme kentleri filizlendi.',
    metricLabel: 'İç Deniz Alanı',
    metricValue: '9.500 km²',
  },
  {
    id: 'anm-nz-biosecurity-sanctuary',
    name: 'Yeni Zelanda Biyo-Güvenlik Sığınağı',
    category: 'science-data',
    builtYear: 2070,
    coords: [174.77, -41.29],
    locationLabel: 'Cook Boğazı – Güney Adası',
    continent: 'asia-pacific',
    blocId: 'yeni-zelanda-biyo-siginak',
    summary:
      'Sıkı karantina ve moleküler tarama altında insan ömrünü 130 yıla taşıyan uzun ömür ve pandemi kalkanı kampüsü.',
    detail:
      'Uzak ada coğrafyasını mutlak biyo-güvenlik avantajına çeviren Yeni Zelanda, DNA onarım klinikleri, yapay organ bankaları ve küresel patojen erken uyarı arşivlerine ev sahipliği yapar. Yabancı gemiler kıyıya 40 km mesafedeki yüzen otonom kontrol halkalarından geçmek zorundadır.',
    metricLabel: 'Ortalama Beklenen Ömür',
    metricValue: '129,4 Yıl',
  },
  {
    id: 'anm-bengaluru-biospace',
    name: 'Bengaluru Biyo-Uzay Merkezi',
    category: 'science-data',
    builtYear: 2064,
    coords: [77.59, 12.97],
    locationLabel: 'Deccan Platosu, Güney Hindistan',
    continent: 'asia-pacific',
    blocId: 'guney-deccan-uzay',
    summary:
      'Mars ve Europa görevleri için kapalı devre alg-mantar yaşam destek sistemleri ve yörünge otopilotları yazan kampüs.',
    detail:
      'Hindistan’ın 2064’teki ikili kutup yapılanmasının ardından Güney Deccan’ın kalbi olan Bengaluru, yazılım devinden biyolojik uzay mimarlığı başkentine evrildi. Ares-Prime lav tüplerindeki oksijen bahçelerinin çekirdek kodları ve gen kitaplıkları bu platodan yüklenir.',
    metricLabel: 'Aktif Uzay Ekibi',
    metricValue: '42.000 Mühendis',
  },
  {
    id: 'anm-indus-glacier-cascade',
    name: 'İndus-Hindukuş Buzul Hidro Kaskadı',
    category: 'engineering',
    builtYear: 2067,
    coords: [72.6, 35.4],
    locationLabel: 'Karakurum – Hindukuş Boğazları',
    continent: 'asia-pacific',
    blocId: 'indus-hindukus-hidro',
    summary:
      'Hızla eriyen yüksek dağ buzullarını ani taşkınlara dönüşmeden yakalayıp kademeli hidro-bataryaya çeviren 18 barajlık zincir.',
    detail:
      'İklim ısınmasının yıkıcı erime mevsimini avantaja dönüştüren teraslama sistemi, gündüz enerji fazlasıyla suyu üst mağara göllerine geri pompalar. Aşağı havzadaki yüz milyonlarca insan için hem taşkın sigortası hem de yıl boyu kararlı temiz elektrik kaynağıdır.',
    metricLabel: 'Depolama Rezervi',
    metricValue: '410 TWh eşd.',
  },

  // =========================================================================
  // AFRICA-ANTARCTICA (9 düzenli mega-yapı / anomali)
  // =========================================================================
  {
    id: 'anm-sahara-helios-chain',
    name: 'Sahra Helios Güneş Zinciri',
    category: 'engineering',
    builtYear: 2051,
    coords: [3.2, 29.8],
    locationLabel: 'Kuzey Sahra Erg Kuşağı',
    continent: 'africa-antarctica',
    blocId: 'sahra-helios-yesil',
    summary:
      'Binlerce kilometre uzanan ayna kuleleri, buharlaştırılmış tuzlu su boruları ve altında gölgeli tarım şeritleri taşıyan enerji kemeri.',
    detail:
      'Panellerin oluşturduğu yapay gölgeleme etkisi çöl sıcaklığını yer seviyesinde 9°C düşürdü; Akdeniz’den çekilen arıtılmış suyla birleşince 2106’da Sahra’nın %22’si yeniden yeşerdi. Zincir hem Avrupa’ya yüksek voltajlı doğru akım ihraç eder hem de eski kurumuş nehir yataklarında yeni vahalar besler.',
    metricLabel: 'Yeşerme Payı',
    metricValue: '%22 Sahra Alanı',
  },
  {
    id: 'anm-kilimanjaro-elevator',
    name: 'Kilimanjaro Yörünge Asansörü',
    category: 'engineering',
    builtYear: 2072,
    coords: [37.35, -3.06],
    locationLabel: 'Kilimanjaro Ekvator Tabanı',
    continent: 'africa-antarctica',
    blocId: 'dogu-afrika-biyo',
    summary:
      'Ekvator yakınındaki 5.895 metrelik zirveden 36.000 km’deki jeostatik istasyona uzanan çift karbon-nanotüp uzay kablosu.',
    detail:
      'Roket çağının yüksek maliyetini ve atmosfer kirliliğini bitiren asansör, yörüngeye kargo çıkarma fiyatını kilogram başına 40 dolara indirdi. 2126’da devreye giren ikinci paralel kablo sayesinde yılda 2 milyon ton su, yapı modülü ve mineral sessizce gökyüzüne tırmanır.',
    metricLabel: 'Kargo Maliyeti',
    metricValue: '40 $ / kg',
  },
  {
    id: 'anm-nairobi-space-exchange',
    name: 'Nairobi Uzay Ticaret Borsası',
    category: 'culture-ruin',
    builtYear: 2056,
    coords: [36.82, -1.29],
    locationLabel: 'Nairobi Doğu Afrika Merkezi',
    continent: 'africa-antarctica',
    blocId: 'dogu-afrika-biyo',
    summary:
      'Kilimanjaro Yörünge Asansörü’ne 20 dakikalık maglevle bağlı, Helyum-3, asteroit metalleri ve yörünge sigorta borsası.',
    detail:
      '21. yüzyıl ortasında Londra ve Wall Street’in küresel rolünü paylaşmaya başlayan yüksek rakımlı başkent, yeşil bambu kubbeler altında 7/24 çalışan holografik emtia salonlarıyla dikkat çeker. Doğu Afrika’nın genç mimar ve mühendisleri burada Dünya ile Ares-Prime arasındaki ilk ortak ticaret hukukunu yazıyor.',
    metricLabel: 'Günlük Hacim',
    metricValue: '480 Milyar Kr.',
  },
  {
    id: 'anm-abidjan-lagos-corridor',
    name: 'Abidjan-Lagos 900 km Hiper-Koridoru',
    category: 'culture-ruin',
    builtYear: 2064,
    coords: [2.1, 6.2],
    locationLabel: 'Gine Körfezi Kıyı Kuşağı',
    continent: 'africa-antarctica',
    blocId: 'abidjan-lagos-hiperkoridor',
    summary:
      'Beş eski ülkeyi tek kesintisiz çizgisel mega-kente, sinema-müzik merkezine ve güneş rayına bağlayan kıyı koridoru.',
    detail:
      'Abidjan’dan Lagos’a uzanan 900 kilometrelik kesintisiz yaşam hattı, Dünya’nın en genç ve yaratıcı nüfusuna ev sahipliği yapar. 2116 itibarıyla küresel holografik sinema, tasarım ve müzik üretiminin %42’si buradaki açık hava stüdyo limanlarından doğar.',
    metricLabel: 'Kentsel Nüfus',
    metricValue: '118 Milyon',
  },
  {
    id: 'anm-congo-biocomputer-net',
    name: 'Kongo Biyo-Bilgisayar Protein Ağı',
    category: 'science-data',
    builtYear: 2088,
    coords: [20.1, -1.6],
    locationLabel: 'Ekvator Kongo Orman Tabanı',
    continent: 'africa-antarctica',
    blocId: 'kongo-biyo-kalkan',
    summary:
      'Yağmur ormanı ağaçlarının kök mikorizalarıyla bütünleştirilmiş, canlı protein molekülleriyle hesaplama yapan karbon-negatif süper bilgisayar.',
    detail:
      'Metal sunucu binaları yerine nemli orman ekosisteminin doğal soğutmasını ve şeker-enzim akışını kullanan ağ, küresel karbon temettüsüyle finanse edilir. Hem ormanı kesilmeye karşı silah gibi değerli kılar hem de kıtalararası iklime duyarlı yapay zeka çekirdeklerini besler.',
    metricLabel: 'Karbon Dengesi',
    metricValue: '-1,8 Gt CO₂ / yıl',
  },
  {
    id: 'anm-cape-diamond-chip',
    name: 'Ümit Burnu Elmas-Çip Araştırma Kampüsü',
    category: 'science-data',
    builtYear: 2066,
    coords: [18.42, -33.92],
    locationLabel: 'Cape Town Masa Dağı Kıyısı',
    continent: 'africa-antarctica',
    blocId: 'umit-burnu-kuantum',
    summary:
      'Aşırı yüksek sıcaklık ve radyasyona dayanıklı sentetik elmas kuantum işlemcilerin üretildiği güney yarımküre üssü.',
    detail:
      'Güney Afrika’nın eski elmas madenciliği mirasını atomik buhar biriktirme teknolojisiyle tersine çeviren kampüs, Venüs Afrodit-Bulut zeplinleri ve Güneş yakını sondaların vazgeçilmez dayanıklı işlemcilerini imal eder. Soğuk Benguela akıntısı tesislerin doğal ısı emicisidir.',
    metricLabel: 'Çalışma Sıcaklığı',
    metricValue: '+380 °C Dayanım',
  },
  {
    id: 'anm-madagascar-longevity',
    name: 'Madagaskar Longevity Adası',
    category: 'ecology',
    builtYear: 2056,
    coords: [47.52, -18.91],
    locationLabel: 'Orta Plato Biyo-Tıp Rezervi',
    continent: 'africa-antarctica',
    blocId: 'madagaskar-biyo-tip',
    summary:
      'Eşsiz endemik bitki genetiğiyle izole çalışarak hücresel gençleşme ve nöro-rejenerasyon geliştiren 140 klinik merkezi.',
    detail:
      'Dünyanın başka hiçbir yerinde bulunmayan baobab, orkide ve lemur ekosisteminin mikrobiyomlarından elde edilen moleküller, kanser sonrası doku yenileme ve telomer korumasında devrim yarattı. Ziyaretçiler yalnızca biyo-güvenli hava koridorlarından ve ekolojik katkı sözleşmesiyle kabul edilir.',
    metricLabel: 'Kayıtlı Klinik',
    metricValue: '142 Enstitü',
  },
  {
    id: 'anm-antarctica-dna-vault',
    name: 'Antarktika Küresel DNA Tohum Kasası',
    category: 'ecology',
    builtYear: 2091,
    coords: [166.66, -77.84],
    locationLabel: 'Ross Buz Şelfi – McMurdo Çekirdeği',
    continent: 'africa-antarctica',
    blocId: 'antarktika-bilim-cumhuriyeti',
    summary:
      'Svalbard’ın ısınmasının ardından güney kutbunun derin buzuna taşınan 11 milyon türlük küresel yaşam ve kültür arşivi.',
    detail:
      'Antarktika Antlaşması 2091’de yenilenmeyince 40 uluslararası üs egemen ve tarafsız Bilim Cumhuriyeti’ni ilan etti. Kasa yalnızca bitki tohumlarını değil, kaybolma riskindeki mercan gametlerini, kutup bakterilerini ve nesli tükenmiş canlıların sentetik restorasyon planlarını da saklar.',
    metricLabel: 'Saklanan Tür',
    metricValue: '11,2 Milyon',
  },
  {
    id: 'anm-antarctica-coastal-biodome',
    name: 'Antarktika Buzsuz Kıyı Biyo-Kubbesi',
    category: 'engineering',
    builtYear: 2086,
    coords: [-62.5, -64.5],
    locationLabel: 'Antarktika Yarımadası Kuzey Ucu',
    continent: 'africa-antarctica',
    blocId: 'antarktika-bilim-cumhuriyeti',
    summary:
      'Kıyı buzullarının çekilmesiyle ortaya çıkan siyah bazalt kayalıkta kurulan ilk kalıcı, sivil jeotermal kubbe kenti.',
    detail:
      'Jeodezik çok katmanlı aerogel kubbe altında 18 bin araştırmacı, arşivci, sanatçı ve öğrenci kış karanlığını iç güneş spektrumlu parklarda geçirir. Kutup altındaki rüzgar çiftlikleri, güney yarımkürenin en temiz laboratuvar atmosferini kesintisiz besler.',
    metricLabel: 'Kubbe Nüfusu',
    metricValue: '18.400 Sakin',
  },

  // =========================================================================
  // AMERICAS (10 düzenli mega-yapı / anomali)
  // =========================================================================
  {
    id: 'anm-nyc-lower-canals',
    name: 'New York Alt Manhattan Su Kanalları',
    category: 'culture-ruin',
    builtYear: 2046,
    coords: [-74.01, 40.71],
    locationLabel: 'Aşağı Manhattan, Atlantik Federasyonu',
    continent: 'americas',
    blocId: 'atlantik-eski-federasyonu',
    summary:
      'Duvarlarla savaşmaktan vazgeçen Wall Street ve Battery Park’ın eski caddelerini tuzlu su kanallarına ve yüzen iskelelere açan dönüşüm.',
    detail:
      'Bir zamanların finans koridoru artık elektrikli feribotların, istiridye resifli set duvarlarının ve üçüncü katta başlayan asma yürüyüş köprülerinin kenti. Cam gökdelenlerin zemin katları dalgıç müzeleri ve gelgit botanik bahçelerine dönüştürüldü.',
    metricLabel: 'Kanal Ağı',
    metricValue: '46 km Tuzlu Kanal',
  },
  {
    id: 'anm-heartland-zero-ai',
    name: 'Heartland "Sıfır-AI" İnsan Emeği Kasabası',
    category: 'culture-ruin',
    builtYear: 2046,
    coords: [-95.8, 41.3],
    locationLabel: 'Orta Ovalar, Heartland Birliği',
    continent: 'americas',
    blocId: 'heartland-tarim-birligi',
    summary:
      'Algoritma, otonom araç ve üretken yapay zekanın anayasal olarak yasaklandığı, tamamen insan el emeğiyle yaşayan 120 kasabanın simgesi.',
    detail:
      'Otomasyon dalgasından bunalan marangozlar, çiftçiler, müzisyenler ve yazarlar burada analog matbaalar, mekanik saatler ve kooperatif değirmenlerle yavaş yaşamı savunur. Heartland’ın tahıl ihracatındaki "İnsan İmzalı" mührü tüm kıtalarda lüks ve güven sembolüdür.',
    metricLabel: 'Korunan Yerleşim',
    metricValue: '120 Kasaba',
  },
  {
    id: 'anm-cascadia-neuro-academy',
    name: 'Pasifik-Kaskadya Nöro-Arayüz Akademisi',
    category: 'science-data',
    builtYear: 2048,
    coords: [-122.33, 47.61],
    locationLabel: 'Seattle-Portland Yağmur Ormanı Kampüsü',
    continent: 'americas',
    blocId: 'pasifik-kaskadya',
    summary:
      'İnsan bilinci ile otonom algoritmik anayasa arasındaki etik ve sinirsel arayüzleri geliştiren sisli sedir kampüsü.',
    detail:
      'ABD’nin 2042’deki bölünmesinin ardından kurulan Pasifik-Kaskadya’da doğrudan demokratik oylamalar düşük riskli nöro-etik konsültasyonlarla desteklenir. Akademide araştırmacılar bellek onarımı, dil aktarımı ve yapay zeka şeffaflık kurallarını aynı çatı altında sınar.',
    metricLabel: 'Etik Protokol',
    metricValue: 'Seviye-5 Açık Kaynak',
  },
  {
    id: 'anm-texas-fusion-spaceport',
    name: 'Teksas-Körfez Füzyon Uzay Limanı',
    category: 'engineering',
    builtYear: 2047,
    coords: [-97.18, 25.99],
    locationLabel: 'Boca Chica – Körfez Şeridi',
    continent: 'americas',
    blocId: 'teksas-korfez-fuzyon',
    summary:
      'Ticari döteryum-trityum füzyon reaktörleriyle doğrudan beslenen, yüksek tonajlı Mars ve Ay yük fırlatma kompleksi.',
    detail:
      'Eski hidrokarbon rafinerilerinin yerini kompakt manyetik füzyon santralleri ve yeniden kullanılabilir metan-su yakıtlı dev gemiler aldı. Körfez rüzgarları ve deniz suyu soğutması sayesinde yılda binlerce tonluk kolonizasyon kargosu neredeyse sıfır karbon iziyle yörüngeye çıkar.',
    metricLabel: 'Reaktör Çıkışı',
    metricValue: '62 GW Füzyon',
  },
  {
    id: 'anm-panama-dry-hyperrail',
    name: 'Panama Kuru Hiper-Ray İstasyonu',
    category: 'engineering',
    builtYear: 2055,
    coords: [-79.55, 9.08],
    locationLabel: 'Eski Gatun Gölü Tabanı',
    continent: 'americas',
    blocId: 'panama-kuru-hiperray',
    summary:
      'Şiddetli kuraklıklarla işlevsizleşen su kanalının yerine inşa edilen 16 hatlı otonom konteyner fırlatma ve maglev koridoru.',
    detail:
      'Gatun Gölü kritik eşiğinin altına düştüğünde gemileri havuzlarda bekletmek imkansız hale geldi. İki okyanus kıyısında dev robotik vinçler konteynerleri 450 km/s hızla ilerleyen otonom trenlere aktararak Pasifik-Atlantik geçişini on saatten 18 dakikaya indirdi.',
    metricLabel: 'Geçiş Süresi',
    metricValue: '18 Dakika',
  },
  {
    id: 'anm-neo-aztec-vertical-valley',
    name: 'Neo-Aztek Dikey Sera Vadisi',
    category: 'ecology',
    builtYear: 2056,
    coords: [-99.13, 19.43],
    locationLabel: 'Meksika Yüksek Platosu',
    continent: 'americas',
    blocId: 'neo-aztek-biyo-endustri',
    summary:
      'Antik chinampa yüzen bahçe bilgisini aeroponik gökdelenlerle birleştirerek Amerika kıtasının %40 gıdasını üreten vadi.',
    detail:
      'Eski volkanik göl havzası etrafına kurulu kademeli cam piramitler, su tüketimini klasik tarıma göre %94 azaltır. Kırmızı ve mavi LED terasları geceleri Meksika Vadisi’ne morumsu bir aurora parıltısı verir; mısır, avokado ve yüksek proteinli alg türleri yıl boyu kesintisiz hasat edilir.',
    metricLabel: 'Su Verimliliği',
    metricValue: '%94 Tasarruf',
  },
  {
    id: 'anm-antilles-coral-wall',
    name: 'Antiller Genetik Mercan Duvarı',
    category: 'ecology',
    builtYear: 2059,
    coords: [-71.85, 18.4],
    locationLabel: 'Karayip Dış Resif Kemeri',
    continent: 'americas',
    blocId: 'antiller-yuzen-mercan',
    summary:
      'Isınan ve asitlenen denizlere dayanıklı genetiği iyileştirilmiş mercanlardan örülen, kategori-6 kasırgaları kıran canlı dalgakıran.',
    detail:
      'Beton setlerin aksine her fırtınadan sonra kendini yeniden büyüten 1.800 kilometrelik yapay resif halkası, Karayip adalarının yüzen turizm ve güneş marinalarını korur. Balık popülasyonu 2040’lara kıyasla üç katına çıkarak kıyı ekonomisini yeniden ayağa kaldırdı.',
    metricLabel: 'Resif Uzunluğu',
    metricValue: '1.820 km',
  },
  {
    id: 'anm-verdea-drone-shield',
    name: 'Verdea Amazon Biyo-Dron Kalkanı',
    category: 'ecology',
    builtYear: 2076,
    coords: [-62.1, -3.55],
    locationLabel: 'Merkezi Amazon Egemen Rezervi',
    continent: 'americas',
    blocId: 'verdea-amazon-biyosferi',
    summary:
      'İnsansız egemen devlet ilan edilen Amazon çekirdeğini kaçak kesimden koruyan kuş-formlu sessiz biyo-dron ekosistemi.',
    detail:
      'Kendi başına yasal kişiliği bulunan Verdea’ya yalnızca lisanslı biyo-bilimciler ve yerli muhafız temsilcileri girebilir. Yaprak kanatlı güneş dronları ağaç sağlığını dinler, yıldırım yangınlarını dakikalar içinde söndürür ve şimdiye dek 1.800’den fazla yeni ilaç molekülü katalogladı.',
    metricLabel: 'Oksijen Katkısı',
    metricValue: '%135 (2026 baz)',
  },
  {
    id: 'anm-atacama-telescope-array',
    name: 'Atacama 200 km Teleskop Dizisi',
    category: 'science-data',
    builtYear: 2076,
    coords: [-68.38, -23.62],
    locationLabel: 'Chajnantor Platosu, Şili-And Birliği',
    continent: 'americas',
    blocId: 'and-lityum-gokyuzu',
    summary:
      '5.100 metre rakımdaki kuru gökyüzünde 200 km çaplı interferometre ağıyla dış gezegenlerde oksijen ve klorofil arayan süper gözlemevi.',
    detail:
      'Binlerce hareketli altıgen aynayı tek bir dev mercek gibi kuantum saatlerle eşzamanlayan dizi, Europa-Derin keşfinden bile önce TRAPPIST sistemindeki mevsimsel biyo-imzaları görüntüledi. Gündüzleri yeraltı lityum batarya bankalarını şarj eden ayna tarlaları geceleri derin uzaya kilitlenir.',
    metricLabel: 'Açısal Çözünürlük',
    metricValue: '200 km Sanal Çap',
  },
  {
    id: 'anm-patagonia-cold-fortress',
    name: 'Patagonya Soğuk-Hesaplama Kalesi',
    category: 'science-data',
    builtYear: 2066,
    coords: [-70.2, -45.4],
    locationLabel: 'Güney And Rüzgar Kuşağı',
    continent: 'americas',
    blocId: 'patagonya-soguk-hesaplama',
    summary:
      'Kesintisiz Antarktik rüzgarları ve buzul sularıyla soğutulan, bağımsız açık-kaynak yapay zeka modellerini barındıran kale.',
    detail:
      'Saatte 110 km esen "Kükreyen Kırklar" rüzgarları devasa dikey türbinleri döndürerek enerjiyi doğrudan derin bazalt sunucu mağaralarına indirir. Patagonya’nın düşük nemi ve sert soğuğu, güney yarımkürenin en verimli ve sansürsüz bilgi kütüphanesini ayakta tutar.',
    metricLabel: 'Rüzgar Soğutma Gücü',
    metricValue: '140 ExaFLOP (2116)',
  },

  // =========================================================================
  // OCEANIC-SYNTHETIC (6 düzenli mega-yapı / anomali)
  // =========================================================================
  {
    id: 'anm-pelagia-hex-core',
    name: 'Pelagia Altıgen Çekirdek Kulesi',
    category: 'engineering',
    builtYear: 2056,
    coords: [174.5, -6.5],
    locationLabel: 'Göçebe Pelagia Yüzen Cumhuriyeti',
    continent: 'oceanic-synthetic',
    blocId: 'pelagia-yuzen-cumhuriyeti',
    followsPelagia: true,
    summary:
      'Maldivler, Tuvalu ve Kiribati’nin birleşmesiyle kurulan göçebe yüzen devletin güneş yelkenli parlamento ve deniz suyu çekirdeği.',
    detail:
      'Her mevsim tayfun kuşaklarından kaçarak sıcak ekvator ve ılıman Pasifik akıntıları boyunca süzülen Pelagia, yüzlerce kenetlenebilir altıgen adadan oluşur. Merkez kule tatlı su üretimi, dalga iticileri, ortak dijital arşiv ve küresel açık deniz vatandaşlık kaydını yönetir.',
    metricLabel: 'Hareketli Nüfus',
    metricValue: '12+ Milyon (2086)',
  },
  {
    id: 'anm-pacific-plastic-coral-atoll',
    name: 'Kuzey Pasifik Plastik-Mercan Atolü',
    category: 'ecology',
    builtYear: 2062,
    coords: [-142.5, 36.2],
    locationLabel: 'Eski Büyük Pasifik Çöp Girdabı',
    continent: 'oceanic-synthetic',
    summary:
      'Bir asırlık okyanus plastiğini bakteri-enzimlerle yapı taşına dönüştürerek deniz kuşları ve balıklar için yapay resiflere çeviren istasyon.',
    detail:
      '2040’larda başlayan dev toplama şeritleri, eski atık yığınını enerji üreten piroliz reaktörlerinde ve mineralize biyo-tuğla kalıplarında tüketti. Bugün bölge zehirli girdap olmaktan çıkıp yüzen alg bahçeleri ve araştırma tekneleriyle dolu bir açık deniz ekoloji parkına dönüştü.',
    metricLabel: 'Temizlenen Kütle',
    metricValue: '1,4M Ton Polimer',
  },
  {
    id: 'anm-indian-thermohaline-array',
    name: 'Hint Okyanusu Termohalin Türbin Tarlası',
    category: 'engineering',
    builtYear: 2073,
    coords: [78.4, -8.5],
    locationLabel: 'Ekvatoral Hint Okyanusu Sırtı',
    continent: 'oceanic-synthetic',
    summary:
      'Yüzeydeki sıcak su ile 1.000 metre derindeki soğuk su arasındaki sıcaklık farkından kesintisiz enerji çeken yüzen kuleler.',
    detail:
      'Ekvator boyunca rüzgarsız dönemlerde bile 7/24 üretim yapan OTEC kuleleri, yeşil hidrojeni sıvılaştırarak Bengal, Doğu Afrika ve Avustralya kargo gemilerine aktarır. Kulelerin altındaki soğuk besin yükselişi çevrede zengin bir plankton ve balıkçılık vahası oluşturmuştur.',
    metricLabel: 'Kesintisiz Güç',
    metricValue: '92 GW OTEC',
  },
  {
    id: 'anm-atlantic-quantum-buoy-city',
    name: 'Orta Atlantik Kuantum Tekrarlayıcı Şamandıra Kenti',
    category: 'science-data',
    builtYear: 2068,
    coords: [-31.2, 34.4],
    locationLabel: 'Orta Atlantik Sırtı (Azorlar Güneyi)',
    continent: 'oceanic-synthetic',
    summary:
      'Avrupa ve Amerika arasındaki denizaltı kuantum dolanıklık sinyallerini kıtalar arası bozulmadan tazeleyen yüzen bilim yerleşimi.',
    detail:
      'Klasik ışık tekrarlayıcılar kuantum şifreli mesajı kopyalayamadığı için her 1.200 kilometrede bir derin soğutmalı optik röle gerekir. Altı yüz araştırmacının dönüşümlü yaşadığı bu sessiz şamandıra platformu, küresel sıfır-dinleme diplomatik ağının Atlantik kalbidir.',
    metricLabel: 'Foton Gecikmesi',
    metricValue: '19 ms (Transatlantik)',
  },
  {
    id: 'anm-southern-ocean-carbon-sails',
    name: 'Güney Okyanusu Karbon Yakalama Yelken Filosu',
    category: 'ecology',
    builtYear: 2089,
    coords: [22.0, -54.5],
    locationLabel: 'Güney Okyanusu Akıntı Kuşağı',
    continent: 'oceanic-synthetic',
    summary:
      'Kendi kendine yelken açıp fırtınalardan beslenen, atmosferdeki karbondioksiti derin bazalt kabuğuna kilitleyen 900 otonom katamaran.',
    detail:
      '2106 yılında küresel iklimin net negatif karbona geçmesinde başrol oynayan bu hayalet yelkenliler, rüzgar hızını doğrudan hava yakalama kimyasal zarlarına aktarır. Dolduklarında GPS’le en yakın denizaltı enjeksiyon kuyusuna yanaşıp mineralleştirilmiş karbon yükünü bırakır.',
    metricLabel: 'Yıllık Karbon Çekimi',
    metricValue: '3,1 Gt CO₂ / yıl',
  },
  {
    id: 'anm-clarion-nodule-dome',
    name: 'Clarion-Clipperton Düşük-Etki Nodül Kubbesi',
    category: 'engineering',
    builtYear: 2079,
    coords: [-134.8, 12.1],
    locationLabel: 'Doğu Pasifik Abisal Ovası',
    continent: 'oceanic-synthetic',
    summary:
      'Deniz tabanındaki kobalt-mangan yumrularını tortu bulutu kaldırmadan toplayan, yüksek etik lisanslı abisal araştırma kubbesi.',
    detail:
      'Eski yıkıcı tarama gemilerinin yasaklanmasının ardından kurulan tek yasal deneysel tesis, her yumruyu optik robot kollarla tek tek toplar ve yerel biyolüminesan süngerlerin yaşamını 4K sensörlerle BM şeffaflık ağına canlı yayınlar.',
    metricLabel: 'İşletme Derinliği',
    metricValue: '4.180 m',
  },

  // =========================================================================
  // 10 GİZLİ KEŞİF DOSYASI (CLASSIFIED EASTER EGGS)
  // =========================================================================
  {
    id: 'cls-mariana-trench',
    name: 'Mariana Çukuru Akustik Anomalisi',
    category: 'classified',
    builtYear: 2049,
    coords: [142.2, 11.35],
    locationLabel: 'Challenger Deep, Batı Pasifik',
    continent: 'oceanic-synthetic',
    summary:
      'Challenger Deep tabanından yükselen ve sivil sonar haritalarından çıkarılan düşük frekanslı düzenli yankı kaynağı.',
    detail:
      'Resmi hidrografi bültenleri bu sektörü yalnızca tektonik yankı kuşağı olarak etiketler; ancak bölgedeki otonom araştırma geçişleri 2049’dan beri yüksek güvenlikli izin protokolüne tabidir.',
    clearanceCode: 'CHRN-OMEGA-01',
    redactedHint: '10.920 m derinlikte 17 Hz’de tekrarlayan ███ yapılı düzenli akustik vuruşlar.',
    secretReport:
      '2049 derin tarama sondasının batmadan hemen önce kaydettiği veri, doğal tektonik gürültüden tamamen farklı bir Fibonacci ritmi içeriyor. Hidrofon kayıtları 2066’da Karadeniz Derin Veri Mezarlığı’nın soğuk katmanındaki bozulmamış şifreli çekirdeğe mühürlendi; bölgeye otonom sivil dalgıç girişi BM Güvenlik Protokolü 44-B ile hâlâ yasaklı.',
    discoveredDate: '14.08.2049',
    metricLabel: 'Derinlik / Frekans',
    metricValue: '10.920 m • 17,3 Hz',
  },
  {
    id: 'cls-vostok-subglacial',
    name: 'Antarktika Vostok Buz Altı Odası',
    category: 'classified',
    builtYear: 2077,
    coords: [106.8, -78.46],
    locationLabel: 'Doğu Antarktika Buz Tabakası',
    continent: 'africa-antarctica',
    blocId: 'antarktika-bilim-cumhuriyeti',
    summary:
      'Vostok Gölü’nün kuzey ucunda dört kilometre buz altında saptanan alışılmadık ısıl ve geometrik radar boşluğu.',
    detail:
      'Uluslararası buz çekirdeği kataloglarında "Anomali V-02" adıyla yer alan koordinat, Antarktika Bilim Cumhuriyeti arşivinde yüksek korumalı saha listesinde tutulur.',
    clearanceCode: 'ICE-ZERO-02',
    redactedHint: '3,8 km buzun altında jeotermal olarak sabit ██°C tutulan kusursuz daire boşluk.',
    secretReport:
      'Antarktika Bilim Cumhuriyeti kurulmadan 14 yıl önce yapılan radar tomografisi, Vostok Gölü’nün kuzey ucunda buz tabanından 60 metre yükselen prizmatik bir bazalt kubbe saptadı. 2094 sondajında alınan su örneklerinde 14 milyon yıldır güneş görmemiş, ama bilinmeyen bir enzimle yüksek ısı yayan ekstremofil kolonileri bulundu.',
    discoveredDate: '02.02.2077',
    metricLabel: 'Buz Kalınlığı',
    metricValue: '3.785 m',
  },
  {
    id: 'cls-blacksea-anoxic',
    name: 'Karadeniz Dip Tabakası "00. Sektör"',
    category: 'classified',
    builtYear: 2066,
    coords: [33.8, 43.4],
    locationLabel: 'Merkez Karadeniz Oksijensiz Bölge',
    continent: 'eurasia-mena',
    blocId: 'ege-anadolu-tekno',
    summary:
      'Resmi veri mezarlığı envanterinde görünmeyen, abisal hidrojen sülfür tabakasına gömülü ekranlı arşiv düğümü.',
    detail:
      'Bakım robotları bu sektörü "manyetik kalibrasyon rezervi" olarak raporlayıp etrafından dolaşır; ancak güç tüketimi kayıtları kesintisiz aktif soğutma devresine işaret eder.',
    clearanceCode: 'BSEA-VOID-03',
    redactedHint: 'Resmi arşiv haritalarında bulunmayan ██. kuartz silo hangi medeniyete ait?',
    secretReport:
      'Karadeniz Derin Kuantum Veri Mezarlığı’nın halka açık 14 silosu dışında, 2.180 metrede yüksek manyetik ekranlı 15. bir kapsül ("Sektör-00") yer alıyor. İçinde 2038 Veri Reset Krizi öncesi silinen küresel finans defterlerinin değil, 2034 Güneş Fırtınası sırasında gönderilmiş çözümlenemeyen bir erken uyarı yapay zeka çekirdeğinin saklandığı doğrulanmıştır.',
    discoveredDate: '19.11.2066',
    metricLabel: 'Erişim Statüsü',
    metricValue: 'Sadece Çift-Anahtar',
  },
  {
    id: 'cls-atacama-signal',
    name: 'Atacama Sinyal Dizisi — "Yankı-7"',
    category: 'classified',
    builtYear: 2083,
    coords: [-67.75, -23.02],
    locationLabel: 'Chajnantor Yasaklı Doğu Sektörü',
    continent: 'americas',
    blocId: 'and-lityum-gokyuzu',
    summary:
      '200 km teleskop ağının halka kapalı doğu kolunda kaydedilen ve yıldız kataloglarıyla eşleşmeyen dar bant radyo yankısı.',
    detail:
      'Rutin kalibrasyon raporu olarak sınıflandırılan kayıt bloğu, yalnızca çift katmanlı zaman damgası doğrulaması olan gözlemevi görevlilerine açıktır.',
    clearanceCode: 'ECHO-7-04',
    redactedHint: '200 km teleskop ağı dış gezegen değil, ███ yönünden gelen dar bant bir yansıma yakaladı.',
    secretReport:
      '2083 Ekiminde Atacama’nın doğu interferometre kolu, Dünya’nın 20. yüzyıl analog radyo yayınlarını 42 yıllık gecikmeyle geri gönderen tutarlı bir ayna-sinyal saptadı. Kaynak yıldız haritalarında boş bir karanlık bulut olarak görünüyor. Sinyalin sonunda 2126 tarihini işaret eden sekiz haneli bir zaman damgası mevcut.',
    discoveredDate: '27.10.2083',
    metricLabel: 'Dönüş Gecikmesi',
    metricValue: '42,18 Işık Yılı?',
  },
  {
    id: 'cls-tunguska-2',
    name: 'Sibirya Tunguska-2 Krateri',
    category: 'classified',
    builtYear: 2059,
    coords: [101.9, 60.9],
    locationLabel: 'Orta Sibirya Tayga Çanağı',
    continent: 'eurasia-mena',
    blocId: 'sibirya-serbest-kaynak',
    summary:
      'Çözülen permafrost tabakasının altından çıkan, şok izi taşımayan vitrifiye dairesel tayga çöküntüsü.',
    detail:
      'Çevre tayga ekosistemindeki ağaç halkaları normal büyümeyi sürdürürken jeomanyetik uçuş koridorları bu çanağın beş kilometre üzerinden kavis yaparak geçer.',
    clearanceCode: 'SYB-CRTR-05',
    redactedHint: '1908 olayının 11 km kuzeydoğusunda hiç şok dalgası yaratmadan eriyen ███ cam çember.',
    secretReport:
      'Permafrost çözülmesiyle ortaya çıkan 400 metrelik düzgün camsı çemberin çevresindeki tüm ağaçlar sağ kalmış ancak yerel manyetik pusulalar merkeze doğru 34° sapıyor. Sibirya Bilim Konseyi burada bulunan alaşım tozunun bilinen meteor demirleriyle uyuşmadığını, izotoplarının Sıla-L5 dışındaki yörünge kalıntılarıyla eşleştiğini raporladı.',
    discoveredDate: '06.06.2059',
    metricLabel: 'Manyetik Sapma',
    metricValue: '+34,2° Lokal',
  },
  {
    id: 'cls-bermuda-buoy',
    name: 'Bermuda Otonom Şamandırası',
    category: 'classified',
    builtYear: 2041,
    coords: [-64.75, 32.3],
    locationLabel: 'Sargasso Denizi Batı Kenarı',
    continent: 'oceanic-synthetic',
    summary:
      'Sargasso akıntılarında yarım asrı aşkın süredir kendi kendine konumunu koruyan kimliği belirsiz telemetri şamandırası.',
    detail:
      'Denizcilik haritalarında "emekli meteoroloji ünitesi" diye geçse de açık deniz gözcüleri cihazın fırtına sonrası akıntıya ters yönde hareket ettiğini defalarca logladı.',
    clearanceCode: 'SRG-GHOST-06',
    redactedHint: 'Kayıt dışı bir güneş şamandırası 2041’den beri hiçbir ülkeye değil ███ protokolüne veri yolluyor.',
    secretReport:
      'Eski Atlantic araştırma donanmasının terk edilmiş sanılan "B-19" şamandırası, güneş enerjili pervaneleriyle her fırtınadan sonra aynı koordinata geri dönüyor. Gönderdiği şifreli paketler gemileri uyarmak yerine Sargasso denizindeki mikro-akıntıları milimetrik olarak haritalıyor ve Ay Arka Yüzü Rölesi’ne aynı saniye içinde yankılanıyor.',
    discoveredDate: '30.09.2041',
    metricLabel: 'Kesintisiz Yayın',
    metricValue: '85 Yıl+',
  },
  {
    id: 'cls-sahara-ancient-canal',
    name: 'Sahra Antik Kanalı — "Tassili-9"',
    category: 'classified',
    builtYear: 2074,
    coords: [11.5, 25.4],
    locationLabel: 'Orta Sahra Helios Kazı Hattı',
    continent: 'africa-antarctica',
    blocId: 'sahra-helios-yesil',
    summary:
      'Helios su koridoru kazıları esnasında rota sapmasına neden olan derin kum altı taş yapı hattı.',
    detail:
      'Resmi mühendislik raporu güzergah değişimini yeraltı kireç taşı çatlağıyla açıklar; ancak uydu termal izleri cetvel gibi uzanan kilometrelerce uzunlukta bir ekseni gösterir.',
    clearanceCode: 'SAHR-DIG-07',
    redactedHint: 'Helios sulama kazıları sırasında kumların 48 m altında kesme ███ duvarlı su bendine rastlandı.',
    secretReport:
      'Sahra Helios Yeşil Koridoru boru hattını döşeyen otonom delme makineleri, doğal nehir yatağına dik açıyla inşa edilmiş binlerce yıllık su kanalları ve kusursuz hizalanmış bazalt savak kapakları buldu. Karbon tarihleme sonuçları halka açıklanmadı; ancak kazı hattı aniden 14 km kuzeye kaydırıldı.',
    discoveredDate: '11.04.2074',
    metricLabel: 'Gömülü Derinlik',
    metricValue: '48,3 m Kum Altı',
  },
  {
    id: 'cls-tibet-quiet-zone',
    name: 'Tibet Sessiz Bölgesi — "Sıfır-Gürültü"',
    category: 'classified',
    builtYear: 2079,
    coords: [88.6, 31.2],
    locationLabel: 'Changtang Yüksek Platosu',
    continent: 'asia-pacific',
    blocId: 'ic-asya-tibet-biyo',
    summary:
      'Changtang Platosu’nda sivil kablosuz iletişimin ve uydu senkronizasyonunun tamamen koptuğu koruma alanı.',
    detail:
      'Halka açık rehberlerde doğa koruma sessizlik bölgesi olarak tanıtılır; bölge sınırındaki ölçüm direkleri kuantum saat kayması verisini merkezi sunucuya aktarmadan yerel diske yazar.',
    clearanceCode: 'TBT-HUSH-08',
    redactedHint: 'Bu 90 km çaplı yaylada uydu bağlantısı, kuantum saatler ve ███ algoritmaları kendiliğinden duruyor.',
    secretReport:
      '2078 Çin ayrışmasının ardından İç Asya & Tibet Biyo-Rezerv Federasyonu bölgeyi "mutlak sessizlik tapınağı" ilan etti. Yüksek irtifa laboratuvarları doğal bir manyetik çöküşün kuantum gürültüyü bastırdığını iddia etse de, içeri yürüyerek giren görevliler elektronik saatlerin 11 dakika geriye kaydığını raporladı.',
    discoveredDate: '03.03.2079',
    metricLabel: 'Radyo Sessizliği',
    metricValue: '92 km Çap',
  },
  {
    id: 'cls-pelagia-core-ship',
    name: 'Pelagia Çekirdek Gemisi — "Gemi-0"',
    category: 'classified',
    builtYear: 2056,
    coords: [-168.0, 2.0],
    locationLabel: 'Pelagia Göçebe Merkez Halkası',
    continent: 'oceanic-synthetic',
    blocId: 'pelagia-yuzen-cumhuriyeti',
    followsPelagia: true,
    summary:
      'Pelagia altıgen adalarının tam altında yer alan ve açık deniz rotasını sessizce dengeleyen derin omurga modülü.',
    detail:
      'Vatandaşlık broşürlerinde saf dalga dengeleyici balast bölümü olarak anılan alt gövde, meclis arşivlerinden bile bağımsız çalışan şifreli bir navigasyon çekirdeği barındırır.',
    clearanceCode: 'PLG-ARK-09',
    redactedHint: 'Altıgen adaların altında gizli yüzen ███ bölmesi, rotayı meclisten önce belirliyor.',
    secretReport:
      'Pelagia Meclisi her yıl okyanus rotasına oy verdiğini düşünürken, su seviyesinin 40 metre altındaki "Gemi-0" omurga gemisi akıntı, fırtına ve derin deniz biyo-imzalarını analiz ederek önceden iticileri hafifçe eğiyor. Çekirdek geminin sunucu odasında eski Maldivler ve Tuvalu kütüphanelerinin yanı sıra, kıyı devletlerinin unuttuğu gizli okyanus tohumları taşınır.',
    discoveredDate: '22.05.2056',
    metricLabel: 'Gizli Su Altı Kütlesi',
    metricValue: '4,2M Deplasman',
  },
  {
    id: 'cls-lunar-farside-relay',
    name: 'Ay Arka Yüzü Rölesi',
    category: 'classified',
    builtYear: 2069,
    coords: [-52.7, 5.2],
    locationLabel: 'Kourou Ekvator Derin Uzay Çanağı (Yer Uplink)',
    continent: 'americas',
    summary:
      'Kourou yer istasyonuna ulaşan ve kaynağı Ay’ın Dünya’ya dönmeyen arka yüzündeki kör bölgeye izlenen aralıklı veri paketi.',
    detail:
      'Ekvatoral derin uzay anteni bu kanalı resmi olarak "pasif yedekleme yankısı" şeklinde işaretler; ancak yayın pencereleri yalnızca nadir gezegen kavuşumlarına denk gelir.',
    clearanceCode: 'LUNA-FAR-10',
    redactedHint: 'Kourou çanağının yakaladığı veri aslında Dünya’dan değil, Ay’ın karanlık yüzündeki ███ kraterinden geliyor.',
    secretReport:
      'Bu dosya Dünya üzerindeki Kourou Ekvatoral Derin Uzay Yer İstasyonu üzerinden yakalanan sinyalleri izler: kaynak, Ay’ın Dünya’ya hiç dönmeyen arka yüzündeki Daedalus Krateri kenarında kurulu insansız bir röledir. Sinyaller yalnızca Ay-Europa-Güneş kavuşumu sırasında üç saniyeliğine açılır ve henüz Selene-1 meclisine bile bildirilmemiş derin uzay akustik haritalarını taşır.',
    discoveredDate: '08.12.2069',
    metricLabel: 'Kaynak Mesafesi',
    metricValue: '384.400 km (Arka Yüz)',
  },
];
