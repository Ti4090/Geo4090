# 4090

Tarayıcıda çalışan, GeoGuessr-benzeri bir tahmin oyunu.

## Çalıştırma

Proje klasöründe:

```powershell
python -m http.server 8080
```

Sonra tarayıcıdan `http://localhost:8080` adresini açın.

## Özellikler

- Sınırsız, sırayla ilerleyen konumlar
- Google Street View sokak görüntüsü; fare, dokunma ve desteklenen cihazlarda yön sensörüyle gezinme
- Sürüklenebilir, yakınlaştırılabilir OpenStreetMap tahmin haritası
- Akıllı tahta ve dokunmatik ekranlarda sayfa büyütmesi kapalı; harita dokunarak taşınıp yakınlaştırılabilir
- Test edilmiş, Street View gezinmesi bulunan konum havuzundan rastgele seçim
- Haversine mesafe hesabı
- Tahmin sonrası mesafe ve gerçek konum gösterimi; skor paneli kaldırıldı
- Tahminden sonra gerçek konumun ve tahmin çizgisinin haritada gösterilmesi
- Başlangıç ekranından Geo4090 oyununa veya fotoğraf galerisine geçiş
- 107 fotoğraf ve 4 videodan oluşan, otomatik ilerleyen ve elle gezilebilen galeri
- Fotoğraf oranlarını koruyan galeri küçük resimleri ve tüm medyayı kesintisiz döndüren üst/yan film şeritleri
- Ana ekran, oyun ve galeride koyu lüks renk teması
- Görsel önizlemeleri, optimize edilmiş fotoğraflar ve çevrimdışı medya önbelleği
- Dokunmatik harita yakınlaştırma ve mobil uyumlu arayüz
- Enter ile tahmin gönderme ve N tuşu ile sonuç sonrası yeni konum başlatma
- Galeri ve film şeritleri yalnızca açıldıklarında oluşturulur
- Sekme gizliyken galeri videoları ve otomatik geçişler duraklatılır
- Konum havuzu şehirlerle birlikte orman, tarla, kıyı, otoyol ve kır yolu noktalarını kapsar
- Tahmin sonucunda gerçek konum koordinat yerine ters coğrafi kodlama ile şehir ve ülke olarak gösterilir
- Yeni tur koordinatı doğrulanmış yol noktaları havuzundan seçilir
- Yeni tur yüklenmeden Google Street View pano servisiyle OUTDOOR pano kontrolü yapılır
- Ardışık üç turda aynı kıta gelmez; ülke koduna göre kıta dengesi uygulanır

Not: Harita döşemeleri ve sokak görüntüleri için internet erişimi gerekir. Uygulamayı kendiniz çalıştırmak için sunucu kiralamanız veya domain almanız gerekmez; `localhost` yeterlidir. Street View en yakın kullanılabilir Google görüntüsünü gösterir.

## GitHub Pages ile yayınlama

Proje, GitHub Pages proje adresinde (`https://<kullanıcı>.github.io/geo4090/`) çalışacak şekilde göreli dosya yolları kullanır. `main` dalına gönderilen her değişiklik `.github/workflows/pages.yml` ile otomatik yayınlanır.

Bu herkese açık depoda `assets/` altındaki fotoğraf ve videolar da herkese açık olur. Google Street View ve harita döşemeleri ise internet bağlantısı gerektirir.
