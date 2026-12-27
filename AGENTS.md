# AGENTS.md — Chronos Atlas 2126 Otomatik Yayınlama Kuralları

Bu proje **GitHub Pages** üzerinde GitHub Actions (`.github/workflows/deploy.yml`) aracılığıyla otomatik olarak yayınlanmaktadır.

## Zorunlu Otomatik Push & Güncelleme Kuralı

Bu projede yapılan **her kod, veri, stil veya arayüz değişikliğinden sonra** kullanıcıya tekrar sormadan şu adımları eksiksiz uygula:

1. **Doğrulama ve Derleme:**
   - Bölge, coğrafya, anomali, rota veya dönem verileri değiştiyse:
     ```bash
     npm run verify
     ```
   - Her değişiklikte mutlaka tip denetimi ve üretim derlemesini çalıştır:
     ```bash
     npx tsc --noEmit && npm run build
     ```
   - Sıfır hata alınmadan push işlemi yapma.

2. **Commit & Push (Otomatik Canlı Güncelleme):**
   ```bash
   git add -A
   git commit -m "<ne değiştiğini özetleyen net mesaj>"
   git push origin main
   ```

3. **Kullanıcı Bildirimi:**
   - `main` dalına her push işlemi GitHub Actions'ı otomatik tetikleyip canlı siteyi günceller.
   - Yanıtının sonuna mutlaka şu bilgiyi ekle:
     > "Değişiklik GitHub'a push'landı, canlı site ~1 dakikada güncellenecek."

## Proje Kuralları
- Tüm arayüz metinleri, hikayeler, anomali ve koloni açıklamaları **Türkçe** olmalıdır.
- `vite.config.ts` içindeki `base: './'` ayarını koru; kök dizin (`/`) tabanlı asset yolu ekleme.
- `world-atlas/countries-50m.json` içindeki tüm **241 geometri** (`240` benzersiz anahtar) 11 dönemin tamamında sahipsiz kalmayacak şekilde eşlenmelidir.
