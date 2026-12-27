<p align="center">
  <img src="docs/banner.svg" alt="Chronos Atlas 2126 — Tüm Dünya Simülasyonu" width="100%" />
</p>

<p align="center">
  <a href="https://hattziii.github.io/chronos-atlas-2126/">
    <img src="https://img.shields.io/badge/Canlı_Site-GitHub_Pages-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Canlı Site" />
  </a>
  <a href="https://github.com/hattziii/chronos-atlas-2126/actions/workflows/deploy.yml">
    <img src="https://github.com/hattziii/chronos-atlas-2126/actions/workflows/deploy.yml/badge.svg?style=for-the-badge" alt="Deploy Durumu" />
  </a>
  <img src="https://img.shields.io/badge/React-18-149eca?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/MapLibre_GL-v5-396cb2?style=for-the-badge&logo=mapbox&logoColor=white" alt="MapLibre GL v5" />
  <img src="https://img.shields.io/badge/Turf.js-7-10b981?style=for-the-badge" alt="Turf.js 7" />
  <img src="https://img.shields.io/badge/Vite-6-f59e0b?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Kapsama-241%2F241_%25100-10b981?style=for-the-badge" alt="%100 Dünya Kapsama" />
</p>

<h2 align="center">
  <a href="https://hattziii.github.io/chronos-atlas-2126/">🌍 Canlı Haritayı Aç (Live Demo) →</a>
</h2>

---

## 2026'dan 2126'ya Ne Değişti?

**Chronos Atlas 2126**, 2026'dan başlayıp her 10 yılda bir (**11 zaman durağı: 2026 → 2126**) tüm yerküreyi ve 5 Dünya dışı insan kolonisini simüle eden **%100 yerel, etkileşimli 3D gelecek atlasıdır**. Harici ücretli harita sunucusu veya API kullanmaz; tüm sınırlar, okyanus ızgarası, dinamik bölünmeler, mega-ağ rotaları ve prosedürel sesler tamamen tarayıcıda çalışır.

2034 Güneş Süper Fırtınası ve 2048'de petrol çağının kapanmasıyla eski düzen çözülür: **ABD 4'e** (ve Alaska'nın Boreal'e geçişiyle 5 parçaya), **Rusya 60° Doğu Ural hattından 2'ye**, **Çin 110° Doğu'dan 2'ye**, **Hindistan 21.5°K**, **Nijerya 8.5°K** ve **Avustralya Eyre Yapay İç Denizi** etrafında bölünür. Deniz seviyesi **+2.8 metre** yükselirken Pasifik'te göç eden yüzen devlet **Pelagia**, Kuzey Denizi'nde kurutularak yaratılan **Yeni Doggerland**, egemen insansız Amazon devleti **Verdea** ve buzsuz Grönland başkenti **Nuuk** yeni yüzyılı tanımlar.

---

## Görsel Vitrin

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/hero-globe-2126.png" alt="2126 3D Küre Görünümü" width="100%" />
      <br />
      <strong>2126 — 3D Küre, Mega-Ağlar ve Anomaliler</strong>
      <br />
      <sub>Atmosferik 3D görünümde 2126 siyasi blokları, animasyonlu mega-rotalar ve 53+10 işaretçi.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/split-borders-2046.png" alt="2046 Bölünmüş Sınırlar" width="100%" />
      <br />
      <strong>2046 — Büyük Bölünmeler Çağı (2D Atlas)</strong>
      <br />
      <sub><code>@turf/bbox-clip</code> ile gerçekten kesilen ABD, Rusya, Avrupa ve Ege-Anadolu sınırları.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/region-dossier.png" alt="Bölge Dosyası ve Vatandaş Simülatörü" width="100%" />
      <br />
      <strong>Bölge İstihbarat Dosyası &amp; 2126 Vatandaşı</strong>
      <br />
      <sub>Ege-Anadolu Tekno-Konfederasyonu dosyası, telemetri eğrisi ve rastgele vatandaş kartı.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/modals-overview.png" alt="Dünya Dışı Koloniler Yörünge Haritası" width="100%" />
      <br />
      <strong>Dünya Dışı Koloniler — Güneş Sistemi Ağı</strong>
      <br />
      <sub>Selene-1, Ares-Prime, Afrodit-Bulut, Sıla-L5 ve Europa-Derin canlı nüfus ve yörünge şeması.</sub>
    </td>
  </tr>
</table>

---

## Öne Çıkan Özellikler

| Sistem | Kapsam ve Teknik Detay |
| --- | --- |
| **11 Zaman Dönemi** | `2026` → `2126` arası 10 yıllık duraklar, küresel nüfus/deniz/sıcaklık/YZ eğrileri ve **165** tıklanabilir Kronos haber başlığı |
| **Gerçek GeoJSON Bölünmeleri** | `world-atlas/countries-50m.json` üzerindeki **241/241** geometri (`240` benzersiz anahtar) eksiksiz kapsanır; **17 ülke** `@turf/bbox-clip` ile gerçek koordinatlardan kesilir |
| **Yeni Sentetik Kara & Göç** | Zamanla Pasifik'ten Şili açıklarına göç eden **Pelagia**, kurutulan **Yeni Doggerland**, **Kızıldeniz Fotonik Adası**, **Eyre Yapay İç Denizi** ve **Antarktika Biyo-Kubbeleri** |
| **6 Harita Katmanı** | Siyasi Bloklar, İklim & Deniz (+2.8m), 5 Metrikli Isı Haritası, **22** Mega-Ağ Rotası, **53** Anomali & Mega-Yapı ve **12** Nüfus Göç Akışı |
| **10 Gizli / Sınıflandırılmış Dosya** | Mariana Çukuru'ndan Ay Arka Yüzü rölesine dek glitched deşifre animasyonlu ve `localStorage` kalıcılıklı gizli dosyalar |
| **2126 Vatandaş Simülatörü** | Seçili bölge ve döneme göre isim, yaş (2126'da 110+ normal), meslek, gelir, pencere manzarası, yemek ve günlük dert üreten motor |
| **Kelebek Etkisi Grafiği** | `2029`–`2112` arasında **18** olayı çift yönlü SVG neden-sonuç oklarıyla bağlayan ve tıklayınca haritada o yıla/koordinata uçuran grafik |
| **Sinematik Belgesel Turu** | 10 bölümlü otomatik kamera ve anlatım yönetmeni (İstanbul → ABD → Sibirya → Cebelitarık → Doggerland → Kilimanjaro → Pelagia → Eyre → Verdea → Antarktika) |
| **Prosedürel Web Audio Motoru** | Harici ses dosyası olmadan saf Web Audio API ile döneme göre sıcak analogdan kristal uzay armonilerine geçen ambiyans ve UI sesleri |
| **5 Dünya Dışı Koloni** | Ay (**Selene-1**), Mars (**Ares-Prime**), Venüs (**Afrodit-Bulut**), L5 (**Sıla-L5**) ve Jüpiter (**Europa-Derin**) için interaktif yörünge şeması ve telemetri |

### Klavye Kısayolları
- `Ctrl + K` / `Cmd + K` → Komut ve arama paleti (ülke, blok, anomali, gizli dosya, koloni)
- `←` / `→` → Önceki / sonraki 10 yıllık döneme geçiş
- `H` → Sinematik mod (tüm arayüz panellerini gizle/göster)
- `Esc` → Açık pencere, çekmece veya turu kapat

---

## Teknoloji Yığını & Modüler Mimari

```text
chronos-atlas-2126/
├── .github/workflows/deploy.yml   # GitHub Pages otomatik CI/CD yayınlama
├── .agent/rules/auto-deploy.md    # Kalıcı otomatik doğrulama/push kuralı
├── AGENTS.md                      # Agent çalışma ve dağıtım kuralları
├── docs/
│   ├── banner.svg                 # Obsidian Geospatial kapak görseli
│   └── screenshots/               # 1440×900 canlı uygulama ekran görüntüleri
├── scripts/
│   └── verifyCoverage.ts          # %100 ülke kapsama ve bölünme doğrulama testi
└── src/
    ├── types/atlas.ts             # Ortak sıkı TypeScript sözleşmeleri
    ├── data/
    │   ├── eras.ts                # 11 dönem meta verisi + 165 haber başlığı
    │   ├── regions/               # 4 kıta modülü + birleştirme/interpolasyon motoru
    │   ├── anomalies.ts           # 53 mega-yapı + 10 sınıflandırılmış dosya
    │   ├── routes.ts              # 22 mega-ağ + 12 göç akışı
    │   ├── butterflyEvents.ts     # 18 neden-sonuç olayı
    │   ├── citizenTemplates.ts    # Vatandaş simülatörü şablonları
    │   └── offworld.ts            # 5 Dünya dışı koloni
    ├── utils/
    │   ├── geoProcessor.ts        # TopoJSON + @turf/bbox-clip + sentetik poligonlar
    │   └── soundEngine.ts         # Prosedürel Web Audio API motoru
    └── components/                # WorldMap, TopBar, LayerPanel, TimelineBar, modallar
```

---

## Yerel Çalıştırma & Doğrulama

```bash
# Depoyu klonlayın
git clone https://github.com/hattziii/chronos-atlas-2126.git
cd chronos-atlas-2126

# Bağımlılıkları kurun ve geliştirme sunucusunu başlatın
npm install
npm run dev
```

Doğrulama ve üretim derlemesi:

```bash
# %100 dünya kapsama, bölünme ve veri bütünlüğü testi (0 sahipsiz ülke)
npm run verify

# TypeScript kontrolü + Vite üretim paketi (./dist)
npx tsc --noEmit && npm run build
```

---

## Otomatik Güncelleme (GitHub Pages CI/CD)

Bu depo `main` dalına yapılan her `push` işleminde `.github/workflows/deploy.yml` iş akışını çalıştırarak projeyi derler ve doğrudan [hattziii.github.io/chronos-atlas-2126](https://hattziii.github.io/chronos-atlas-2126/) adresine yayınlar.
