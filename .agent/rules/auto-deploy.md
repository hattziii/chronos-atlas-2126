# Otomatik Doğrulama ve Canlıya Yayınlama Kuralı (Auto-Deploy)

Bu depoda yapılan **her kod, veri, tasarım veya hata düzeltmesi** sonrasında kullanıcıdan ek onay beklemeden aşağıdakileri uygula:

1. Veri veya sınır değişikliği varsa `npm run verify` çalıştır ve `0` sahipsiz ülke doğrula.
2. `npx tsc --noEmit && npm run build` çalıştırıp sıfır hata olduğundan emin ol.
3. Değişiklikleri `git add -A` ile ekle, açıklayıcı bir mesajla `git commit -m "..."` yap ve doğrudan `git push origin main` çalıştır.
4. Yanıtının sonunda şu cümleyi belirt:
   **"Değişiklik GitHub'a push'landı, canlı site ~1 dakikada güncellenecek."**
