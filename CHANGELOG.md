# Changelog

Tüm önemli değişiklikler bu dosyada belgelenmektedir.

## [Unreleased]

### Added
- Başlangıç proje yapısı oluşturuldu (`index.html`, `css/`, `js/`).
- `CHANGELOG.md` dosyası oluşturuldu.
- **ArtScout** çağdaş sanat galerisi ana sayfası oluşturuldu:
  - Üst duyuru bandı (kapatılabilir) ve sticky ana navigasyon menüsü (`ARTISTS` ve `COLLECTIONS` açılır menüleri, arama çekmecesi).
  - Tam genişlikte iki bölmeli Hero Carousel (sol tarafta başlık/açıklama/buton, ortada dikey çizgi, sağda eser görseli, altta ok kontrolleri).
  - 3 sütunlu kategori vitrini (hover yakınlaştırma ve `EXPLORE` etiketi).
  - `FEATURED ARTISTS` ve `NEW ARRIVALS` yatay carousel bölümleri.
  - Farklı boyutlu kartlardan oluşan `ART COLLECTIONS` ızgarası.
  - `ABOUT ARTSCOUT` tanıtım bölümü, `SUBSCRIBE TO OUR NEWSLETTER` formu ve 3 sütunlu Footer.
- **ARTWORKS** ikinci sayfası ([artworks.html](file:///c:/Users/Excalibur/Documents/githubodev/artworks.html) ve `js/artworks.js`) eklendi:
  - `ON VIEW` / `ARTWORKS` tam genişlikte giriş banner'ı.
  - Çoklu filtreleme paneli (`PRICE`, `COLOR`, `SIZE`, `ORIENTATION`, `STYLE`, `MEDIUM`, `ARTIST`, `AVAILABILITY`), `REMOVE ALL` temizleme butonu ve mobilde açılır/kapanır yapı.
  - Dinamik eser sayacı, `SORT BY` sıralama (`FEATURED`, `PRICE LOW TO HIGH`, `PRICE HIGH TO LOW`, `NEWEST`), aktif filtre etiketleri ve boş durum (`NO ARTWORKS FOUND`) yönetimi.
  - 4/2/1 sütunlu duyarlı galeri ızgarası, `LOAD MORE` butonu ve eser detay modal penceresi.
  - Ana sayfadaki kategori kartları ve `ARTWORKS` bağlantıları ilgili filtrelerle `artworks.html` sayfasına yönlendirildi.

### Changed
- Aktif menü bağlantıları (`HOME`, `ARTWORKS`) alt çizgi göstergesiyle belirginleştirildi.
- Hero Carousel geçişlerine yumuşak `opacity` animasyonu eklendi.
- `ART COLLECTIONS` kart yükseklikleri ve bölüm boşlukları dengelendi.
- `index.html` ve `artworks.html` sayfalarına SEO meta açıklamaları (`meta description`) eklendi.
- Yerel görseller için ayrı `images/` klasörü ve `images/README.md` dosyası oluşturuldu.
