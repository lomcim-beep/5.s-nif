# Türkçe Masası — 5. Sınıf Öğretmen Uygulaması

5. sınıf Türkçe dersi müfredatı, akıllı tahta sunumu, sınıf oyunları ve ders yönetimi araçlarını içeren, tamamen tarayıcıda çalışan statik HTML/CSS/JS öğretmen uygulaması.

## GitHub Pages ile Yayınlama (İki Yöntem)

### 1. Yöntem: GitHub Actions (Otomatik — Önerilen)
1. Tüm dosyaları GitHub deponuza yükleyin.
2. Depo sayfasında **Settings → Pages** bölümüne girin.
3. **Source** alanından **GitHub Actions** seçeneğini seçin.
4. Her yüklemede uygulama otomatik olarak derlenip yayınlanacaktır.

### 2. Yöntem: Hazır `docs/` Klasörü ile Doğrudan Yayınlama
1. Depo sayfasında **Settings → Pages** bölümüne girin.
2. **Source** olarak **Deploy from a branch** seçin.
3. Branch olarak `main` (veya `master`), klasör olarak **`/docs`** seçip **Save** düğmesine tıklayın.
4. `docs/index.html` dosyası göreceli (`./`) yollarla derlendiği için alt klasör adreslerinde (`kullaniciadi.github.io/depo-adi/`) görseller ve betikler sorunsuz çalışır.
