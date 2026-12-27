import type {
  CountryTimeline,
  GeoBlocDefinition,
} from '../../types/atlas';

/**
 * CHRONOS ATLAS 2126 — Afrika ve Antarktika Jeopolitik Verileri
 *
 * Yüzyılın en büyük dönüşümü: genç nüfus temettüsü, güneş-yeşil koridorları,
 * yörünge asansörü, protein-hesaplama biyosferi ve egemen Antarktika bilim cumhuriyeti.
 */

export const AFRICA_ANTARCTICA_BLOCS: GeoBlocDefinition[] = [
  // =========================================================================
  // 2026–2056 TABAN BLOKLAR
  // =========================================================================
  {
    id: 'kuzey-afrika-2026',
    continent: 'africa-antarctica',
    baseName: 'Kuzey Afrika Güneş & Akdeniz Kuşağı',
    legacyCountries2026: [
      'Fas',
      'Cezayir',
      'Tunus',
      'Libya',
      'Mısır',
      'Batı Sahra',
    ],
    centerCoords: [11.2, 27.6],
    minEra: 2026,
    maxEra: 2056,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Mağrip-Nil Enerji Koridoru',
        regimeType: 'Çok Devletli Bölgesel İşbirliği',
        capital: 'Tunus / Kahire (Dönüşümlü)',
        capitalCoords: [10.18, 36.81],
        color: '#b59268',
        climateStatus: 'warming',
        summary:
          'Atlas Dağları’ndan Nil Deltası’na uzanan hat, fosil yakıt gelirlerini hızla yoğunlaştırılmış güneş enerjisi ve deniz suyu arıtma tesislerine aktarmaya başlıyor. Avrupa ile yüksek voltajlı denizaltı kabloları ve yeşil hidrojen boru hatları ilk diplomatik ortak dili oluşturuyor.',
        keyEvent:
          'Fas, Cezayir ve Tunus arasında Sahra yüksek voltaj güneş enterkonneksiyon ön anlaşması imzalandı.',
        currency: 'Bölgesel Dinar/Dirhem Sepeti',
        flagCode: 'MGN',
        metrics: {
          populationMillions: 221,
          techIndex: 49,
          qualityOfLife: 56,
          autonomyIndex: 62,
          climateResilience: 41,
          aiGovernance: 10,
          gdpPerCapitaK: 7.4,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Kuzey Afrika Güneş & Arıtma İttifakı',
        regimeType: 'Bölgesel Enerji Konseyi',
        capital: 'Cezayir',
        capitalCoords: [3.06, 36.75],
        color: '#bc8f54',
        climateStatus: 'warming',
        summary:
          '2034 Güneş Süper Fırtınası eski şebekeleri sarsınca Mağrip ve Mısır, Faraday korumalı yeraltı doğru akım hatlarını birleştirdi. Akdeniz kıyısındaki arıtma tesisleri artan yaz kuraklığına rağmen tarım havzalarını ayakta tutuyor.',
        keyEvent:
          'Fas-Cezayir yüksek voltaj güneş koridoru Akdeniz altından Avrupa’ya ilk kez kesintisiz 14 GW enerji aktardı.',
        currency: 'Helios Dinarı (Geçiş)',
        flagCode: 'KAG',
        metrics: {
          populationMillions: 248,
          techIndex: 58,
          qualityOfLife: 60,
          autonomyIndex: 66,
          climateResilience: 48,
          aiGovernance: 22,
          gdpPerCapitaK: 11.8,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Cebelitarık-Nil Enerji Birliği',
        regimeType: 'Yarı-Konfederal Altyapı Birliği',
        capital: 'Tanca-Yeni Liman',
        capitalCoords: [-5.81, 35.76],
        color: '#c28a3d',
        climateStatus: 'warming',
        summary:
          'Petrol çağının kapanışıyla Libya ve Cezayir’in hidrokarbon fonları dev tuzdan arındırma kanallarına ve gölgeli tarım vaha kubbelerine kaydı. Cebelitarık Akıllı Hidro-Baraj konsorsiyumunun jeolojik testleri Kuzey Afrika’yı kıtalararası bir elektrik merkezine dönüştürme yolunda.',
        keyEvent:
          'Cebelitarık Akıllı Hidro-Barajı için Fas ve İber mühendislik kurulları ortak deniz tabanı haritasını onayladı.',
        currency: 'Akdeniz Enerji Dinarı',
        flagCode: 'CNB',
        metrics: {
          populationMillions: 274,
          techIndex: 64,
          qualityOfLife: 65,
          autonomyIndex: 70,
          climateResilience: 55,
          aiGovernance: 34,
          gdpPerCapitaK: 17.6,
          seaLevelImpactM: 0.62,
        },
      },
      2056: {
        era: 2056,
        name: 'Mağrip-Sahra Hidro-Güneş Konsorsiyumu',
        regimeType: 'Ekonomik ve Ekolojik Ön-Federasyon',
        capital: 'El-Cezayir Helios Kampüsü',
        capitalCoords: [3.06, 36.75],
        color: '#c48b3b',
        climateStatus: 'greening',
        summary:
          'Nil Deltası’ndaki yükselen deniz suyuna karşı dev amfibi setler kurulurken, Akdeniz ve Kızıldeniz’den iç havzalara pompalanan arıtılmış sular ilk yapay vaha zincirini yeşertti. 2066’daki tam federasyona giden Sahra Helios Anayasası referanduma hazırlandı.',
        keyEvent:
          'Cebelitarık türbin kapaklarının indirilmesiyle Kuzey Afrika’dan Avrupa’ya çift yönlü enerji köprüsü testten geçti.',
        currency: 'Helios Dinarı',
        flagCode: 'MSH',
        metrics: {
          populationMillions: 296,
          techIndex: 69,
          qualityOfLife: 70,
          autonomyIndex: 74,
          climateResilience: 63,
          aiGovernance: 46,
          gdpPerCapitaK: 25.4,
          seaLevelImpactM: 1.05,
        },
      },
    },
  },

  {
    id: 'bati-afrika-ecowas-2026',
    continent: 'africa-antarctica',
    baseName: 'Batı Afrika Kıyı Birliği (ECOWAS+)',
    legacyCountries2026: [
      'Gana',
      'Fildişi Sahili',
      'Togo',
      'Benin',
      'Senegal',
      'Sierra Leone',
      'Liberya',
      'Gine',
      'Gambiya',
      'Gine-Bissau',
      'Yeşil Burun Adaları',
    ],
    centerCoords: [-5.8, 8.9],
    minEra: 2026,
    maxEra: 2056,
    snapshots: {
      2026: {
        era: 2026,
        name: 'ECOWAS Kıyı Ekonomik Kuşağı',
        regimeType: 'Bölgesel Ticaret ve Gümrük Birliği',
        capital: 'Abidjan / Dakar',
        capitalCoords: [-4.03, 5.36],
        color: '#a66346',
        climateStatus: 'stable',
        summary:
          'Dünyanın en genç iş gücünü barındıran Gine Körfezi ve Atlantik kıyıları, mobil finans devrimini fiber kuantum omurgayla birleştiriyor. Akra, Abidjan ve Dakar limanları hem kültür endüstrisinin hem de yeşil imalatın kıtadaki lokomotifi haline geliyor.',
        keyEvent:
          'Abidjan’dan Lagos’a uzanacak 900 kilometrelik otoyol koridoruna kuantum fiber omurga döşenmesi onaylandı.',
        currency: 'Eco / CFA Geçiş Sepeti',
        flagCode: 'ECW',
        metrics: {
          populationMillions: 234,
          techIndex: 47,
          qualityOfLife: 50,
          autonomyIndex: 60,
          climateResilience: 42,
          aiGovernance: 9,
          gdpPerCapitaK: 4.8,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Gine Körfezi Dijital & Kültür Birliği',
        regimeType: 'Ortak Pazar ve Dijital Birlik',
        capital: 'Abidjan',
        capitalCoords: [-4.03, 5.36],
        color: '#b2603e',
        climateStatus: 'warming',
        summary:
          'Ortak dijital kimlik ve tek para birimi Eco’nun yaygınlaşmasıyla sınır ötesi genç girişimcilik patlama yaptı. Dakar ve Akra, 2034 Güneş Fırtınası sonrası kurulan bağımsız uydu iletişim ağının Atlantik kapısı oldu.',
        keyEvent:
          'Gine Körfezi Sinema, Müzik ve Etkileşimli Sanat Fonu küresel dijital ihracatta ilk 10 milyar doları aştı.',
        currency: 'Eco',
        flagCode: 'GKD',
        metrics: {
          populationMillions: 274,
          techIndex: 56,
          qualityOfLife: 55,
          autonomyIndex: 65,
          climateResilience: 47,
          aiGovernance: 21,
          gdpPerCapitaK: 8.6,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Atlantik-Körfez Hızlı Ray Kuşağı',
        regimeType: 'Gümrük ve Altyapı Konfederasyonu',
        capital: 'Akra-Abidjan Ekseni',
        capitalCoords: [-0.19, 5.6],
        color: '#ba5d39',
        climateStatus: 'submerged-risk',
        summary:
          'Yükselen Atlantik suları Cotonou, Lomé ve Abidjan lagünlerinde ilk yüzen mahalle ve mangrov dalgakıran projelerini tetikledi. Kıyı boyunca uzanan elektrikli hızlı tren ağı, on bir ülkenin genç şehirlerini tek bir iş gücü piyasasına bağladı.',
        keyEvent:
          'Dakar–Abidjan–Akra–Cotonou hızlı ray hattı ilk yolcu seferleriyle seyahat sürelerini üçte bire indirdi.',
        currency: 'Dijital Eco',
        flagCode: 'AKH',
        metrics: {
          populationMillions: 312,
          techIndex: 64,
          qualityOfLife: 61,
          autonomyIndex: 69,
          climateResilience: 54,
          aiGovernance: 33,
          gdpPerCapitaK: 14.2,
          seaLevelImpactM: 0.62,
        },
      },
      2056: {
        era: 2056,
        name: 'Kıyı Hiper-Koridor Hazırlık Paktı',
        regimeType: 'Konfederal Şehir-Devletler Ağı',
        capital: 'Abidjan',
        capitalCoords: [-4.03, 5.36],
        color: '#be5b38',
        climateStatus: 'submerged-risk',
        summary:
          'Fildişi Sahili, Gana, Togo ve Benin kıyıları neredeyse kesintisiz bir metropol dokusuna dönüştü. Güney Nijerya teknoloji eyaletleriyle yürütülen birleşme görüşmeleri 2066’da doğacak 900 kilometrelik Abidjan-Lagos Hiper-Koridoru’nun temelini attı.',
        keyEvent:
          'Yeşil Burun Adaları açıklarında yüzen veri ve gelgit enerji adaları resmen Batı Afrika şebekesine katıldı.',
        currency: 'Körfez Eco’su',
        flagCode: 'KHP',
        metrics: {
          populationMillions: 348,
          techIndex: 72,
          qualityOfLife: 67,
          autonomyIndex: 73,
          climateResilience: 62,
          aiGovernance: 45,
          gdpPerCapitaK: 21.8,
          seaLevelImpactM: 1.05,
        },
      },
    },
  },

  {
    id: 'nijerya-federal-2026',
    continent: 'africa-antarctica',
    baseName: 'Nijerya Federal Cumhuriyeti',
    legacyCountries2026: ['Nijerya'],
    centerCoords: [8.0, 9.1],
    minEra: 2026,
    maxEra: 2056,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Nijerya Federal Cumhuriyeti',
        regimeType: 'Başkanlık Tipi Federal Cumhuriyet',
        capital: 'Abuja',
        capitalCoords: [7.49, 9.08],
        color: '#b06b3f',
        climateStatus: 'warming',
        summary:
          'Kıtanın en kalabalık ülkesi Nijerya, Lagos’taki Yabacon Valley yazılım ekosistemi ve Nollywood küresel sinema ağıyla eski petrol ekonomisinin ötesine sıçrıyor. Güneydeki kıyı metropolleri ile kuzeydeki kurak tarım havzası arasında yeni enerji yatırımları dengelenmeye çalışılıyor.',
        keyEvent:
          'Lagos açıklarındaki deniz üstü fiber merkezi Batı ve Güney Afrika veri trafiğini tek düğümde topladı.',
        currency: 'Naira',
        flagCode: 'NGR',
        metrics: {
          populationMillions: 238,
          techIndex: 52,
          qualityOfLife: 49,
          autonomyIndex: 67,
          climateResilience: 39,
          aiGovernance: 11,
          gdpPerCapitaK: 5.2,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Nijerya İki Kutuplu Federasyonu',
        regimeType: 'Güçlendirilmiş Özerk Eyaletler Birliği',
        capital: 'Abuja (İdari) / Lagos (Dijital)',
        capitalCoords: [7.49, 9.08],
        color: '#b56a3b',
        climateStatus: 'warming',
        summary:
          '2036’ya gelindiğinde Lagos teknoloji koridorunun deniz ticareti ve yazılım ihracatı ile kuzey eyaletlerinin dev güneş tarlaları iki ayrı ekonomik ritim yarattı. Federal meclis, 8,5° Kuzey enlemi civarından başlayacak enerji ve vergi otonomisi müzakerelerini açtı.',
        keyEvent:
          'Lagos kıyı teknoloji kuşağı ile kuzey eyaletleri arasında enerji ve mali otonomi müzakereleri resmen başladı.',
        currency: 'Dijital Naira',
        flagCode: 'NGR',
        metrics: {
          populationMillions: 304,
          techIndex: 61,
          qualityOfLife: 55,
          autonomyIndex: 70,
          climateResilience: 45,
          aiGovernance: 24,
          gdpPerCapitaK: 9.4,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Nijerya İkili Şebeke Şartı',
        regimeType: 'Asimetrik İki Bölgeli Federasyon',
        capital: 'Abuja',
        capitalCoords: [7.49, 9.08],
        color: '#b86836',
        climateStatus: 'submerged-risk',
        summary:
          'Petrol talebinin küresel çöküşü Nijerya’nın dönüşümünü hızlandırdı: Kano ve Sokoto Afrika’nın en büyük sodyum-batarya ve güneş montaj üslerine dönüşürken, Lagos lagünü setlerle ve yüzen kampüslerle güçlendirildi. Kuzey ve güney, barışçıl bir idari paylaşım tüzüğünü kabul etti.',
        keyEvent:
          'Nijerya Ulusal Meclisi, 8,5° Kuzey hattında çift yönlü enerji ve özerk ticaret bölgesi yasasını onayladı.',
        currency: 'Naira-Eco Paritesi',
        flagCode: 'NGR',
        metrics: {
          populationMillions: 368,
          techIndex: 68,
          qualityOfLife: 61,
          autonomyIndex: 72,
          climateResilience: 53,
          aiGovernance: 36,
          gdpPerCapitaK: 15.8,
          seaLevelImpactM: 0.62,
        },
      },
      2056: {
        era: 2056,
        name: 'Nijerya Çift Koridor Dönemi',
        regimeType: 'Geçiş Dönemi Ortak Egemenlik',
        capital: 'Lagos / Kano (Eş Merkez)',
        capitalCoords: [3.38, 6.52],
        color: '#bc6433',
        climateStatus: 'submerged-risk',
        summary:
          'Lagos ve Port Harcourt kıyı kuşağı fiilen Abidjan-Akra mega-kentiyle kenetlendi; kuzeyde ise Kano-Maiduguri enerji koridoru Nijer ve Çad’daki akifer istasyonlarına bağlandı. 2066’da barışçıl idari ayrışmayla iki kıtasal gücün çekirdeğini oluşturacak son protokol hazır.',
        keyEvent:
          'Nijerya’nın güney ve kuzey meclisleri, iki ayrı bölgesel federasyona barışçıl katılım takvimini imzaladı.',
        currency: 'Çift Kuşak Eco',
        flagCode: 'N2C',
        metrics: {
          populationMillions: 422,
          techIndex: 74,
          qualityOfLife: 66,
          autonomyIndex: 75,
          climateResilience: 60,
          aiGovernance: 48,
          gdpPerCapitaK: 23.1,
          seaLevelImpactM: 1.05,
        },
      },
    },
  },

  {
    id: 'sahel-kusagi-2026',
    continent: 'africa-antarctica',
    baseName: 'Sahel Güneş & Akifer Kuşağı',
    legacyCountries2026: [
      'Nijer',
      'Mali',
      'Burkina Faso',
      'Çad',
      'Moritanya',
      'Sudan',
      'Güney Sudan',
    ],
    centerCoords: [11.5, 15.2],
    minEra: 2026,
    maxEra: 2056,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Büyük Yeşil Duvar & Sahel Kuşağı',
        regimeType: 'Kırılgan Bölgesel Devletler Topluluğu',
        capital: 'Niamey / Bamako',
        capitalCoords: [2.11, 13.51],
        color: '#a88754',
        climateStatus: 'warming',
        summary:
          'Senegal sınırından Nil havzasına uzanan yarı kurak kuşak, Büyük Yeşil Duvar ağaçlandırma çabalarını güneş enerjili yeraltı suyu kuyularıyla destekliyor. Çölleşme baskısına rağmen devasa rüzgar ve güneş potansiyeli yeni yüzyılın enerji rezervini müjdeliyor.',
        keyEvent:
          'Nijer ve Moritanya havzasındaki dev fosil akiferlerin haritalanması için çok uluslu uydu programı başlatıldı.',
        currency: 'CFA / Ulusal Paralar',
        flagCode: 'SHL',
        metrics: {
          populationMillions: 176,
          techIndex: 36,
          qualityOfLife: 41,
          autonomyIndex: 55,
          climateResilience: 31,
          aiGovernance: 6,
          gdpPerCapitaK: 2.9,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Sahel Güneş & Akifer İttifakı',
        regimeType: 'Kaynak ve Enerji İşbirliği Paktı',
        capital: 'Niamey',
        capitalCoords: [2.11, 13.51],
        color: '#ac894f',
        climateStatus: 'warming',
        summary:
          'Eski sınır gerilimlerinin yerini ortak su kuyusu yönetimi ve yüksek irtifa rüzgar türbinleri aldı. Sudan ve Çad havzasındaki güneş enerjisi istasyonları, Afrika’nın iç kesimlerine ilk ucuz soğuk zincir tarım ağını getirdi.',
        keyEvent:
          'Büyük Yeşil Duvar kapsamında güneş enerjili damla sulama ile 25 milyon hektarlık yeni savan koridoru kuruldu.',
        currency: 'Sahel Dinarı (Geçiş)',
        flagCode: 'SAI',
        metrics: {
          populationMillions: 214,
          techIndex: 44,
          qualityOfLife: 47,
          autonomyIndex: 61,
          climateResilience: 38,
          aiGovernance: 16,
          gdpPerCapitaK: 5.4,
          seaLevelImpactM: 0.08,
        },
      },
      2046: {
        era: 2046,
        name: 'Çöl Bataryası & Akifer Birliği',
        regimeType: 'Bölgesel Enerji Konfederasyonu',
        capital: 'Bamako-Niamey',
        capitalCoords: [-8.0, 12.64],
        color: '#b08a49',
        climateStatus: 'warming',
        summary:
          'Tuzlu kum eriyikli termal bataryalar ve demir-hava depoları, Sahel’i gündüz toplanan güneş ışığını gece tüm kıtaya dağıtan dev bir enerji deposuna dönüştürdü. Moritanya’nın Atlantik kıyısındaki yeşil hidrojen limanları ihracat gelirlerini üçe katladı.',
        keyEvent:
          'Çad Gölü’nü canlandırmak için yeraltı akifer takviyeli ekolojik su transfer tünelinin ilk etabı açıldı.',
        currency: 'Sahel Watt-Dinarı',
        flagCode: 'CBA',
        metrics: {
          populationMillions: 254,
          techIndex: 53,
          qualityOfLife: 54,
          autonomyIndex: 66,
          climateResilience: 48,
          aiGovernance: 28,
          gdpPerCapitaK: 9.8,
          seaLevelImpactM: 0.16,
        },
      },
      2056: {
        era: 2056,
        name: 'Büyük Sahel Enerji Meclisi',
        regimeType: 'Ön-Federal Enerji ve Su Birliği',
        capital: 'Niamey',
        capitalCoords: [2.11, 13.51],
        color: '#b68940',
        climateStatus: 'greening',
        summary:
          'Nijerya’nın kuzey eyaletleriyle kurulan yüksek kapasiteli batarya ve lojistik köprüsü, Güney Sudan’dan Moritanya’ya kesintisiz bir refah kuşağı yarattı. Otomatik bakım dronları kum fırtınalarında güneş dizilerini sıfır kayıpla temizliyor.',
        keyEvent:
          'Kano-Niamey-Hartum enerji omurgası kıtanın iç kesimindeki ilk kesintisiz soğutmalı demiryolu ağını besledi.',
        currency: 'Watt-Dinar',
        flagCode: 'BSE',
        metrics: {
          populationMillions: 292,
          techIndex: 61,
          qualityOfLife: 61,
          autonomyIndex: 71,
          climateResilience: 58,
          aiGovernance: 40,
          gdpPerCapitaK: 16.5,
          seaLevelImpactM: 0.25,
        },
      },
    },
  },

  {
    id: 'dogu-afrika-2026',
    continent: 'africa-antarctica',
    baseName: 'Doğu Afrika Büyük Yarık Birliği',
    legacyCountries2026: [
      'Kenya',
      'Etiyopya',
      'Tanzanya',
      'Uganda',
      'Ruanda',
      'Burundi',
      'Somali',
      'Somaliland',
      'Cibuti',
      'Eritre',
    ],
    centerCoords: [38.2, 2.2],
    minEra: 2026,
    maxEra: 2046,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Doğu Afrika Topluluğu & Boynuz Kuşağı',
        regimeType: 'Genişleyen Bölgesel Topluluk',
        capital: 'Nairobi / Arusha',
        capitalCoords: [36.82, -1.29],
        color: '#4d7d82',
        climateStatus: 'warming',
        summary:
          'Nairobi’deki "Silicon Savannah", Kigali’nin akıllı şehir yönetimi ve Etiyopya’nın devasa hidroelektrik kapasitesi Doğu Afrika’yı kıtanın en hızlı dijitalleşen koridoru yapıyor. Büyük Yarık Vadisi’nin jeotermal enerjisi geleceğin karbon-nötr sanayisine güç veriyor.',
        keyEvent:
          'Etiyopya, Kenya ve Ruanda ortak jeotermal ve düşük yörünge uydu veri paylaşım protokolünü imzaladı.',
        currency: 'Doğu Afrika Şilini Sepeti',
        flagCode: 'EAC',
        metrics: {
          populationMillions: 336,
          techIndex: 50,
          qualityOfLife: 51,
          autonomyIndex: 63,
          climateResilience: 46,
          aiGovernance: 12,
          gdpPerCapitaK: 4.5,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Büyük Yarık Jeotermal & Biyo Birliği',
        regimeType: 'Siyasi-Ekonomik Konfederasyon',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#3d7982',
        climateStatus: 'warming',
        summary:
          'Kızıldeniz ve Hint Okyanusu kıyısındaki Berbera, Cibuti ve Mombasa limanları tek gümrük çatısında birleşti. Addis Ababa’dan Darüsselam’a uzanan elektrikli hızlı ray ağı, tarımsal biyoteknoloji laboratuvarlarını doğrudan küresel pazarlara bağladı.',
        keyEvent:
          'Kenya ve Tanzanya bilim kurulları, Ekvator yüksekliği avantajı için Kilimanjaro Yörünge Asansörü fizibilitesini yayınladı.',
        currency: 'Birleşik Doğu Şilini',
        flagCode: 'BYJ',
        metrics: {
          populationMillions: 402,
          techIndex: 59,
          qualityOfLife: 58,
          autonomyIndex: 69,
          climateResilience: 54,
          aiGovernance: 26,
          gdpPerCapitaK: 8.9,
          seaLevelImpactM: 0.24,
        },
      },
      2046: {
        era: 2046,
        name: 'Kilimanjaro Uzay & Biyo Paktı',
        regimeType: 'Konfederal Yüksek Teknoloji Birliği',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#2f7889',
        climateStatus: 'greening',
        summary:
          'Büyük Yarık’tan elde edilen ucuz jeotermal elektrik, Afrika’nın ilk ultra-saf karbon nanotüp dokuma tesislerini mümkün kıldı. Kigali ve Nairobi’deki biyoloji enstitüleri kuraklığa dayanıklı tahıl genomlarını açık lisansla tüm kıtaya dağıttı.',
        keyEvent:
          'Kilimanjaro eteklerinde yörünge asansörü için yüksek gerilimli karbon nanotüp kablo üretim tesisi faaliyete geçti.',
        currency: 'Yarık Şilini',
        flagCode: 'KUB',
        metrics: {
          populationMillions: 462,
          techIndex: 68,
          qualityOfLife: 65,
          autonomyIndex: 74,
          climateResilience: 63,
          aiGovernance: 39,
          gdpPerCapitaK: 15.6,
          seaLevelImpactM: 0.48,
        },
      },
    },
  },

  {
    id: 'orta-afrika-2026',
    continent: 'africa-antarctica',
    baseName: 'Kongo Havzası Devletleri',
    legacyCountries2026: [
      'Kongo Demokratik Cumhuriyeti',
      'Kongo Cumhuriyeti',
      'Gabon',
      'Kamerun',
      'Orta Afrika Cumhuriyeti',
      'Ekvator Ginesi',
      'São Tomé ve Príncipe',
    ],
    centerCoords: [19.4, -0.8],
    minEra: 2026,
    maxEra: 2046,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Kongo Havzası Orman & Mineral İttifakı',
        regimeType: 'Çok Taraflı Kaynak ve Orman Birliği',
        capital: 'Kinşasa / Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#4a7356',
        climateStatus: 'stable',
        summary:
          'Dünyanın en büyük net karbon yutağı olan Kongo yağmur ormanları ve yüksek değerli kobalt-nadir element rezervleri, yedi ülkeyi yeni bir iklim diplomasisinde buluşturuyor. Libreville ve Kinşasa, ham madde ihracatı yerine yerel karbon kredisi ve işlemci ham maddesi ekonomisine geçiyor.',
        keyEvent:
          'Kongo Havzası devletleri uydu destekli ortak orman koruma ve şeffaf karbon temettüsü anlaşmasını duyurdu.',
        currency: 'Havza Frangı Sepeti',
        flagCode: 'KHO',
        metrics: {
          populationMillions: 162,
          techIndex: 38,
          qualityOfLife: 43,
          autonomyIndex: 57,
          climateResilience: 59,
          aiGovernance: 7,
          gdpPerCapitaK: 3.4,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Kongo Karbon Egemenliği Paktı',
        regimeType: 'Ekolojik Kaynak Konfederasyonu',
        capital: 'Libreville-Kinşasa',
        capitalCoords: [15.27, -4.32],
        color: '#396d4f',
        climateStatus: 'biosphere-shield',
        summary:
          'Küresel karbon vergilerinin yürürlüğe girmesiyle Kongo Havzası ilk kez yıllık yüz milyarlarca dolarlık doğrudan ekolojik temettü kazandı. Büyük Inga hidroelektrik genişlemesi, yağmur ormanını kesmeden tüm Orta Afrika’yı aydınlatan temiz enerji şebekesi kurdu.',
        keyEvent:
          'Büyük Inga hidroelektrik havzasının yeni türbinleri devreye alındı; kaçak kesim yapay zeka sensörleriyle %78 azaldı.',
        currency: 'Karbon Frangı',
        flagCode: 'KKE',
        metrics: {
          populationMillions: 196,
          techIndex: 47,
          qualityOfLife: 51,
          autonomyIndex: 66,
          climateResilience: 71,
          aiGovernance: 19,
          gdpPerCapitaK: 7.8,
          seaLevelImpactM: 0.22,
        },
      },
      2046: {
        era: 2046,
        name: 'Orta Afrika Biyo-Kalkan Birliği',
        regimeType: 'Egemen Karbon Fonu Federasyonu',
        capital: 'Kinşasa-Brazavil İkiz Kenti',
        capitalCoords: [15.27, -4.32],
        color: '#2a6848',
        climateStatus: 'biosphere-shield',
        summary:
          'Kinşasa ve Brazavil nehir üzerinden yükselen ekolojik asma köprülerle tek bir mega-kent yönetimine geçti. Dünyanın en yüksek biyolojik çeşitliliğine sahip orman tabanından toplanan enzimler, silikonun yerini alacak protein-hesaplama araştırmalarının temelini attı.',
        keyEvent:
          'São Tomé açıklarında okyanus soğutmalı ilk protein-nöron hesaplama laboratuvarı devreye girdi.',
        currency: 'Kongo Karbon Birimi',
        flagCode: 'OBB',
        metrics: {
          populationMillions: 232,
          techIndex: 57,
          qualityOfLife: 60,
          autonomyIndex: 74,
          climateResilience: 80,
          aiGovernance: 33,
          gdpPerCapitaK: 15.2,
          seaLevelImpactM: 0.44,
        },
      },
    },
  },

  {
    id: 'guney-afrika-2026',
    continent: 'africa-antarctica',
    baseName: 'Güney Afrika Kalkınma Topluluğu',
    legacyCountries2026: [
      'Güney Afrika',
      'Namibya',
      'Botsvana',
      'Zimbabve',
      'Zambiya',
      'Angola',
      'Mozambik',
      'Malavi',
      'Lesotho',
      'Esvatini',
      'Saint Helena',
    ],
    centerCoords: [24.2, -21.8],
    minEra: 2026,
    maxEra: 2056,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Güney Afrika Maden & Astronomi Kuşağı',
        regimeType: 'Bölgesel Ekonomik Topluluk (SADC)',
        capital: 'Gaborone / Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#5e6b7c',
        climateStatus: 'warming',
        summary:
          'Platin, bakır ve elmas rezervleriyle derin uzay gözlemevlerinin buluştuğu Güney Afrika kuşağı, Namib Çölü rüzgarlarından Zambezi hidroelektrik havzasına geniş bir yeşil sanayi tabanı inşa ediyor. Cape Town, kıtanın finans ve kuantum yazılım merkezlerinden biri olarak öne çıkıyor.',
        keyEvent:
          'Güney Afrika ve Botsvana’da elmas tabanlı kuantum sensör ve fotonik çip geliştirme konsorsiyumu kuruldu.',
        currency: 'Rand / Pula Sepeti',
        flagCode: 'SDC',
        metrics: {
          populationMillions: 196,
          techIndex: 55,
          qualityOfLife: 57,
          autonomyIndex: 66,
          climateResilience: 48,
          aiGovernance: 14,
          gdpPerCapitaK: 8.1,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Ümit Burnu Yenilenebilir Sanayi Birliği',
        regimeType: 'Ortak Sanayi ve Bilim Paktı',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#536378',
        climateStatus: 'warming',
        summary:
          'Namibya kıyısındaki yeşil amonyak ve hidrojen tesisleri, Güney Atlantik’in okyanus ticaretinde yeni bir yakıt durağı yarattı. Zambiya ve Angola’nın işlenmiş bakır kabloları tüm Afrika’nın güneş şebekelerini birbirine bağladı.',
        keyEvent:
          'Karoo Çölü’ndeki dev radyo-teleskop dizisi ve derin soğuk veri kalesi tam kapasiteye ulaştı.',
        currency: 'Güney Randı',
        flagCode: 'UBY',
        metrics: {
          populationMillions: 228,
          techIndex: 64,
          qualityOfLife: 62,
          autonomyIndex: 70,
          climateResilience: 54,
          aiGovernance: 26,
          gdpPerCapitaK: 13.4,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Kalahari-Kap Tekno-Konfederasyonu',
        regimeType: 'Yarı-Federal Teknoloji Birliği',
        capital: 'Cape Town / Gaborone',
        capitalCoords: [18.42, -33.92],
        color: '#495a73',
        climateStatus: 'warming',
        summary:
          'Botsvana’nın sentetik elmas üretimindeki küresel liderliği, sıcaklığa dayanıklı kuantum işlemci plakalarına dönüştü. Mozambik’in Maputo ve Beira limanları yükselen Hint Okyanusu dalgalarına karşı çelik-mercan setlerle tahkim edildi.',
        keyEvent:
          'Gaborone’de ilk oda sıcaklığına yakın çalışan sentetik elmas kuantum çip prototipi tanıtıldı.',
        currency: 'Kap-Pula Kuantum Parası',
        flagCode: 'KKT',
        metrics: {
          populationMillions: 258,
          techIndex: 71,
          qualityOfLife: 67,
          autonomyIndex: 74,
          climateResilience: 60,
          aiGovernance: 38,
          gdpPerCapitaK: 20.5,
          seaLevelImpactM: 0.62,
        },
      },
      2056: {
        era: 2056,
        name: 'Güney Afrika Kuantum Ön-Federasyonu',
        regimeType: 'Bilimsel-Ekonomik Federasyon',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#425570',
        climateStatus: 'engineered-haven',
        summary:
          'Saint Helena’dan Hint Okyanusu kıyısına uzanan derin deniz kabloları, Afrika’nın güney ucunu Güney Amerika ve Antarktika üsleriyle yüksek hızlı lazer optiğinde birleştirdi. 2066’da kurulacak Ümit Burnu Kuantum & Elmas-Çip Birliği’nin anayasal taslağı kabul edildi.',
        keyEvent:
          'Angola–Namibya–Güney Afrika kıyılarında dev güneş enerjili deniz suyu arıtma koridoru açıldı.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'GAK',
        metrics: {
          populationMillions: 286,
          techIndex: 76,
          qualityOfLife: 72,
          autonomyIndex: 77,
          climateResilience: 67,
          aiGovernance: 50,
          gdpPerCapitaK: 29.8,
          seaLevelImpactM: 1.05,
        },
      },
    },
  },

  {
    id: 'madagaskar-hint-2026',
    continent: 'africa-antarctica',
    baseName: 'Hint Okyanusu Ada Topluluğu',
    legacyCountries2026: [
      'Madagaskar',
      'Mauritius',
      'Seyşeller',
      'Komorlar',
    ],
    centerCoords: [47.2, -18.7],
    minEra: 2026,
    maxEra: 2046,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Batı Hint Okyanusu Ada Birliği',
        regimeType: 'Denizci Ada Devletleri İşbirliği',
        capital: 'Antananarivo / Port Louis',
        capitalCoords: [47.51, -18.88],
        color: '#50827a',
        climateStatus: 'submerged-risk',
        summary:
          'Benzersiz endemik bitki örtüsüne sahip Madagaskar, Mauritius’un gelişmiş finans ve biyo-araştırma altyapısı ile Seyşeller ve Komorlar’ın mavi ekonomi tecrübesini bir araya getiriyor. Tropikal siklonlara karşı ortak iklim izleme ve resif restorasyonu öncelik kazanıyor.',
        keyEvent:
          'Dört ada devleti, Hint Okyanusu’nda genetik çeşitlilik ve deniz biyo-tıp veri bankası kurulması kararını aldı.',
        currency: 'Ada Rupisi / Ariary Sepeti',
        flagCode: 'HIA',
        metrics: {
          populationMillions: 35,
          techIndex: 44,
          qualityOfLife: 53,
          autonomyIndex: 66,
          climateResilience: 45,
          aiGovernance: 10,
          gdpPerCapitaK: 4.9,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Hint Okyanusu Biyo-İnovasyon Paktı',
        regimeType: 'Bölgesel Deniz ve Biyoteknoloji Birliği',
        capital: 'Port Louis / Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#43857a',
        climateStatus: 'submerged-risk',
        summary:
          'Madagaskar’ın yüksek platolarındaki serin iklim, uluslararası yaşlanma karşıtı ve nadir hastalık kliniklerinin dikkatini çekti. Mauritius’un sıkı etik denetim yasaları, bölgeyi dünyanın en güvenilir izole klinik araştırma merkezine çevirdi.',
        keyEvent:
          'Madagaskar’ın eşsiz endemik florasından elde edilen üç yeni hücresel onarım molekülü küresel onay aldı.',
        currency: 'Biyo-Ada Rupisi',
        flagCode: 'HIB',
        metrics: {
          populationMillions: 42,
          techIndex: 55,
          qualityOfLife: 61,
          autonomyIndex: 72,
          climateResilience: 54,
          aiGovernance: 24,
          gdpPerCapitaK: 11.2,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Lemuria Tıp & Resif Konfederasyonu',
        regimeType: 'Özerk Biyo-Tıp Konfederasyonu',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#37897e',
        climateStatus: 'engineered-haven',
        summary:
          'Yükselen denizlere karşı Seyşeller ve Komorlar’da biyo-çimentolu mercan bariyerleri yükseltilirken, Madagaskar kıtadan doğal izolasyonuyla sıfır-salgın biyo-güvenlik bölgesi ilan edildi. Küresel araştırma fonları yüksek dağ laboratuvarlarına akın ediyor.',
        keyEvent:
          'Dört ada devleti, 2056’da tam egemen biyo-tıp araştırma adası statüsüne geçmek için Lemuria Şartı’nı imzaladı.',
        currency: 'Lemuria Kredisi',
        flagCode: 'LTR',
        metrics: {
          populationMillions: 49,
          techIndex: 63,
          qualityOfLife: 67,
          autonomyIndex: 77,
          climateResilience: 64,
          aiGovernance: 38,
          gdpPerCapitaK: 21.6,
          seaLevelImpactM: 0.62,
        },
      },
    },
  },

  // =========================================================================
  // 2056–2126 BÜYÜK GELECEK BLOKLARI (ZORUNLU BLOK ID'LERİ)
  // =========================================================================
  {
    id: 'sahra-helios-yesil',
    continent: 'africa-antarctica',
    baseName: 'Sahra Helios Yeşil Koridoru',
    legacyCountries2026: [
      'Fas',
      'Cezayir',
      'Tunus',
      'Libya',
      'Mısır',
      'Batı Sahra',
    ],
    centerCoords: [11.8, 27.2],
    minEra: 2066,
    maxEra: 2126,
    snapshots: {
      2066: {
        era: 2066,
        name: 'Sahra Helios Yeşil Koridoru',
        regimeType: 'Federal Ekolojik-Enerji Cumhuriyeti',
        capital: 'Helios-Cezayir (Tamanrasset)',
        capitalCoords: [5.52, 22.79],
        color: '#c2882b',
        climateStatus: 'greening',
        summary:
          'Cebelitarık Akıllı Hidro-Barajı Avrupa ve Kuzey Afrika elektriğinin %30’unu sağlarken, dev güneş aynaları Akdeniz ve Atlantik’ten çekilen arıtılmış suyu antik çöl havzalarına taşıyor. İlk 400.000 kilometrekarelik kurak kum alanı şimdiden yoğun tarım ve orman örtüsüne kavuştu.',
        keyEvent:
          'Sahra Helios Yeşil Koridoru’nun ilk 400.000 km²’lik yapay vaha kuşağı resmi olarak tarıma açıldı.',
        currency: 'Helios Altın-Enerji Kredisi',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 322,
          techIndex: 75,
          qualityOfLife: 74,
          autonomyIndex: 78,
          climateResilience: 71,
          aiGovernance: 58,
          gdpPerCapitaK: 36.4,
          seaLevelImpactM: 1.48,
        },
      },
      2076: {
        era: 2076,
        name: 'Sahra Helios Federasyonu',
        regimeType: 'Federal Ekolojik-Enerji Cumhuriyeti',
        capital: 'Helios-Tamanrasset',
        capitalCoords: [5.52, 22.79],
        color: '#a49b24',
        climateStatus: 'greening',
        summary:
          'Yüzlerce kilometrelik tuzdan arındırılmış yeraltı su kanalları buharlaşmayı azaltarak Fizan, Tanezruft ve Batı Sahra’da yeni mikro-iklim yağış döngüleri başlattı. Kahire’nin kuzeyindeki kıyı deltası dev amfibi kanallarla güvenceye alındı.',
        keyEvent:
          'Eski Sahra kumulları üzerinde ilk bölgesel yaz yağmuru sistemi yapay zeka meteoroloji ağıyla doğrulandı.',
        currency: 'Helios Kredisi',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 351,
          techIndex: 81,
          qualityOfLife: 78,
          autonomyIndex: 81,
          climateResilience: 78,
          aiGovernance: 67,
          gdpPerCapitaK: 52.8,
          seaLevelImpactM: 1.88,
        },
      },
      2086: {
        era: 2086,
        name: 'Sahra Helios Yeşil Federasyonu',
        regimeType: 'İklim-Mühendisliği Federasyonu',
        capital: 'Helios-Tamanrasset',
        capitalCoords: [5.52, 22.79],
        color: '#6a994e',
        climateStatus: 'greening',
        summary:
          'Sahra’nın yeşerme oranı %15 eşiğini geçti; binlerce yıl önce kurumuş olan Tamanrasset ve İrharhar nehir yatakları güneş enerjili pompalarla yeniden akıyor. Gündüzleri dev güneş şemsiyelerinin gölgesinde zeytin, hurma ve dikey tahıl bahçeleri yükseliyor.',
        keyEvent:
          'Sahra’nın yeşerme oranı %15’i aştı; kurutulmuş antik nehir yataklarında on iki yeni vaha şehri açıldı.',
        currency: 'Helios Kredisi',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 374,
          techIndex: 86,
          qualityOfLife: 82,
          autonomyIndex: 84,
          climateResilience: 84,
          aiGovernance: 74,
          gdpPerCapitaK: 71.2,
          seaLevelImpactM: 2.22,
        },
      },
      2096: {
        era: 2096,
        name: 'Sahra Helios Yeşil Birliği',
        regimeType: 'İklim-Mühendisliği Federasyonu',
        capital: 'Yeni İskenderiye / Helios',
        capitalCoords: [5.52, 22.79],
        color: '#4a934a',
        climateStatus: 'greening',
        summary:
          'Mağrip’ten Kızıldeniz’e uzanan gölgelemeli hızlı ray hattı Akdeniz limanlarını iç vaha üniversitelerine 90 dakikada bağlıyor. Tarımsal üretim fazlası Avrupa ve Orta Doğu’nun yeraltı kubbe şehirlerine düzenli olarak ihraç ediliyor.',
        keyEvent:
          'Kuzey Sahra’daki karbon yutan bambu ve akasya kuşakları yıllık 1,4 milyar ton CO₂ emilim kapasitesine ulaştı.',
        currency: 'Yeşil Helios',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 386,
          techIndex: 89,
          qualityOfLife: 85,
          autonomyIndex: 86,
          climateResilience: 88,
          aiGovernance: 79,
          gdpPerCapitaK: 89.5,
          seaLevelImpactM: 2.48,
        },
      },
      2106: {
        era: 2106,
        name: 'Yeşil Sahra Helios Cumhuriyeti',
        regimeType: 'Otonom Biyo-Enerji Federasyonu',
        capital: 'Helios-Tamanrasset',
        capitalCoords: [5.52, 22.79],
        color: '#2d8a5e',
        climateStatus: 'greening',
        summary:
          'Yüzyılın en iddialı ekolojik zaferi gerçekleşti: Sahra Çölü’nün tam %22’si yapay nehirler, tuzdan arındırılmış lagünler ve çok katmanlı orman kuşaklarıyla kalıcı yeşil alana dönüştürüldü. Küresel soğuma trendine en büyük bölgesel katkıyı bu zümrüt koridor sağlıyor.',
        keyEvent:
          'Tarihi eşik: Sahra Çölü’nün %22’si yapay nehir ve orman kuşağına dönüştürülerek küresel net negatif hedefi aşıldı.',
        currency: 'Yeşil Helios',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 388,
          techIndex: 92,
          qualityOfLife: 88,
          autonomyIndex: 88,
          climateResilience: 92,
          aiGovernance: 83,
          gdpPerCapitaK: 106.4,
          seaLevelImpactM: 2.66,
        },
      },
      2116: {
        era: 2116,
        name: 'Yeşil Sahra Helios Cumhuriyeti',
        regimeType: 'Otonom Biyo-Enerji Federasyonu',
        capital: 'Helios-Tamanrasset',
        capitalCoords: [5.52, 22.79],
        color: '#1f8a66',
        climateStatus: 'greening',
        summary:
          'İkinci nesil şeffaf fotonik tarım kubbeleri hem güneş ışığını elektriğe çeviriyor hem de altındaki bahçeleri 24°C serinlikte tutuyor. Kuzey Afrika’nın kıyı kentleri ile iç vahaları arasındaki kültürel ve bilimsel göç tersine dönerek genç araştırmacıları Sahra’ya çekiyor.',
        keyEvent:
          'Tanca’dan İskenderiye’ye uzanan 4.200 km’lik yeraltı tatlı su halkası tam otomasyona bağlandı.',
        currency: 'Yeşil Helios',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 384,
          techIndex: 94,
          qualityOfLife: 90,
          autonomyIndex: 89,
          climateResilience: 94,
          aiGovernance: 86,
          gdpPerCapitaK: 118.6,
          seaLevelImpactM: 2.75,
        },
      },
      2126: {
        era: 2126,
        name: 'Sahra Helios Zümrüt Federasyonu',
        regimeType: 'Karbon-Negatif Enerji ve Ekoloji Birliği',
        capital: 'Helios-Tamanrasset',
        capitalCoords: [5.52, 22.79],
        color: '#158062',
        climateStatus: 'greening',
        summary:
          '2026’nın kavurucu çöl imgesi artık tarih kitaplarında kaldı: %27’si yeşeren Sahra, gezegenin en üretken güneş tarlası, tatlı su mühendisliği okulu ve yenileyici tarım laboratuvarı. Akdeniz’e bakan amfibi Nil ve Kartaca şehirleri bin yıllık mirası 2126 mühendisliğiyle birleştiriyor.',
        keyEvent:
          '2126 Yüzüncü Yıl Raporu: Sahra’nın %27’si kalıcı orman-tarım ekosistemine kavuştu, göçmen türler geri döndü.',
        currency: 'Yeşil Helios',
        flagCode: 'SHY',
        metrics: {
          populationMillions: 380,
          techIndex: 95,
          qualityOfLife: 92,
          autonomyIndex: 90,
          climateResilience: 95,
          aiGovernance: 88,
          gdpPerCapitaK: 128.5,
          seaLevelImpactM: 2.8,
        },
      },
    },
  },

  {
    id: 'abidjan-lagos-hiperkoridor',
    continent: 'africa-antarctica',
    baseName: 'Abidjan-Lagos Hiper-Koridoru',
    legacyCountries2026: [
      'Güney Nijerya',
      'Gana',
      'Fildişi Sahili',
      'Togo',
      'Benin',
      'Senegal',
      'Sierra Leone',
      'Liberya',
      'Gine',
      'Gambiya',
      'Gine-Bissau',
      'Yeşil Burun Adaları',
    ],
    centerCoords: [-2.4, 7.6],
    minEra: 2066,
    maxEra: 2126,
    snapshots: {
      2066: {
        era: 2066,
        name: 'Abidjan-Lagos Hiper-Koridoru',
        regimeType: 'Metropoliten Kültür & Tekno-Federasyonu',
        capital: 'Lagos-Abidjan (İkiz Metropol)',
        capitalCoords: [3.38, 6.52],
        color: '#c95d36',
        climateStatus: 'submerged-risk',
        summary:
          '8,5° Kuzey hattının güneyindeki dinamik Nijerya eyaletleriyle on bir Atlantik-Körfez ülkesinin birleşmesi sonucu 900 kilometrelik kesintisiz genç bir mega-kent doğdu. Dünyanın en yüksek genç yaratıcı yoğunluğuna sahip bu koridor, sanal gerçeklik sineması, müzik ve mobil kuantum tasarımında küresel merkez haline geldi.',
        keyEvent:
          'Güney Nijerya’nın katılımıyla 900 km’lik Abidjan-Lagos Hiper-Koridoru tek yüksek hızlı metro ve kültür bölgesi oldu.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 542,
          techIndex: 78,
          qualityOfLife: 72,
          autonomyIndex: 80,
          climateResilience: 67,
          aiGovernance: 60,
          gdpPerCapitaK: 29.4,
          seaLevelImpactM: 1.48,
        },
      },
      2076: {
        era: 2076,
        name: 'Abidjan-Lagos Yaratıcı Hiper-Koridoru',
        regimeType: 'Metropoliten Kültür & Tekno-Federasyonu',
        capital: 'Yeni Lagos Lagünü',
        capitalCoords: [3.38, 6.52],
        color: '#cc5834',
        climateStatus: 'submerged-risk',
        summary:
          'Eski kıyı mahallelerinin etrafında yükselen modüler yüzen stüdyo adaları, +1,88 metrelik deniz yükselmesini estetik bir kanal mimarisine çevirdi. Dakar’dan Port Harcourt’a uzanan maglev hattı genç sanatçı ve yazılımcıları 90 dakikalık tek bir kampüste buluşturuyor.',
        keyEvent:
          'Nollywood-Abidjan Ortak Holografik Stüdyo Ağı yıllık izlenme ve etkileşim sayısında eski Hollywood’u geride bıraktı.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 598,
          techIndex: 83,
          qualityOfLife: 76,
          autonomyIndex: 83,
          climateResilience: 73,
          aiGovernance: 68,
          gdpPerCapitaK: 46.8,
          seaLevelImpactM: 1.88,
        },
      },
      2086: {
        era: 2086,
        name: 'Abidjan-Lagos Mega-Kültür Birliği',
        regimeType: 'Ağ Tipi Şehir-Federasyonu',
        capital: 'Abidjan / Akra / Lagos',
        capitalCoords: [-4.03, 5.36],
        color: '#cf5236',
        climateStatus: 'engineered-haven',
        summary:
          'Abidjan-Lagos mega-kenti dünyanın en kalabalık genç kültür, müzik ve sinema başkenti seçildi. Yeşil Burun Adaları’ndan Gine Körfezi’ne uzanan dev okyanus dalga kırıcıları, aynı zamanda bölgenin biyolojik mercan ve alg çiftliklerine ev sahipliği yapıyor.',
        keyEvent:
          'Abidjan-Lagos Hiper-Koridoru resmen dünyanın en büyük genç kültür ve sinema başkenti unvanını kazandı.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 644,
          techIndex: 88,
          qualityOfLife: 81,
          autonomyIndex: 86,
          climateResilience: 79,
          aiGovernance: 75,
          gdpPerCapitaK: 67.5,
          seaLevelImpactM: 2.22,
        },
      },
      2096: {
        era: 2096,
        name: 'Abidjan-Lagos Hiper-Koridoru',
        regimeType: 'Ağ Tipi Şehir-Federasyonu',
        capital: 'Lagos-Abidjan',
        capitalCoords: [1.22, 6.13],
        color: '#c44e35',
        climateStatus: 'engineered-haven',
        summary:
          'Nüfus artışı zirvesine yaklaşırken konut krizi dikey ahşap-bambu biyo-kök kulelerle aşıldı. 2090’ların sonunda Afrika’nın dijital telif gelirleri ve açık kaynak tasarım pazarı koridoru Avrupa ve Doğu Asya ile eşit refah düzeyine taşıdı.',
        keyEvent:
          'Gine Körfezi boyunca uzanan 1.200 km’lik amfibi mangrov ve güneş seti +2,5m fırtına kabarmasını başarıyla karşıladı.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 672,
          techIndex: 91,
          qualityOfLife: 85,
          autonomyIndex: 88,
          climateResilience: 84,
          aiGovernance: 80,
          gdpPerCapitaK: 88.2,
          seaLevelImpactM: 2.48,
        },
      },
      2106: {
        era: 2106,
        name: 'Abidjan-Lagos Hiper-Koridoru',
        regimeType: 'Çok Merkezli Kültür-Tekno Federasyonu',
        capital: 'Abidjan-Lagos Ekseni',
        capitalCoords: [1.22, 6.13],
        color: '#be4a35',
        climateStatus: 'engineered-haven',
        summary:
          'Yüz milyonlarca çok dilli yurttaşın yaşadığı koridor, dünya dışı kolonilerin sanat, mimari ve eğlence içeriğinin ana üreticisi konumunda. Mars ve Selene-1’den canlı bağlanan konserler her akşam Akra ve Lagos lagün meydanlarını dolduruyor.',
        keyEvent:
          'İlk Dünya–Selene–Mars eşzamanlı VR müzik festivali 1,8 milyar katılımcıyla Abidjan’dan yönetildi.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 678,
          techIndex: 94,
          qualityOfLife: 88,
          autonomyIndex: 90,
          climateResilience: 88,
          aiGovernance: 84,
          gdpPerCapitaK: 108.4,
          seaLevelImpactM: 2.66,
        },
      },
      2116: {
        era: 2116,
        name: 'Abidjan-Lagos Küresel Kültür Ağı',
        regimeType: 'Çok Merkezli Kültür-Tekno Federasyonu',
        capital: 'Abidjan-Lagos Ekseni',
        capitalCoords: [1.5, 6.1],
        color: '#b84a39',
        climateStatus: 'engineered-haven',
        summary:
          'Abidjan-Lagos kültürel ağı küresel müzik, tasarım ve VR sinemanın %42’sini tek başına üretiyor. Okyanustan kazanılmış yüzen üniversite kampüsleri, insansı robot otomasyonunun serbest bıraktığı milyonlarca genci felsefe, tasarım ve deniz ekolojisine yönlendiriyor.',
        keyEvent:
          'Küresel VR sinema ve dijital müzik üretiminin %42’si Abidjan-Lagos açık sanat kooperatiflerinden çıktı.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 662,
          techIndex: 96,
          qualityOfLife: 90,
          autonomyIndex: 91,
          climateResilience: 91,
          aiGovernance: 87,
          gdpPerCapitaK: 124.2,
          seaLevelImpactM: 2.75,
        },
      },
      2126: {
        era: 2126,
        name: 'Abidjan-Lagos Hiper-Koridoru',
        regimeType: 'Amfibi Metropoliten Kültür Cumhuriyeti',
        capital: 'Lagos-Abidjan (Birleşik Lagün)',
        capitalCoords: [1.22, 6.13],
        color: '#b24739',
        climateStatus: 'engineered-haven',
        summary:
          '2026’dan yüz yıl sonra Gine Körfezi’nin kesintisiz 900 kilometrelik kentsel dokusu, +2,8 metrelik sabit deniz seviyesinin üzerinde nefes alan kanallar, güneş yelkenli çatılar ve canlı duvarlarla parlıyor. İnsanlığın en canlı, en genç ve en üretken sanat-teknoloji medeniyeti burada atıyor.',
        keyEvent:
          'Yüzüncü Yıl Dakar–Lagos kültür maratonu 300’den fazla amfibi kıyı şehrinde aynı anda kutlandı.',
        currency: 'Afro-Eco',
        flagCode: 'ALH',
        metrics: {
          populationMillions: 645,
          techIndex: 97,
          qualityOfLife: 92,
          autonomyIndex: 92,
          climateResilience: 93,
          aiGovernance: 89,
          gdpPerCapitaK: 136.0,
          seaLevelImpactM: 2.8,
        },
      },
    },
  },

  {
    id: 'sahel-enerji-federasyonu',
    continent: 'africa-antarctica',
    baseName: 'Sahel Enerji Federasyonu',
    legacyCountries2026: [
      'Kuzey Nijerya',
      'Nijer',
      'Mali',
      'Burkina Faso',
      'Çad',
      'Moritanya',
      'Sudan',
      'Güney Sudan',
    ],
    centerCoords: [12.4, 14.2],
    minEra: 2066,
    maxEra: 2126,
    snapshots: {
      2066: {
        era: 2066,
        name: 'Sahel Enerji Federasyonu',
        regimeType: 'Federal Enerji ve Akifer Birliği',
        capital: 'Kano-Niamey (Eş Başkent)',
        capitalCoords: [8.52, 12.0],
        color: '#c8963e',
        climateStatus: 'greening',
        summary:
          '8,5° Kuzey enlemi üzerindeki Nijerya enerji eyaletleri, Nijer, Mali, Burkina Faso, Çad, Moritanya ve iki Sudan’la birleşerek gezegenin en büyük rüzgar-güneş batarya federasyonunu kurdu. Derin fosil akifer merkezleri, çölleşmeyi tersine çeviren akıllı sulama ağlarına hayat veriyor.',
        keyEvent:
          'Kuzey Nijerya’nın katılımıyla Sahel Enerji Federasyonu resmen kuruldu; 2 TWh’lik ilk termal-batarya ağı açıldı.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 556,
          techIndex: 66,
          qualityOfLife: 65,
          autonomyIndex: 77,
          climateResilience: 66,
          aiGovernance: 52,
          gdpPerCapitaK: 24.2,
          seaLevelImpactM: 0.34,
        },
      },
      2076: {
        era: 2076,
        name: 'Sahel Enerji & Batarya Federasyonu',
        regimeType: 'Federal Enerji ve Akifer Birliği',
        capital: 'Kano',
        capitalCoords: [8.52, 12.0],
        color: '#c28e35',
        climateStatus: 'greening',
        summary:
          'Moritanya rüzgar türbinlerinden Hartum güneş kulelerine uzanan dev doğru akım hattı, gündüz toplanan enerjiyi kıtanın tamamına ve Güney Avrupa’ya gece boyunca gönderiyor. Çad Gölü havzası akıllı su paylaşımıyla eski bereketli kıyılarına kavuşuyor.',
        keyEvent:
          'Sahel Federasyonu, Afrika kıtasının toplam gece elektrik ihtiyacının %58’ini tek başına depolamaya başladı.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 598,
          techIndex: 73,
          qualityOfLife: 70,
          autonomyIndex: 80,
          climateResilience: 73,
          aiGovernance: 62,
          gdpPerCapitaK: 39.8,
          seaLevelImpactM: 0.44,
        },
      },
      2086: {
        era: 2086,
        name: 'Sahel Enerji Federasyonu',
        regimeType: 'Yüksek Özerkli Enerji Federasyonu',
        capital: 'Kano-Niamey',
        capitalCoords: [8.52, 12.0],
        color: '#bc882d',
        climateStatus: 'greening',
        summary:
          'Büyük Yeşil Duvar artık kesintisiz bir tarım-ormancılık kemerine dönüştü. Göçebe çobanlık geleneği, uydu güdümlü mera dronları ve güneş enerjili mobil veteriner klinikleriyle 21. yüzyılın en dirençli ekolojik ekonomilerinden birine evrildi.',
        keyEvent:
          'Kano-Hartum-Nuakşot yüksek hızlı yük maglevi devreye girdi; çöl batarya ihracatı 400 milyar doları aştı.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 628,
          techIndex: 79,
          qualityOfLife: 75,
          autonomyIndex: 83,
          climateResilience: 79,
          aiGovernance: 70,
          gdpPerCapitaK: 57.6,
          seaLevelImpactM: 0.52,
        },
      },
      2096: {
        era: 2096,
        name: 'Sahel Enerji & Akifer Federasyonu',
        regimeType: 'Yüksek Özerkli Enerji Federasyonu',
        capital: 'Niamey-Kano',
        capitalCoords: [2.11, 13.51],
        color: '#b48227',
        climateStatus: 'greening',
        summary:
          'Sahra Helios Yeşil Koridoru ile ortaklaşa işletilen yeraltı su tünelleri, Timbuktu ve Agadez çevresinde yeniden göller oluşturdu. Ucuz ve sınırsız enerji, Sahel’de dünyanın en verimli yeşil çelik ve sentetik yakıt dökümhanelerini büyüttü.',
        keyEvent:
          'Çad Gölü yüzölçümü 2026 seviyesinin üç katına çıkarak Sahel’in yeni tatlı su ve balıkçılık başkenti oldu.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 642,
          techIndex: 84,
          qualityOfLife: 79,
          autonomyIndex: 85,
          climateResilience: 84,
          aiGovernance: 76,
          gdpPerCapitaK: 75.4,
          seaLevelImpactM: 0.58,
        },
      },
      2106: {
        era: 2106,
        name: 'Sahel Enerji Federasyonu',
        regimeType: 'Otonom Enerji & Tarım Konfederasyonu',
        capital: 'Kano',
        capitalCoords: [8.52, 12.0],
        color: '#ae7c24',
        climateStatus: 'greening',
        summary:
          'Sahel’in devasa tuz-eriyik ve sodyum batarya vadileri, yeryüzünün küresel enerji dengeleyicisi konumunda. Güney Sudan’daki Sudd sulak alanları biyosfer statüsüyle korunurken, çevresindeki dikey alg ve tahıl çiftlikleri yüz milyonları besliyor.',
        keyEvent:
          'Sahel–Sahra ortak şebekesi küresel karasal depolama kapasitesinin %35’ine ulaşarak yeni enerji standardı oldu.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 632,
          techIndex: 88,
          qualityOfLife: 83,
          autonomyIndex: 87,
          climateResilience: 88,
          aiGovernance: 81,
          gdpPerCapitaK: 91.2,
          seaLevelImpactM: 0.62,
        },
      },
      2116: {
        era: 2116,
        name: 'Sahel Enerji Federasyonu',
        regimeType: 'Otonom Enerji & Tarım Konfederasyonu',
        capital: 'Kano',
        capitalCoords: [8.52, 12.0],
        color: '#a87620',
        climateStatus: 'greening',
        summary:
          'Güneş fırtınalarına tam dayanıklı yeraltı dağıtım galerileri, kıtalararası yeşil hidrojen ve elektrik takasının bel kemiği. Eski kurak kasabalar gölgelikli avlular ve su kuleleriyle mimari tasarım ödülleri topluyor.',
        keyEvent:
          'Agadez Güneş Enstitüsü’nün geliştirdiği toz tutmayan kendini onaran perovskite cam paneller tüm dünyaya ihraç edildi.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 614,
          techIndex: 90,
          qualityOfLife: 86,
          autonomyIndex: 88,
          climateResilience: 91,
          aiGovernance: 84,
          gdpPerCapitaK: 103.5,
          seaLevelImpactM: 0.65,
        },
      },
      2126: {
        era: 2126,
        name: 'Sahel Enerji & Vaha Federasyonu',
        regimeType: 'Karbon-Negatif Enerji Federasyonu',
        capital: 'Kano-Niamey',
        capitalCoords: [8.52, 12.0],
        color: '#a2711c',
        climateStatus: 'greening',
        summary:
          'Bir yüzyıl önce "iklim kırılganlığı" ile anılan Sahel, artık insanlığın en büyük batarya kasası ve rüzgar-güneş başkenti. Yeşil savan kuşakları, modern akifer şehirleri ve kadim sözlü kültürün dijital arşivleri kıtanın kalbinde dengeli bir refah kuruyor.',
        keyEvent:
          'Sahel Enerji Federasyonu 2126’da sıfır fosil, sıfır kesinti ve %100 akifer yenilenme hedefine ulaştı.',
        currency: 'Watt-Dinar',
        flagCode: 'SEF',
        metrics: {
          populationMillions: 595,
          techIndex: 92,
          qualityOfLife: 88,
          autonomyIndex: 89,
          climateResilience: 93,
          aiGovernance: 86,
          gdpPerCapitaK: 112.4,
          seaLevelImpactM: 0.68,
        },
      },
    },
  },

  {
    id: 'dogu-afrika-biyo',
    continent: 'africa-antarctica',
    baseName: 'Doğu Afrika Biyo-Federasyonu',
    legacyCountries2026: [
      'Kenya',
      'Etiyopya',
      'Tanzanya',
      'Uganda',
      'Ruanda',
      'Burundi',
      'Somali',
      'Somaliland',
      'Cibuti',
      'Eritre',
    ],
    centerCoords: [38.0, 2.0],
    minEra: 2056,
    maxEra: 2126,
    snapshots: {
      2056: {
        era: 2056,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Federal Bilim ve Uzay Birliği',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#247ba0',
        climateStatus: 'greening',
        summary:
          'On ülke ve bölge, Büyük Yarık’ın jeotermal gücü ile Ekvator’un uzay fırlatma üstünlüğünü tek çatı altında birleştirdi. Ortak para birimi ve Nairobi Uzay Borsası’nın açılmasıyla Doğu Afrika, gezegenin yörünge lojistiğine yön veren başlıca finansal aktör oldu.',
        keyEvent:
          'Doğu Afrika Biyo-Federasyonu ortak para birimini ve küresel Nairobi Uzay Borsası’nı resmen açtı.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 530,
          techIndex: 75,
          qualityOfLife: 71,
          autonomyIndex: 79,
          climateResilience: 70,
          aiGovernance: 52,
          gdpPerCapitaK: 26.8,
          seaLevelImpactM: 0.85,
        },
      },
      2066: {
        era: 2066,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Federal Bilim ve Uzay Birliği',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#1e7699',
        climateStatus: 'greening',
        summary:
          'Kilimanjaro’nun kuzey eteklerindeki ana ankraj istasyonu ve 36.000 kilometrelik karbon nanotüp kablosu tamamlanmaya yaklaştı. Kızıldeniz Fotonik Adası ile kurulan derin optik ağ, Nairobi Uzay Borsası’nı milisaniye altı hızla tüm dünyaya bağlıyor.',
        keyEvent:
          'Kilimanjaro Yörünge Asansörü’nün ilk insansız denge ağırlığı ve test kabini jeostatik yörüngeye ulaştı.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 584,
          techIndex: 82,
          qualityOfLife: 76,
          autonomyIndex: 83,
          climateResilience: 76,
          aiGovernance: 63,
          gdpPerCapitaK: 44.5,
          seaLevelImpactM: 1.12,
        },
      },
      2076: {
        era: 2076,
        name: 'Doğu Afrika Yörünge & Biyo-Federasyonu',
        regimeType: 'Federal Uzay-Teknoloji Cumhuriyeti',
        capital: 'Nairobi / Kilimanjaro Kapısı',
        capitalCoords: [37.35, -3.06],
        color: '#1b6f94',
        climateStatus: 'engineered-haven',
        summary:
          '2072’de hizmete giren Kilimanjaro Yörünge Asansörü insanlık tarihinin en büyük altyapı sıçramasını yaptı: yörüngeye kargo çıkarma maliyeti kilogram başına 40 dolara indi. Addis Ababa ve Kigali, Mars ve Ay tarım modüllerinin tohumlarını tasarlayan biyo-laboratuvarlarla dolup taşıyor.',
        keyEvent:
          '2072’de açılan Kilimanjaro Yörünge Asansörü kargo maliyetini kg başına 40 dolara indirerek uzay çağını demokratikleştirdi.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 632,
          techIndex: 90,
          qualityOfLife: 82,
          autonomyIndex: 87,
          climateResilience: 81,
          aiGovernance: 72,
          gdpPerCapitaK: 68.4,
          seaLevelImpactM: 1.4,
        },
      },
      2086: {
        era: 2086,
        name: 'Doğu Afrika Yörünge & Biyo-Federasyonu',
        regimeType: 'Federal Uzay-Teknoloji Cumhuriyeti',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#1c768e',
        climateStatus: 'engineered-haven',
        summary:
          'Mombasa, Zanzibar ve Berbera limanları otonom kargo filolarıyla yörünge asansörüne sürekli ham madde taşıyor. Somali kıyıları yükselen denizlere karşı amfibi dalgakıran ve balık çiftliği halkalarıyla dünyaca ünlü bir mavi ekonomi örneği sergiliyor.',
        keyEvent:
          'Sıla-L5 O’Neill silindirinin çelik ve botanik modüllerinin %60’ı Kilimanjaro asansöründen yukarı çekildi.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 668,
          techIndex: 93,
          qualityOfLife: 86,
          autonomyIndex: 89,
          climateResilience: 85,
          aiGovernance: 77,
          gdpPerCapitaK: 89.2,
          seaLevelImpactM: 1.66,
        },
      },
      2096: {
        era: 2096,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Federal Uzay-Teknoloji Cumhuriyeti',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#197888',
        climateStatus: 'engineered-haven',
        summary:
          'Nairobi Uzay Borsası artık Dünya, Ay ve Mars tahvillerinin aynı anda işlem gördüğü başlıca küresel merkez. Viktorya Gölü çevresi tamamen yenilenebilir biyo-tarım ve ekoturizm bölgesi olarak korunurken, yüksek dağ şeritlerinde dünyanın en temiz elektrikli kentleri sıralanıyor.',
        keyEvent:
          'Nairobi Uzay Borsası’nın yıllık işlem hacmi Londra, Tokyo ve Yeni Doggerland’ın toplamını yakaladı.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 685,
          techIndex: 95,
          qualityOfLife: 89,
          autonomyIndex: 91,
          climateResilience: 88,
          aiGovernance: 82,
          gdpPerCapitaK: 109.6,
          seaLevelImpactM: 1.86,
        },
      },
      2106: {
        era: 2106,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Çok-Gezegenli Lojistik Federasyonu',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#137781',
        climateStatus: 'engineered-haven',
        summary:
          'Yörünge asansöründen geçen yıllık yük miktarı iki milyon tonu aştı. Arusha ve Moshi’deki tırmanış istasyonları her hafta binlerce bilim insanını, sanatçıyı ve mühendisi Sıla-L5 ve Selene-1’e uğurlarken, Nairobi borsası hiç kapanmadan çalışıyor.',
        keyEvent:
          'Kilimanjaro Yörünge Asansörü yıllık 2 milyon ton kargo eşiğini geçti; Nairobi borsası 7/24 kesintisiz işliyor.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 680,
          techIndex: 97,
          qualityOfLife: 91,
          autonomyIndex: 92,
          climateResilience: 91,
          aiGovernance: 85,
          gdpPerCapitaK: 126.4,
          seaLevelImpactM: 2.02,
        },
      },
      2116: {
        era: 2116,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Çok-Gezegenli Lojistik Federasyonu',
        capital: 'Nairobi',
        capitalCoords: [36.82, -1.29],
        color: '#107677',
        climateStatus: 'engineered-haven',
        summary:
          'Europa-Derin görevine gönderilen biyolojik alg yaşam destek üniteleri Etiyopya ve Uganda üniversitelerinde üretildi. Yüksek irtifada çalışan ikinci paralel karbon-elmas kablo için montaj robotları 36.000 kilometrelik hatta mekik dokuyor.',
        keyEvent:
          'Europa buz altı okyanusu için tasarlanan kapalı devre biyo-yaşam kapsülleri Kigali ve Addis Ababa’dan yörüngeye çıkarıldı.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 668,
          techIndex: 98,
          qualityOfLife: 93,
          autonomyIndex: 93,
          climateResilience: 93,
          aiGovernance: 88,
          gdpPerCapitaK: 138.8,
          seaLevelImpactM: 2.1,
        },
      },
      2126: {
        era: 2126,
        name: 'Doğu Afrika Biyo-Federasyonu',
        regimeType: 'Gezegenlerarası Köprü Federasyonu',
        capital: 'Nairobi / Kilimanjaro Kapısı',
        capitalCoords: [37.35, -3.06],
        color: '#0f766e',
        climateStatus: 'engineered-haven',
        summary:
          'İkinci paralel kablonun hizmete girmesiyle Kilimanjaro Yörünge Asansörü, insanlığın gökyüzüne açılan ikiz kapısı haline geldi. Büyük Yarık Vadisi’nin yeşil savanları ile üst atmosferdeki elmas asansör kabinleri 2126’nın en simgesel görüntüsünü oluşturuyor.',
        keyEvent:
          'Kilimanjaro Yörünge Asansörü’nün 2. paralel kablosu devreye alınarak insanlı asansör kapasitesi üç katına çıkarıldı.',
        currency: 'Yörünge Şilini',
        flagCode: 'DAB',
        metrics: {
          populationMillions: 655,
          techIndex: 98,
          qualityOfLife: 94,
          autonomyIndex: 94,
          climateResilience: 94,
          aiGovernance: 90,
          gdpPerCapitaK: 148.0,
          seaLevelImpactM: 2.14,
        },
      },
    },
  },

  {
    id: 'kongo-biyo-kalkan',
    continent: 'africa-antarctica',
    baseName: 'Kongo Biyo-Bilgisayar Kalkanı',
    legacyCountries2026: [
      'Kongo Demokratik Cumhuriyeti',
      'Kongo Cumhuriyeti',
      'Gabon',
      'Kamerun',
      'Orta Afrika Cumhuriyeti',
      'Ekvator Ginesi',
      'São Tomé ve Príncipe',
    ],
    centerCoords: [19.8, -0.6],
    minEra: 2056,
    maxEra: 2126,
    snapshots: {
      2056: {
        era: 2056,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Ekolojik Teknoloji Konfederasyonu',
        capital: 'Kinşasa-Brazavil (İkiz Kubbe)',
        capitalCoords: [15.27, -4.32],
        color: '#1b5e43',
        climateStatus: 'biosphere-shield',
        summary:
          'Yedi Orta Afrika ülkesi, gezegenin en büyük karbon kasası ile biyolojik hesaplama devrimini birleştiren Kongo Biyo-Bilgisayar Kalkanı’nı ilan etti. Küresel karbon temettüsü gelirleri ilk trilyon dolarlık egemen fonu aşarak yurttaşlara yüksek temel gelir ve evrensel sağlık getirdi.',
        keyEvent:
          'Kongo Biyo-Bilgisayar Kalkanı, küresel karbon temettüsü gelirleriyle ilk trilyon dolarlık egemen fonu aştı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 268,
          techIndex: 66,
          qualityOfLife: 70,
          autonomyIndex: 82,
          climateResilience: 86,
          aiGovernance: 48,
          gdpPerCapitaK: 28.4,
          seaLevelImpactM: 0.65,
        },
      },
      2066: {
        era: 2066,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Ekolojik Teknoloji Konfederasyonu',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#186346',
        climateStatus: 'biosphere-shield',
        summary:
          'Yağmur ormanı ağacının üstünde süzülen sıfır-gürültülü biyo-dronlar her ağaç gövdesinin karbon dengesini gerçek zamanlı kaydediyor. Büyük Inga enerjisiyle çalışan biyolojik sunucu çiftlikleri, geleneksel silikon veri merkezlerinden bin kat daha az ısı yayarak orman dokusuna uyum sağlıyor.',
        keyEvent:
          'Yağmur ormanı biyo-sensör ağı ile ilk canlı protein bellek kümesi Libreville yakınlarında devreye alındı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 298,
          techIndex: 74,
          qualityOfLife: 77,
          autonomyIndex: 85,
          climateResilience: 90,
          aiGovernance: 60,
          gdpPerCapitaK: 47.6,
          seaLevelImpactM: 0.88,
        },
      },
      2076: {
        era: 2076,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Karbon-Temettü Biyosfer Federasyonu',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#156145',
        climateStatus: 'biosphere-shield',
        summary:
          'Verdea (Amazon) ile kurulan ikiz biyosfer anlaşması küresel iklim müzakerelerinde iki orman devini en güçlü dengeleyiciye dönüştürdü. Kongo halkı karbon temettüsü sayesinde dünyanın en düşük çalışma saatleriyle en yüksek eğitim ve refah oranlarından birine ulaştı.',
        keyEvent:
          'Kongo ve Verdea (Amazon), küresel karbon fiyatını ortaklaşa belirleyen İkiz Akciğerler Antlaşması’nı imzaladı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 322,
          techIndex: 81,
          qualityOfLife: 83,
          autonomyIndex: 88,
          climateResilience: 93,
          aiGovernance: 70,
          gdpPerCapitaK: 72.4,
          seaLevelImpactM: 1.08,
        },
      },
      2086: {
        era: 2086,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Karbon-Temettü Biyosfer Federasyonu',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#125e43',
        climateStatus: 'biosphere-shield',
        summary:
          'Orman tabanındaki yeraltı miselyum ağlarını andıran fiber-biyolojik ağ, Kamerun’dan Katanga’ya uzanan şehirleri tek bir canlı bilgisayara dönüştürdü. Geleneksel kerestecilik tamamen tarihe karıştı; kesintisiz orman dokusu 2026 sınırlarının %18 ötesine genişledi.',
        keyEvent:
          'Kongo yağmur ormanı örtüsü 2026 yüzölçümünü %18 aşarak biyosfer genişleme rekoru kırdı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 336,
          techIndex: 86,
          qualityOfLife: 87,
          autonomyIndex: 90,
          climateResilience: 95,
          aiGovernance: 77,
          gdpPerCapitaK: 96.5,
          seaLevelImpactM: 1.24,
        },
      },
      2096: {
        era: 2096,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Biyosfer-Egemen Hesaplama Cumhuriyeti',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#0f5c41',
        climateStatus: 'biosphere-shield',
        summary:
          'Doğal yağmur suyundan beslenen ağaç tepesi araştırma şehirlerinde bilim insanları DNA veri saklama ve nöromorfik protein çipleri geliştiriyor. Her yurttaş doğumdan itibaren Kongo Egemen Karbon Fonu’nun eşit paydaşı.',
        keyEvent:
          'São Tomé ve Libreville veri düğümleri, insan genom arşivi yedeklemesini silikon yerine canlı DNA moleküllerine taşıdı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 342,
          techIndex: 90,
          qualityOfLife: 90,
          autonomyIndex: 91,
          climateResilience: 96,
          aiGovernance: 82,
          gdpPerCapitaK: 118.2,
          seaLevelImpactM: 1.36,
        },
      },
      2106: {
        era: 2106,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Biyosfer-Egemen Hesaplama Cumhuriyeti',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#106646',
        climateStatus: 'biosphere-shield',
        summary:
          'Silikon sonrası çağın kalbi artık Orta Afrika’da atıyor: Kongo Biyo-Bilgisayar Kalkanı, canlı protein sunucularını ilk kez kıtalararası kuantum ağa bağladı. Bu sunucular kendi kendini onarıyor ve yapay zeka modellerini dev soğutma tesisleri olmadan eğitiyor.',
        keyEvent:
          'Kongo Biyo-Bilgisayar Kalkanı, canlı protein sunucularını ilk kez kıtalararası ağa bağlayarak silikon çağını kapattı.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 338,
          techIndex: 94,
          qualityOfLife: 92,
          autonomyIndex: 92,
          climateResilience: 97,
          aiGovernance: 86,
          gdpPerCapitaK: 136.4,
          seaLevelImpactM: 1.44,
        },
      },
      2116: {
        era: 2116,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Biyosfer-Egemen Hesaplama Cumhuriyeti',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#106b49',
        climateStatus: 'biosphere-shield',
        summary:
          'Küresel yapay zeka işlem gücünün yaklaşık üçte biri Kongo ormanlarının serin gölgeliğindeki organik çip kümelerinde akıyor. Bölge, yüksek refahla doğayla bütünleşmenin birbirini dışlamadığının dünyadaki en canlı kanıtı.',
        keyEvent:
          'Organik protein düğümleri sayesinde küresel veri merkezi enerji tüketimi %62 geriledi.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 332,
          techIndex: 95,
          qualityOfLife: 94,
          autonomyIndex: 93,
          climateResilience: 98,
          aiGovernance: 89,
          gdpPerCapitaK: 147.8,
          seaLevelImpactM: 1.49,
        },
      },
      2126: {
        era: 2126,
        name: 'Kongo Biyo-Bilgisayar Kalkanı',
        regimeType: 'Biyosfer-Egemen Hesaplama Cumhuriyeti',
        capital: 'Kinşasa-Brazavil',
        capitalCoords: [15.27, -4.32],
        color: '#10704b',
        climateStatus: 'biosphere-shield',
        summary:
          '2126’da Orta Afrika, kişi başı gelirde dünyanın en müreffeh beş bölgesinden biri. Yağmur ormanlarının canlı nefesini protein-hesaplama zekasıyla birleştiren Kongo, hem gezegenin akciğerlerini hem de dijital hafızasının hesaplama motorunu barındırıyor.',
        keyEvent:
          'Biyo-Karbon Fonu’nun 70. yılında Kongo yurttaşları küresel iklim dengesini korumanın kesintisiz refah modelini tescilledi.',
        currency: 'Biyo-Karbon Frangı',
        flagCode: 'KBK',
        metrics: {
          populationMillions: 325,
          techIndex: 96,
          qualityOfLife: 95,
          autonomyIndex: 94,
          climateResilience: 98,
          aiGovernance: 91,
          gdpPerCapitaK: 156.2,
          seaLevelImpactM: 1.52,
        },
      },
    },
  },

  {
    id: 'umit-burnu-kuantum',
    continent: 'africa-antarctica',
    baseName: 'Ümit Burnu Kuantum & Elmas-Çip Birliği',
    legacyCountries2026: [
      'Güney Afrika',
      'Namibya',
      'Botsvana',
      'Zimbabve',
      'Zambiya',
      'Angola',
      'Mozambik',
      'Malavi',
      'Lesotho',
      'Esvatini',
      'Saint Helena',
    ],
    centerCoords: [24.0, -22.2],
    minEra: 2066,
    maxEra: 2126,
    snapshots: {
      2066: {
        era: 2066,
        name: 'Ümit Burnu Kuantum & Elmas-Çip Birliği',
        regimeType: 'Tekno-Sanayi Federasyonu',
        capital: 'Cape Town / Gaborone',
        capitalCoords: [18.42, -33.92],
        color: '#43567a',
        climateStatus: 'engineered-haven',
        summary:
          'On bir güney ülke ve ada, yüksek saflıkta sentetik elmas işlemciler üreten Ümit Burnu Kuantum & Elmas-Çip Birliği çatısında birleşti. Geleneksel silikonun sınırlarına dayanan dünyada, Cape Town ve Gaborone laboratuvarları oda sıcaklığında çalışan elmas kuantum çiplerini seri üretime aldı.',
        keyEvent:
          'Ümit Burnu Kuantum & Elmas-Çip Birliği ilk ticari sentetik elmas işlemci serisini küresel pazara sürdü.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 314,
          techIndex: 82,
          qualityOfLife: 76,
          autonomyIndex: 81,
          climateResilience: 72,
          aiGovernance: 62,
          gdpPerCapitaK: 39.2,
          seaLevelImpactM: 1.48,
        },
      },
      2076: {
        era: 2076,
        name: 'Ümit Burnu Kuantum Birliği',
        regimeType: 'Tekno-Sanayi Federasyonu',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#3f5270',
        climateStatus: 'engineered-haven',
        summary:
          'Sentetik elmas tabanlı çipler yüksek radyasyona dayanıklı olduğu için Ay ve Mars kolonilerinin vazgeçilmez standardına dönüştü. Angola’nın derin su hidro-enerji tesisleri ve Namib Çölü güneş aynaları üretim tesislerini %100 temiz elektrikle besliyor.',
        keyEvent:
          'Ares-Prime ve Selene-1 üsleri radyasyon zırhlı tüm kontrol bilgisayarlarını Ümit Burnu elmas işlemcileriyle yeniledi.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 336,
          techIndex: 87,
          qualityOfLife: 80,
          autonomyIndex: 84,
          climateResilience: 78,
          aiGovernance: 70,
          gdpPerCapitaK: 58.6,
          seaLevelImpactM: 1.88,
        },
      },
      2086: {
        era: 2086,
        name: 'Ümit Burnu Kuantum Birliği',
        regimeType: 'Federal Bilim ve Üretim Birliği',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#364f6b',
        climateStatus: 'engineered-haven',
        summary:
          'Masa Dağı gölgesindeki kıyı setleri +2,2m deniz seviyesine karşı yeşil amfibi bahçelerle bütünleşti. Karoo radyo-teleskop ağı artık uzaydaki dört insan yerleşimini birbirine bağlayan derin uzay lazer iletişim kalesi olarak çalışıyor.',
        keyEvent:
          'Saint Helena–Cape Town–Patagonya üçgeninde sıfır-kayıplı kuantum şifreleme omurgası açıldı.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 352,
          techIndex: 91,
          qualityOfLife: 84,
          autonomyIndex: 86,
          climateResilience: 83,
          aiGovernance: 76,
          gdpPerCapitaK: 81.4,
          seaLevelImpactM: 2.22,
        },
      },
      2096: {
        era: 2096,
        name: 'Ümit Burnu Kuantum Birliği',
        regimeType: 'Federal Bilim ve Üretim Birliği',
        capital: 'Cape Town / Gaborone',
        capitalCoords: [18.42, -33.92],
        color: '#324c6b',
        climateStatus: 'engineered-haven',
        summary:
          'Antarktika Bilim ve İnsanlık Arşivi Cumhuriyeti’nin en yakın yüksek teknoloji tedarikçisi ve lojistik ortağı Cape Town oldu. Lusaka, Harare ve Maputo’daki robotik üretim kampüsleri tüm güney yarımkürenin hassas optik aygıtlarını imal ediyor.',
        keyEvent:
          'Antarktika’daki İnsanlık Tohum Kasası’nın soğuk kuantum kilit sistemleri Gaborone’de üretilip teslim edildi.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 360,
          techIndex: 93,
          qualityOfLife: 87,
          autonomyIndex: 88,
          climateResilience: 87,
          aiGovernance: 81,
          gdpPerCapitaK: 102.8,
          seaLevelImpactM: 2.48,
        },
      },
      2106: {
        era: 2106,
        name: 'Ümit Burnu Kuantum Birliği',
        regimeType: 'Federal Bilim ve Üretim Birliği',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#2e4a6c',
        climateStatus: 'engineered-haven',
        summary:
          'Lesotho dağlarında kurulan soğuk yeraltı sunucu galerileri ile Mozambik Kanalı’ndaki yüzen rüzgar çiftlikleri bölgeyi tam enerji bağımsızlığına ulaştırdı. Sentetik elmas çiplerin organik nöro-köprülerle birleştiği melez işlemci çağı burada şekilleniyor.',
        keyEvent:
          'Europa sondaj görevine giden otonom sondaların elmas kuantum beyinleri Karoo laboratuvarından sertifikalandı.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 356,
          techIndex: 95,
          qualityOfLife: 89,
          autonomyIndex: 90,
          climateResilience: 90,
          aiGovernance: 84,
          gdpPerCapitaK: 119.5,
          seaLevelImpactM: 2.66,
        },
      },
      2116: {
        era: 2116,
        name: 'Ümit Burnu Kuantum Birliği',
        regimeType: 'Federal Bilim ve Üretim Birliği',
        capital: 'Cape Town',
        capitalCoords: [18.42, -33.92],
        color: '#2c4a6e',
        climateStatus: 'engineered-haven',
        summary:
          'Güney yarımkürenin lazer veri hattı Cape Town’u Patagonya, Antarktika ve Outback İç Denizi’ne anında bağlıyor. Okavango Deltası ve Kruger kuşağı, insan müdahalesiz otonom yaban koridorları olarak dünyaca ünlü araştırma alanlarına dönüştü.',
        keyEvent:
          'Ümit Burnu–Patagonya–Antarktika üçgeninde küresel güney derin uzay teleskop interferometresi aktif oldu.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 350,
          techIndex: 96,
          qualityOfLife: 91,
          autonomyIndex: 91,
          climateResilience: 92,
          aiGovernance: 87,
          gdpPerCapitaK: 132.4,
          seaLevelImpactM: 2.75,
        },
      },
      2126: {
        era: 2126,
        name: 'Ümit Burnu Kuantum & Elmas-Çip Birliği',
        regimeType: 'Federal Kuantum-Sanayi Cumhuriyeti',
        capital: 'Cape Town / Gaborone',
        capitalCoords: [18.42, -33.92],
        color: '#284566',
        climateStatus: 'engineered-haven',
        summary:
          '2126’da dünyanın ve yörünge kolonilerinin neredeyse tüm dayanıklı kuantum çekirdekleri Ümit Burnu’ndan çıkıyor. Atlantik ve Hint okyanuslarının buluştuğu bu çelik-mavi sahil medeniyeti, madencilik geçmişini saf kristal hesaplama sanatına dönüştürmüş durumda.',
        keyEvent:
          '100 milyonuncu radyasyon dayanıklı elmas kuantum çekirdeği Mars ve Europa istasyonlarına teslim edildi.',
        currency: 'Elmas Kuantum Birimi',
        flagCode: 'UBK',
        metrics: {
          populationMillions: 345,
          techIndex: 97,
          qualityOfLife: 93,
          autonomyIndex: 92,
          climateResilience: 94,
          aiGovernance: 89,
          gdpPerCapitaK: 142.0,
          seaLevelImpactM: 2.8,
        },
      },
    },
  },

  {
    id: 'madagaskar-biyo-tip',
    continent: 'africa-antarctica',
    baseName: 'Madagaskar Biyo-Tıp Adası',
    legacyCountries2026: [
      'Madagaskar',
      'Mauritius',
      'Seyşeller',
      'Komorlar',
    ],
    centerCoords: [47.4, -18.9],
    minEra: 2056,
    maxEra: 2126,
    snapshots: {
      2056: {
        era: 2056,
        name: 'Madagaskar Biyo-Tıp Araştırma Adası',
        regimeType: 'İzole Biyo-Tıp Özerk Bölgesi',
        capital: 'Antananarivo / Port Louis',
        capitalCoords: [47.51, -18.88],
        color: '#2f8f83',
        climateStatus: 'biosphere-shield',
        summary:
          'Doğal deniz izolasyonunu benzersiz bir biyo-güvenlik avantajına çeviren dört ada devleti, küresel yaşam uzatma ve hücresel yenilenme tıbbının başkenti oldu. Adada 140 yeni longevity kliniği açılırken tüm kıyı şeridi sıkı biyolojik karantina protokolleriyle korunuyor.',
        keyEvent:
          'Madagaskar izole biyo-tıp araştırma adası ilan edildi; 140 yeni uzun ömür ve gen onarımı kliniği açıldı.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 56,
          techIndex: 70,
          qualityOfLife: 74,
          autonomyIndex: 82,
          climateResilience: 71,
          aiGovernance: 49,
          gdpPerCapitaK: 31.8,
          seaLevelImpactM: 1.05,
        },
      },
      2066: {
        era: 2066,
        name: 'Madagaskar Biyo-Tıp & Longevity Birliği',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#2a9688',
        climateStatus: 'biosphere-shield',
        summary:
          'Yüz elli yıllık sağlıklı ömür eşiğine odaklanan hücresel gençleştirme deneyleri, adanın yüksek yayla kampüslerinde şeffaf uluslararası etik gözetiminde sürüyor. Mauritius ve Seyşeller’deki mercan koruma bariyerleri okyanus seviyesine rağmen kıyı köylerini güvende tutuyor.',
        keyEvent:
          'Endemik baobab ve orkide enzimlerinden üretilen telomer dengeleme kürü klinik faz III başarısını duyurdu.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 63,
          techIndex: 78,
          qualityOfLife: 81,
          autonomyIndex: 85,
          climateResilience: 77,
          aiGovernance: 60,
          gdpPerCapitaK: 52.4,
          seaLevelImpactM: 1.48,
        },
      },
      2076: {
        era: 2076,
        name: 'Madagaskar Biyo-Tıp Cumhuriyeti',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#2a9d8f',
        climateStatus: 'biosphere-shield',
        summary:
          'Yeni Zelanda Biyo-Güvenlik Sığınağı ile kurulan kardeş laboratuvar ağı, küresel uzun ömür lisanslarının ortak standartlarını belirledi. Madagaskar’ın doğal orman rezervleri %40 genişletilerek lemurlar ve yüzlerce nadir tür mutlak güvence altına alındı.',
        keyEvent:
          'Madagaskar ve Yeni Zelanda, 130+ yıl sağlıklı yaşam protokolünü düşük gelirli ülkelere açık erişimle açtı.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 68,
          techIndex: 84,
          qualityOfLife: 86,
          autonomyIndex: 87,
          climateResilience: 83,
          aiGovernance: 69,
          gdpPerCapitaK: 74.6,
          seaLevelImpactM: 1.88,
        },
      },
      2086: {
        era: 2086,
        name: 'Madagaskar Biyo-Tıp Sığınağı',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#29958e',
        climateStatus: 'biosphere-shield',
        summary:
          'Ortalama yaşam beklentisinin adada 118 yılı aşmasıyla eğitim ve emeklilik döngüleri yeniden yazıldı: insanlar yetmiş yaşında yeni üniversitelere başlıyor. Tropikal fırtınaların şiddetine rağmen yeraltı enerji depoları ve biyo-kubbe hastaneler sıfır kesintiyle çalışıyor.',
        keyEvent:
          'Adada ortalama sağlıklı yaşam beklentisi 118 yılı geçerek Dünya üzerindeki en yüksek karasal değer oldu.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 71,
          techIndex: 88,
          qualityOfLife: 90,
          autonomyIndex: 89,
          climateResilience: 87,
          aiGovernance: 76,
          gdpPerCapitaK: 92.8,
          seaLevelImpactM: 2.22,
        },
      },
      2096: {
        era: 2096,
        name: 'Madagaskar Biyo-Tıp Cumhuriyeti',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#2b9092',
        climateStatus: 'biosphere-shield',
        summary:
          'Kişiye özel yapay organ basımı ve nöro-dejeneratif hastalıkların tamamen ortadan kaldırılması, Hint Okyanusu adalarını dünya çapında saygın bir şifa vahasına dönüştürdü. Deniz ulaşımı tamamen sessiz hidrojen-yelkenli gemilerle yapılıyor.',
        keyEvent:
          'Dünyanın ilk tam hücresel bellek-destekleyici beyin yenilenme terapisi Antananarivo’da onaylandı.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 72,
          techIndex: 91,
          qualityOfLife: 92,
          autonomyIndex: 90,
          climateResilience: 90,
          aiGovernance: 81,
          gdpPerCapitaK: 109.4,
          seaLevelImpactM: 2.48,
        },
      },
      2106: {
        era: 2106,
        name: 'Madagaskar Biyo-Tıp Cumhuriyeti',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo / Port Louis',
        capitalCoords: [47.51, -18.88],
        color: '#2d8e94',
        climateStatus: 'biosphere-shield',
        summary:
          'Uzaydaki düşük yerçekimli yaşamla insan kemik ve damar yapısının uyumunu sağlayan gen düzenlemeleri burada geliştirilip Kilimanjaro üzerinden Mars ve Selene-1’e gönderiliyor. Komorlar’ın volkanik toprakları nadir tıbbi alg üretiminin merkezi oldu.',
        keyEvent:
          'Uzay kolonileri için geliştirilen mikro-yerçekimi kemik koruma aşısı Mars ve Ay nüfusuna uygulandı.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 71,
          techIndex: 93,
          qualityOfLife: 94,
          autonomyIndex: 91,
          climateResilience: 92,
          aiGovernance: 85,
          gdpPerCapitaK: 121.6,
          seaLevelImpactM: 2.66,
        },
      },
      2116: {
        era: 2116,
        name: 'Madagaskar Biyo-Tıp Cumhuriyeti',
        regimeType: 'İzole Biyo-Tıp Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#308d95',
        climateStatus: 'biosphere-shield',
        summary:
          'Yüz yıldan uzun süre önce kurulan genetik kütüphane, bugün Europa ve derin okyanus ekosistemlerinden gelen yeni mikrobiyal imzaları karşılaştırmakta kullanılıyor. Doğal ormanlar adanın tüm yağış rejimini koruyarak sakin ve uzun bir yaşam ritmi sunuyor.',
        keyEvent:
          'Europa-Derin’den iletilen kimyasal biyo-imzaların ilk hücresel karşılaştırması Madagaskar laboratuvarında yapıldı.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 69,
          techIndex: 94,
          qualityOfLife: 95,
          autonomyIndex: 92,
          climateResilience: 94,
          aiGovernance: 87,
          gdpPerCapitaK: 129.2,
          seaLevelImpactM: 2.75,
        },
      },
      2126: {
        era: 2126,
        name: 'Madagaskar Biyo-Tıp Sığınağı',
        regimeType: 'Küresel Şifa ve Uzun Ömür Cumhuriyeti',
        capital: 'Antananarivo',
        capitalCoords: [47.51, -18.88],
        color: '#318e96',
        climateStatus: 'biosphere-shield',
        summary:
          '2126’da Hint Okyanusu’nun zümrüt-turkuaz adalar topluluğu, hem doğal evrim hazinesini koruyan hem de insan ömrünü 130 yıla yakın sağlıklı bir ortalamaya taşıyan tarafsız bir tıp sığınağı. Karantina iskeleleri, sakin yeşil tepeleri ve yüksek yaşam kalitesiyle eşsiz bir ada medeniyeti.',
        keyEvent:
          'Madagaskar ve bağlı adalarda 128 yıl karasal sağlıklı yaşam ortalaması resmen tescillendi.',
        currency: 'Lemuria Biyo-Kredisi',
        flagCode: 'MBT',
        metrics: {
          populationMillions: 68,
          techIndex: 95,
          qualityOfLife: 96,
          autonomyIndex: 93,
          climateResilience: 95,
          aiGovernance: 89,
          gdpPerCapitaK: 134.0,
          seaLevelImpactM: 2.8,
        },
      },
    },
  },

  // =========================================================================
  // ANTARKTİKA: ANTLAŞMA DÖNEMİ → EGEMEN BİLİM CUMHURİYETİ
  // =========================================================================
  {
    id: 'antarktika-antlasma-bolgesi',
    continent: 'africa-antarctica',
    baseName: 'Antarktika Antlaşma Bölgesi',
    legacyCountries2026: [
      'Antarktika',
      'Fransız Güney ve Antarktika Toprakları',
      'Heard ve McDonald Adaları',
    ],
    centerCoords: [0.0, -78.5],
    minEra: 2026,
    maxEra: 2086,
    snapshots: {
      2026: {
        era: 2026,
        name: 'Antarktika Uluslararası Antlaşma Bölgesi',
        regimeType: 'Çok Uluslu Bilimsel Statüko',
        capital: 'McMurdo / Concordia (Dönüşümlü)',
        capitalCoords: [166.66, -77.84],
        color: '#5b7b9a',
        climateStatus: 'polar-thaw',
        summary:
          '1959 Antarktika Antlaşması uyarınca askeri faaliyetlerden ve maden aramalarından arındırılan kıta, 40’tan fazla uluslararası araştırma üssüne ev sahipliği yapıyor. Buz çekirdeği arşivleri, atmosfer tarihinin en güvenilir kaydını insanlık için saklıyor.',
        keyEvent:
          'Uluslararası araştırma üsleri ortak tohum ve buz çekirdeği veri ağını tek çatı altında birleştirdi.',
        currency: 'Araştırma Takası (Uluslararası)',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.005,
          techIndex: 72,
          qualityOfLife: 62,
          autonomyIndex: 48,
          climateResilience: 66,
          aiGovernance: 22,
          gdpPerCapitaK: 65.0,
          seaLevelImpactM: 0.0,
        },
      },
      2036: {
        era: 2036,
        name: 'Antarktika Ortak Koruma Kuşağı',
        regimeType: 'Genişletilmiş Bilimsel Konsorsiyum',
        capital: 'McMurdo',
        capitalCoords: [166.66, -77.84],
        color: '#557799',
        climateStatus: 'polar-thaw',
        summary:
          'Batı Antarktika ve yarımada kıyılarındaki buz sahanlıklarının hızlanan çözülmesi, bilim istasyonlarını otonom sensör ve buzul altı robotik denizaltılarla donatılmaya itti. 2034 Güneş Fırtınası sonrası kutuptaki derin buz içi soğuk veri silolarına ilgi arttı.',
        keyEvent:
          'Vostok ve Concordia altında ilk derin buz çekirdeği destekli soğuk yedekleme kapsülü test edildi.',
        currency: 'Uluslararası Bilim Fonu',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.007,
          techIndex: 76,
          qualityOfLife: 66,
          autonomyIndex: 52,
          climateResilience: 69,
          aiGovernance: 32,
          gdpPerCapitaK: 74.0,
          seaLevelImpactM: 0.28,
        },
      },
      2046: {
        era: 2046,
        name: 'Antarktika Derin Arşiv Bölgesi',
        regimeType: 'Çok Uluslu Bilimsel Statüko',
        capital: 'Concordia',
        capitalCoords: [123.35, -75.1],
        color: '#4f7396',
        climateStatus: 'polar-thaw',
        summary:
          '40’a yakın üs, 2048 Madrid Çevre Protokolü gözden geçirme süreci öncesinde madencilik yasağının kalıcı hale getirilmesi için ortak cephe oluşturdu. Fransız Güney Adaları ile Heard ve McDonald Adaları dev okyanus gözlem istasyonlarına çevrildi.',
        keyEvent:
          '2048 protokolü arifesinde 38 araştırma istasyonu "Antarktika Kalıcı Bilim Mirası" deklarasyonunu yayınladı.',
        currency: 'Uluslararası Bilim Fonu',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.011,
          techIndex: 80,
          qualityOfLife: 70,
          autonomyIndex: 58,
          climateResilience: 73,
          aiGovernance: 42,
          gdpPerCapitaK: 82.0,
          seaLevelImpactM: 0.62,
        },
      },
      2056: {
        era: 2056,
        name: 'Antarktika Arşiv & Tohum Bölgesi',
        regimeType: 'Uluslararası Bilimsel Vesayet',
        capital: 'McMurdo-Scott',
        capitalCoords: [166.66, -77.84],
        color: '#4b7094',
        climateStatus: 'polar-thaw',
        summary:
          'Kıta, soğuk iklim sayesinde küresel bitki tohumlarının ve kültürel DNA kayıtlarının en büyük yedekleme alanına dönüştü. Buzsuz kalan kayalık kıyı şeritlerinde yosun, liken ve ilk seracılık kubbeleri test ediliyor.',
        keyEvent:
          'Kutuplar arası ilk ortak DNA ve kültür tohum kasasının temel galerisi Ross Buz Sahanlığı yakınına oyuldu.',
        currency: 'Bilim Kredisi',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.015,
          techIndex: 83,
          qualityOfLife: 73,
          autonomyIndex: 63,
          climateResilience: 76,
          aiGovernance: 52,
          gdpPerCapitaK: 90.0,
          seaLevelImpactM: 1.05,
        },
      },
      2066: {
        era: 2066,
        name: 'Antarktika Kıyı İstasyonları Paktı',
        regimeType: 'Uluslararası Bilimsel Vesayet',
        capital: 'McMurdo',
        capitalCoords: [166.66, -77.84],
        color: '#466c91',
        climateStatus: 'polar-thaw',
        summary:
          'Yarımada ucundaki yaz sıcaklıkları ilk kez +8°C bandına yaklaşırken üsler arası özerk ulaşım ve rüzgar enerjisi şebekeleri birleştirildi. Kıta, 2091’de süresi dolacak eski antlaşmanın yerine nasıl bir yönetim kurulacağı tartışmalarına sahne oluyor.',
        keyEvent:
          'Patagonya ve Cape Town’dan Antarktika’ya yıl boyunca işleyen otonom buzkıran-kargo hatları açıldı.',
        currency: 'Bilim Kredisi',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.02,
          techIndex: 86,
          qualityOfLife: 76,
          autonomyIndex: 68,
          climateResilience: 79,
          aiGovernance: 62,
          gdpPerCapitaK: 98.0,
          seaLevelImpactM: 1.48,
        },
      },
      2076: {
        era: 2076,
        name: 'Antarktika Bilim Konseyi Vesayeti',
        regimeType: 'Geçiş Dönemi Ortak Konsey',
        capital: 'McMurdo / King George',
        capitalCoords: [-58.96, -62.2],
        color: '#3f6990',
        climateStatus: 'polar-thaw',
        summary:
          'Buzul altı göllerde yapılan otonom sondajlar, milyonlarca yıldır izole kalmış ekstremofil bakteri ekosistemlerini gün yüzüne çıkardı. Üs sakinleri artık mevsimlik görevli değil, aileleriyle kıtada yaşayan kalıcı bilim yurttaşlarına dönüşüyor.',
        keyEvent:
          'Vostok Gölü’nün 4 km altında keşfedilen biyolüminesan mikrobiyal topluluk tüm bilim dünyasını heyecanlandırdı.',
        currency: 'Arşiv Bilim Kredisi',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.028,
          techIndex: 89,
          qualityOfLife: 79,
          autonomyIndex: 74,
          climateResilience: 82,
          aiGovernance: 70,
          gdpPerCapitaK: 108.0,
          seaLevelImpactM: 1.88,
        },
      },
      2086: {
        era: 2086,
        name: 'Antarktika Antlaşma Sonu Geçiş Bölgesi',
        regimeType: 'Çözülen Antlaşma & Özyönetim Hazırlığı',
        capital: 'McMurdo',
        capitalCoords: [166.66, -77.84],
        color: '#39658e',
        climateStatus: 'polar-thaw',
        summary:
          '2091’deki antlaşma yenileme krizi öncesinde büyük devletler arasında kaynak paylaşımı çekişmesi tırmanırken, 40 üssün bilim heyetleri tek sesle tarafsızlık çağrısı yaptı. Yarımada kıyılarındaki öncü biyo-kubbeler yeni egemen cumhuriyetin ilk nüvesini oluşturuyor.',
        keyEvent:
          'Kırk uluslararası araştırma üssü, antlaşmanın yenilenmemesi halinde tarafsız bir cumhuriyet kurma yeminini imzaladı.',
        currency: 'Arşiv Kredisi (Geçiş)',
        flagCode: 'ATB',
        metrics: {
          populationMillions: 0.036,
          techIndex: 91,
          qualityOfLife: 81,
          autonomyIndex: 80,
          climateResilience: 85,
          aiGovernance: 76,
          gdpPerCapitaK: 116.0,
          seaLevelImpactM: 2.22,
        },
      },
    },
  },

  {
    id: 'antarktika-bilim-cumhuriyeti',
    continent: 'africa-antarctica',
    baseName: 'Antarktika Bilim ve İnsanlık Arşivi Cumhuriyeti',
    legacyCountries2026: [
      'Antarktika',
      'Fransız Güney ve Antarktika Toprakları',
      'Heard ve McDonald Adaları',
    ],
    centerCoords: [0.0, -79.2],
    minEra: 2086,
    maxEra: 2126,
    snapshots: {
      2086: {
        era: 2086,
        name: 'Öncü Kıyı Biyo-Kubbeleri (Antarktika)',
        regimeType: 'Özerk Bilim Enklavı Ağı',
        capital: 'Yarımada Biyo-Kubbe 1',
        capitalCoords: [-62.5, -64.5],
        color: '#0284c7',
        climateStatus: 'polar-thaw',
        summary:
          'Buzsuz kalan Antarktika Yarımadası kıyısında ilk kalıcı şeffaf biyo-kubbe kent açıldı. Kutup rüzgarlarıyla ısınan ve hidroponik bahçelerle kendi gıdasını üreten bu öncü enklavlar, 2091 sonrası doğacak bağımsız bilim cumhuriyetinin kurucu meclisine ev sahipliği yapıyor.',
        keyEvent:
          'Buzsuz kalan Antarktika Yarımadası kıyısında ilk kalıcı insan yerleşimi olan Biyo-Kubbe 1 açıldı.',
        currency: 'Arşiv Kredisi',
        flagCode: 'ABC',
        metrics: {
          populationMillions: 0.045,
          techIndex: 92,
          qualityOfLife: 83,
          autonomyIndex: 84,
          climateResilience: 86,
          aiGovernance: 78,
          gdpPerCapitaK: 122.0,
          seaLevelImpactM: 2.22,
        },
      },
      2096: {
        era: 2096,
        name: 'Antarktika Bilim & Arşiv Cumhuriyeti',
        regimeType: 'Egemen Tarafsız Bilim Cumhuriyeti',
        capital: 'Yeni McMurdo (Kubbe Meclisi)',
        capitalCoords: [166.66, -77.84],
        color: '#0369a1',
        climateStatus: 'engineered-haven',
        summary:
          '2091’de Antarktika Antlaşması yenilenmeyince 40 uluslararası araştırma üssü güçlerini birleştirerek Egemen Tarafsız Bilim ve İnsanlık Arşivi Cumhuriyeti’ni ilan etti. Hiçbir ordu barındırmayan bu devlet, insanlık DNA-tohum kasasının ve buzul altı mikrobiyolojinin yegane koruyucusu olarak BM tarafından resmen tanındı.',
        keyEvent:
          '2091’de 40 üssün birleşmesiyle kurulan Antarktika Bilim ve İnsanlık Arşivi Cumhuriyeti uluslararası alanda resmen tanındı.',
        currency: 'Kutup Arşiv Kredisi',
        flagCode: 'ABC',
        metrics: {
          populationMillions: 0.18,
          techIndex: 95,
          qualityOfLife: 88,
          autonomyIndex: 92,
          climateResilience: 90,
          aiGovernance: 84,
          gdpPerCapitaK: 148.0,
          seaLevelImpactM: 2.48,
        },
      },
      2106: {
        era: 2106,
        name: 'Antarktika Bilim & Arşiv Cumhuriyeti',
        regimeType: 'Egemen Tarafsız Bilim Cumhuriyeti',
        capital: 'Yeni McMurdo',
        capitalCoords: [166.66, -77.84],
        color: '#0284c7',
        climateStatus: 'engineered-haven',
        summary:
          'Ross ve Weddell kıyılarındaki on dört kubbeli kent, soğuk iklim sayesinde aşırı düşük enerjiyle çalışan kuantum arşiv kütüphanelerini işletiyor. Fransız Güney Adaları ve Heard-McDonald açıklarında okyanus sıcaklığı ve akıntı dengesini izleyen otonom şamandıra duvarları yükseliyor.',
        keyEvent:
          'Buzul altı göllerden toplanan ekstremofil mikroorganizmalar, Europa-Derin görevinin biyoloji eğitim setine dahil edildi.',
        currency: 'Kutup Arşiv Kredisi',
        flagCode: 'ABC',
        metrics: {
          populationMillions: 0.28,
          techIndex: 97,
          qualityOfLife: 91,
          autonomyIndex: 95,
          climateResilience: 93,
          aiGovernance: 88,
          gdpPerCapitaK: 174.0,
          seaLevelImpactM: 2.66,
        },
      },
      2116: {
        era: 2116,
        name: 'Antarktika Bilim & Arşiv Cumhuriyeti',
        regimeType: 'Egemen Tarafsız Bilim Cumhuriyeti',
        capital: 'Yeni McMurdo',
        capitalCoords: [166.66, -77.84],
        color: '#0891b2',
        climateStatus: 'engineered-haven',
        summary:
          'Patagonya-Antarktika lazer veri kablosu tüm güney yarımküreyi 12 milisaniye gecikmeyle insanlığın ana tohum ve bellek arşivine bağladı. Kıtada doğan ilk kuşak "Buz Çağı Çocukları", madencilik baskılarına karşı tarafsız bilimsel egemenlik ilkelerini anayasal güvence altında yaşatıyor.',
        keyEvent:
          'Patagonya–Antarktika lazer veri kablosu devreye girerek güney yarımküreyi 12 ms gecikmeyle birbirine bağladı.',
        currency: 'Kutup Arşiv Kredisi',
        flagCode: 'ABC',
        metrics: {
          populationMillions: 0.36,
          techIndex: 98,
          qualityOfLife: 93,
          autonomyIndex: 97,
          climateResilience: 95,
          aiGovernance: 91,
          gdpPerCapitaK: 196.0,
          seaLevelImpactM: 2.75,
        },
      },
      2126: {
        era: 2126,
        name: 'Antarktika Bilim & İnsanlık Arşivi Cumhuriyeti',
        regimeType: 'Egemen Tarafsız Bilim & Arşiv Cumhuriyeti',
        capital: 'Yeni McMurdo (Kubbe Meclisi)',
        capitalCoords: [166.66, -77.84],
        color: '#0ea5e9',
        climateStatus: 'engineered-haven',
        summary:
          '2126’da Antarktika, hiçbir süper güce bağlı olmayan en yüksek güvenilirlikli bilgi kalesi. İnsanlık DNA ve Kültür Tohum Kasası 11 milyon türün eksiksiz haritasını korurken, buzul altı mikrobiyoloji laboratuvarları Europa buz okyanusunun verileriyle insanlığın kozmik kökenlerini çözüyor.',
        keyEvent:
          'İnsanlık DNA ve Kültür Tohum Kasası’nın 2126 sürümü 11 milyon biyolojik türün tam genomunu güvenceye aldı.',
        currency: 'Kutup Arşiv Kredisi',
        flagCode: 'ABC',
        metrics: {
          populationMillions: 0.42,
          techIndex: 99,
          qualityOfLife: 95,
          autonomyIndex: 98,
          climateResilience: 96,
          aiGovernance: 94,
          gdpPerCapitaK: 215.0,
          seaLevelImpactM: 2.8,
        },
      },
    },
  },
];

export const AFRICA_ANTARCTICA_COUNTRIES: CountryTimeline[] = [
  // =========================================================================
  // ANTARKTİKA VE GÜNEY OKYANUS TOPRAKLARI (3)
  // =========================================================================
  {
    key: '010',
    name2026Tr: 'Antarktika',
    name2026En: 'Antarctica',
    localNote:
      '40 uluslararası üs 2091’de antlaşmanın bitimiyle birleşerek İnsanlık DNA ve Tohum Arşivi Cumhuriyeti’ni kurdu.',
    timeline: [
      { fromEra: 2026, blocId: 'antarktika-antlasma-bolgesi' },
      { fromEra: 2096, blocId: 'antarktika-bilim-cumhuriyeti' },
    ],
  },
  {
    key: '260',
    name2026Tr: 'Fransız Güney ve Antarktika Toprakları',
    name2026En: 'Fr. S. Antarctic Lands',
    localNote:
      'Kerguelen ve Crozet adaları güney okyanus iklim radarı ve deniz kuşu biyo-arşivi merkezi olarak cumhuriyete katıldı.',
    timeline: [
      { fromEra: 2026, blocId: 'antarktika-antlasma-bolgesi' },
      { fromEra: 2096, blocId: 'antarktika-bilim-cumhuriyeti' },
    ],
  },
  {
    key: '334',
    name2026Tr: 'Heard ve McDonald Adaları',
    name2026En: 'Heard I. and McDonald Is.',
    localNote:
      'İnsansız volkanik adalar, okyanus akıntısı ve buzul erime verilerini kaydeden otonom istasyon üssüne dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'antarktika-antlasma-bolgesi' },
      { fromEra: 2096, blocId: 'antarktika-bilim-cumhuriyeti' },
    ],
  },

  // =========================================================================
  // KUZEY AFRİKA — SAHRA HELİOS YEŞİL KORİDORU (6)
  // =========================================================================
  {
    key: '012',
    name2026Tr: 'Cezayir',
    name2026En: 'Algeria',
    localNote:
      'Tamanrasset, Sahra Helios Yeşil Koridoru’nun idari kalbi oldu; eski hidrokarbon hatları tatlı su ve hidrojen kanallarına dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },
  {
    key: '434',
    name2026Tr: 'Libya',
    name2026En: 'Libya',
    localNote:
      'Büyük İnsan Yapımı Nehir altyapısı güneş arıtma tesisleriyle genişletilerek Fizan havzasını yeşil tahıl üssüne çevirdi.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },
  {
    key: '504',
    name2026Tr: 'Fas',
    name2026En: 'Morocco',
    localNote:
      'Tanca ve Ouarzazate, Cebelitarık Akıllı Hidro-Barajı ile Sahra’nın dev güneş aynaları arasındaki Avrupa köprüsü oldu.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },
  {
    key: '732',
    name2026Tr: 'Batı Sahra',
    name2026En: 'W. Sahara',
    localNote:
      'Atlantik kıyısındaki sürekli rüzgar ve güneş kuşağı, dev deniz suyu arıtma kanallarının ilk batı giriş kapısı haline geldi.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },
  {
    key: '788',
    name2026Tr: 'Tunus',
    name2026En: 'Tunisia',
    localNote:
      'Kartaca mirası üzerinde yükselen su mühendisliği enstitüleri, Akdeniz’in en gelişmiş tuzdan arındırma kampüslerini yönetiyor.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },
  {
    key: '818',
    name2026Tr: 'Mısır',
    name2026En: 'Egypt',
    localNote:
      'İskenderiye ve Nil Deltası yükselen denize karşı amfibi setlerle tahkim edilirken Batı Çölü yeşil lagünlerle buluştu.',
    timeline: [
      { fromEra: 2026, blocId: 'kuzey-afrika-2026' },
      { fromEra: 2066, blocId: 'sahra-helios-yesil' },
    ],
  },

  // =========================================================================
  // NİJERYA — 2066 GERÇEK @turf/bbox-clip BÖLÜNMESİ (8.5°N) (1)
  // =========================================================================
  {
    key: '566',
    name2026Tr: 'Nijerya',
    name2026En: 'Nigeria',
    localNote:
      '2066’da 8,5° Kuzey enlemi boyunca barışçıl biçimde iki kutba ayrıldı: Lagos kıyı koridoru ile Kano-Sokoto enerji kuşağı.',
    timeline: [
      { fromEra: 2026, blocId: 'nijerya-federal-2026' },
      {
        fromEra: 2066,
        split: [
          {
            blocId: 'abidjan-lagos-hiperkoridor',
            bboxes: [[2.0, 3.0, 15.0, 8.5]],
            subRegionLabel:
              'Güney Nijerya — Lagos Kıyı Teknoloji ve Kültür Kuşağı',
          },
          {
            blocId: 'sahel-enerji-federasyonu',
            bboxes: [[2.0, 8.5, 15.0, 15.0]],
            subRegionLabel:
              'Kuzey Nijerya — Kano-Sokoto Güneş ve Depolama Kuşağı',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BATI AFRİKA — ABİDJAN-LAGOS HİPER-KORİDORU (11)
  // =========================================================================
  {
    key: '132',
    name2026Tr: 'Yeşil Burun Adaları',
    name2026En: 'Cabo Verde',
    localNote:
      'Atlantik rüzgar ve gelgit enerjisiyle çalışan yüzen veri adaları koridorun deniz aşırı iletişim düğümü oldu.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '204',
    name2026Tr: 'Benin',
    name2026En: 'Benin',
    localNote:
      'Cotonou lagünleri yüzen sanat köyleri ve modüler mangrov dalgakıranlarıyla Lagos ve Lomé’yi kesintisiz birleştiriyor.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '270',
    name2026Tr: 'Gambiya',
    name2026En: 'Gambia',
    localNote:
      'Gambiya Nehri havzası yükselen okyanusa karşı biyo-çimento kapaklar ve ekolojik pirinç platformlarıyla donatıldı.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '288',
    name2026Tr: 'Gana',
    name2026En: 'Ghana',
    localNote:
      'Akra, Pan-Afrika tasarım enstitüleri ve kuantum eğitim ağının en büyük genç üniversite metropolüne dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '324',
    name2026Tr: 'Gine',
    name2026En: 'Guinea',
    localNote:
      'Fouta Djallon yaylalarındaki hidroelektrik ve boksit-geri dönüşüm tesisleri hiper-koridorun yeşil alüminyumunu sağlıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '384',
    name2026Tr: 'Fildişi Sahili',
    name2026En: "Côte d'Ivoire",
    localNote:
      'Abidjan, 900 kilometrelik kesintisiz genç kültür koridorunun batı başkenti ve VR sinema stüdyolarının kalbi.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '430',
    name2026Tr: 'Liberya',
    name2026En: 'Liberia',
    localNote:
      'Monrovia’nın tropikal yağmur kalkanı ve otonom kıyı filoları, Batı Afrika’nın sıfır emisyonlu gemi sanayisini taşıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '624',
    name2026Tr: 'Gine-Bissau',
    name2026En: 'Guinea-Bissau',
    localNote:
      'Bijagós takımadaları korunan gelgit biyosferi ve denizcilik ekoloji akademisi olarak dünyadan bilim insanı çekiyor.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '686',
    name2026Tr: 'Senegal',
    name2026En: 'Senegal',
    localNote:
      'Dakar, Atlantik ötesi kuantum fiber kablolarının ve Afrika çağdaş sanat bienallerinin kuzeybatı kapısı.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '694',
    name2026Tr: 'Sierra Leone',
    name2026En: 'Sierra Leone',
    localNote:
      'Freetown’ın doğal derin limanı, elektrikli feribot ağı ve güneş enerjili deniz suyu arıtma üssüne dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },
  {
    key: '768',
    name2026Tr: 'Togo',
    name2026En: 'Togo',
    localNote:
      'Lomé, kıyı boyunca uzanan maglev hattının merkezi aktarma istasyonu ve akıllı lojistik borsası olarak büyüdü.',
    timeline: [
      { fromEra: 2026, blocId: 'bati-afrika-ecowas-2026' },
      { fromEra: 2066, blocId: 'abidjan-lagos-hiperkoridor' },
    ],
  },

  // =========================================================================
  // SAHEL — ENERJİ FEDERASYONU (7)
  // =========================================================================
  {
    key: '148',
    name2026Tr: 'Çad',
    name2026En: 'Chad',
    localNote:
      'Akifer takviyesiyle canlanan Çad Gölü havzası, kıtanın içindeki dev termal güneş bataryalarının kalbine yerleşti.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '466',
    name2026Tr: 'Mali',
    name2026En: 'Mali',
    localNote:
      'Timbuktu’nun kadim el yazmaları dijital kuantum arşivlere aktarılırken Bamako rüzgar-güneş mühendisliği merkezi oldu.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '478',
    name2026Tr: 'Moritanya',
    name2026En: 'Mauritania',
    localNote:
      'Nuakşot’taki rüzgar-güneş destekli yeşil hidrojen ve demir indirgeme tesisleri Atlantik enerjisini ihraç ediyor.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '562',
    name2026Tr: 'Nijer',
    name2026En: 'Niger',
    localNote:
      'Agadez Güneş Enstitüsü ve dev sodyum-eriyik batarya tarlaları, Sahel’in gece boyunca elektrik depolamasını yönetiyor.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '728',
    name2026Tr: 'Güney Sudan',
    name2026En: 'S. Sudan',
    localNote:
      'Sudd sulak alanları koruma altında ekolojik sünger görevi görürken çevredeki güneş çiftlikleri Nil havzasını dengeliyor.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '729',
    name2026Tr: 'Sudan',
    name2026En: 'Sudan',
    localNote:
      'Hartum, Nil enerjisi ve Kızıldeniz arıtma hatlarıyla Sahel şebekesinin doğu dağıtım ve tarım merkezine dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },
  {
    key: '854',
    name2026Tr: 'Burkina Faso',
    name2026En: 'Burkina Faso',
    localNote:
      'Büyük Yeşil Duvar’ın toprak onarım okulları ve kooperatif güneş köyleri kıtanın en dirençli kırsal modelini yarattı.',
    timeline: [
      { fromEra: 2026, blocId: 'sahel-kusagi-2026' },
      { fromEra: 2066, blocId: 'sahel-enerji-federasyonu' },
    ],
  },

  // =========================================================================
  // DOĞU AFRİKA — BİYO-FEDERASYON & YÖRÜNGE ASANSÖRÜ (10)
  // =========================================================================
  {
    key: '108',
    name2026Tr: 'Burundi',
    name2026En: 'Burundi',
    localNote:
      'Tanganika Gölü’nün yüksek su enerjisi ve teraslı tarım kubbeleri, Doğu Afrika’nın gıda güvenliğini güçlendiriyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '231',
    name2026Tr: 'Etiyopya',
    name2026En: 'Ethiopia',
    localNote:
      'Addis Ababa’nın dev hidroelektrik şebekesi ve yüksek dağ botanik laboratuvarları uzay kolonilerinin tohumlarını üretiyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '232',
    name2026Tr: 'Eritre',
    name2026En: 'Eritrea',
    localNote:
      'Massawa güneşli deniz suyu arıtma istasyonları, Kızıldeniz kıyısını iç kesim hızlı tren hatlarına bağlıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '262',
    name2026Tr: 'Cibuti',
    name2026En: 'Djibouti',
    localNote:
      'Babülmendep’teki jeotermal veri istasyonu ve Kızıldeniz Fotonik Adası bağlantısı kıtalararası optik köprüyü yönetiyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '404',
    name2026Tr: 'Kenya',
    name2026En: 'Kenya',
    localNote:
      'Nairobi Uzay Borsası ve Rift Vadisi jeotermal enerji merkeziyle 21. yüzyılın en güçlü uzay-finans başkenti.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '646',
    name2026Tr: 'Ruanda',
    name2026En: 'Rwanda',
    localNote:
      'Kigali, biyo-dron tıbbi dağıtım ağlarının ve kapalı devre uzay kapsülü algoritmalarının tasarım üssüne dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '706',
    name2026Tr: 'Somali',
    name2026En: 'Somalia',
    localNote:
      'Mogadişu ve Kismayo kıyıları amfibi balıkçılık halkaları ve güçlü muson rüzgar türbinleriyle enerji ihraç ediyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '800',
    name2026Tr: 'Uganda',
    name2026En: 'Uganda',
    localNote:
      'Viktorya Gölü çevresindeki biyo-mühendislik enstitüleri yörünge tarım modülleri için kapalı alg sistemleri geliştiriyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: '834',
    name2026Tr: 'Tanzanya',
    name2026En: 'Tanzania',
    localNote:
      '2072’de açılan Kilimanjaro Yörünge Asansörü ve 2126’daki ikiz kablosuyla insanlığın gökyüzüne yükselen ana kapısı.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },
  {
    key: 'NAME:Somaliland',
    name2026Tr: 'Somaliland',
    name2026En: 'Somaliland',
    localNote:
      'Berbera derin deniz limanı, Etiyopya ve yörünge lojistik hatlarına kesintisiz güneş-kargo bağlantısı sunuyor.',
    timeline: [
      { fromEra: 2026, blocId: 'dogu-afrika-2026' },
      { fromEra: 2056, blocId: 'dogu-afrika-biyo' },
    ],
  },

  // =========================================================================
  // ORTA AFRİKA — KONGO BİYO-BİLGİSAYAR KALKANI (7)
  // =========================================================================
  {
    key: '120',
    name2026Tr: 'Kamerun',
    name2026En: 'Cameroon',
    localNote:
      'Douala limanı ve yüksek yayla veri istasyonları, Kongo karbon şebekesinin Atlantik bağlantısını güçlendiriyor.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '140',
    name2026Tr: 'Orta Afrika Cumhuriyeti',
    name2026En: 'Central African Rep.',
    localNote:
      'Korumalı biyosfer ormanları ve otonom drone gözetim kuşağı, karbon temettüsüyle yüksek kırsal refaha ulaştı.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '178',
    name2026Tr: 'Kongo Cumhuriyeti',
    name2026En: 'Congo',
    localNote:
      'Brazavil, nehir üzerinden ekolojik köprülerle Kinşasa’yla birleşerek ikiz biyo-hesaplama başkentini oluşturdu.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '180',
    name2026Tr: 'Kongo Demokratik Cumhuriyeti',
    name2026En: 'Dem. Rep. Congo',
    localNote:
      'Büyük Inga enerjisi ve dünyanın en geniş yağmur ormanı karbon kasasıyla protein-hesaplama çağının süper gücü.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '226',
    name2026Tr: 'Ekvator Ginesi',
    name2026En: 'Eq. Guinea',
    localNote:
      'Bioko Adası ve kıyı ormanları eski petrol tesislerinin sökülmesiyle okyanus biyo-dron araştırma merkezine çevrildi.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '266',
    name2026Tr: 'Gabon',
    name2026En: 'Gabon',
    localNote:
      'Topraklarının %88’ini kaplayan ormanlarıyla karbon diplomasisinin öncüsü ve Libreville protein sunucularının ev sahibi.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },
  {
    key: '678',
    name2026Tr: 'São Tomé ve Príncipe',
    name2026En: 'São Tomé and Principe',
    localNote:
      'Derin Atlantik suyu soğutmalı ilk protein-nöron veri istasyonu ve biyosfer gözlemevi bu volkanik adalarda yükseliyor.',
    timeline: [
      { fromEra: 2026, blocId: 'orta-afrika-2026' },
      { fromEra: 2056, blocId: 'kongo-biyo-kalkan' },
    ],
  },

  // =========================================================================
  // GÜNEY AFRİKA — ÜMİT BURNU KUANTUM & ELMAS-ÇİP BİRLİĞİ (11)
  // =========================================================================
  {
    key: '024',
    name2026Tr: 'Angola',
    name2026En: 'Angola',
    localNote:
      'Kwanza havzası hidroelektriği ve Luanda derin su limanı, elmas-çip fabrikalarına temiz enerji ve mineral sağlıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '072',
    name2026Tr: 'Botsvana',
    name2026En: 'Botswana',
    localNote:
      'Gaborone, doğal elmas mirasından radyasyon dayanıklı sentetik elmas kuantum çip üretiminin dünya merkezine dönüştü.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '426',
    name2026Tr: 'Lesotho',
    name2026En: 'Lesotho',
    localNote:
      'Yüksek dağların doğal soğuğu ve hidroelektrik barajları, kıtanın en verimli yeraltı kuantum sunucu galerilerini barındırıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '454',
    name2026Tr: 'Malavi',
    name2026En: 'Malawi',
    localNote:
      'Malavi Gölü’nün sürdürülebilir biyo-balıkçılık ekosistemi ve güneş kooperatifleri birliğin iç tarım direncini koruyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '508',
    name2026Tr: 'Mozambik',
    name2026En: 'Mozambique',
    localNote:
      'Maputo ve Beira kıyıları amfibi mercan setlerle korunurken açık deniz rüzgar türbinleri Hint Okyanusu’nu aydınlatıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '516',
    name2026Tr: 'Namibya',
    name2026En: 'Namibia',
    localNote:
      'Namib Çölü güneş aynaları ve Lüderitz yeşil hidrojen limanı Güney Atlantik’in enerji ve arıtma üssü haline geldi.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '654',
    name2026Tr: 'Saint Helena',
    name2026En: 'Saint Helena',
    localNote:
      'Güney Atlantik’in ortasındaki ada, Cape Town ve Patagonya arasındaki lazer-kuantum iletişim rölesi olarak görev yapıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '710',
    name2026Tr: 'Güney Afrika',
    name2026En: 'South Africa',
    localNote:
      'Cape Town ve Karoo gözlemevi, elmas-çip kuantum mimarisi ve derin uzay iletişiminin güney yarımküredeki amiral gemisi.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '716',
    name2026Tr: 'Zimbabve',
    name2026En: 'Zimbabwe',
    localNote:
      'Harare’nin robotik optik atölyeleri ve lityum rafinerileri, birliğin sentetik kristal üretim zincirini tamamlıyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '748',
    name2026Tr: 'Esvatini',
    name2026En: 'eSwatini',
    localNote:
      'Yüksek yayla orman restorasyonu ve hassas mikro-mekanik atölyeleriyle küçük ama yüksek katma değerli teknoloji merkezi.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },
  {
    key: '894',
    name2026Tr: 'Zambiya',
    name2026En: 'Zambia',
    localNote:
      'Zambezi hidro-ağı ve işlenmiş süper iletken bakır kabloları tüm Afrika enerji enterkonneksiyonunun omurgasını oluşturuyor.',
    timeline: [
      { fromEra: 2026, blocId: 'guney-afrika-2026' },
      { fromEra: 2066, blocId: 'umit-burnu-kuantum' },
    ],
  },

  // =========================================================================
  // HİNT OKYANUSU ADALARI — MADAGASKAR BİYO-TIP ADASI (4)
  // =========================================================================
  {
    key: '174',
    name2026Tr: 'Komorlar',
    name2026En: 'Comoros',
    localNote:
      'Volkanik kıyılardaki besleyici akıntılar, biyo-tıp tedavilerinde kullanılan nadir tıbbi alg çiftliklerini besliyor.',
    timeline: [
      { fromEra: 2026, blocId: 'madagaskar-hint-2026' },
      { fromEra: 2056, blocId: 'madagaskar-biyo-tip' },
    ],
  },
  {
    key: '450',
    name2026Tr: 'Madagaskar',
    name2026En: 'Madagascar',
    localNote:
      'Doğal izolasyonu ve endemik florasıyla dünyanın en güvenilir uzun ömür, gen onarımı ve longevity klinikleri sığınağı.',
    timeline: [
      { fromEra: 2026, blocId: 'madagaskar-hint-2026' },
      { fromEra: 2056, blocId: 'madagaskar-biyo-tip' },
    ],
  },
  {
    key: '480',
    name2026Tr: 'Mauritius',
    name2026En: 'Mauritius',
    localNote:
      'Port Louis, küresel biyo-etik denetim kurulu ve sağlıklı yaşam patent fonlarının finansal koordinasyon merkezi.',
    timeline: [
      { fromEra: 2026, blocId: 'madagaskar-hint-2026' },
      { fromEra: 2056, blocId: 'madagaskar-biyo-tip' },
    ],
  },
  {
    key: '690',
    name2026Tr: 'Seyşeller',
    name2026En: 'Seychelles',
    localNote:
      'Mercan bariyer mühendisliği ve derin deniz genetik koleksiyonlarıyla izole ada kuşağının kuzey koruma kalesi.',
    timeline: [
      { fromEra: 2026, blocId: 'madagaskar-hint-2026' },
      { fromEra: 2056, blocId: 'madagaskar-biyo-tip' },
    ],
  },
];
