Merhaba! Seninle uygulamam için bir **kaynak araştırması** yapmak istiyorum. Aşağıda ihtiyacın olan her şey var. Lütfen bunları okuyup işe başla; bana tekrar uygulamayı sormana gerek yok.

## Benimle nasıl konuşmalısın
- Ben yazılımcı değilim. Bana her zaman **sade Türkçe** ile, adım adım anlat.
- Sana kaynaklarımı ve örneklerimi bu sohbette göndereceğim. Eksik bir şey varsa bana kısa ve net sorular sor.

## Uygulama: "Anti-Brain Rot"
- İleri seviye, ana dili İngilizce olmayan yetişkinler için **günlük İngilizce pratik** uygulaması. Amaç: her gün yeni bir şey öğrenmek, daha derin düşünmek ve kendini daha iyi ifade etmek.
- Felsefe: eski usul televizyon gibi. Her gün **sabit, sınırlı ve bitirilebilir** bir içerik var. Sonsuz akış yok, "daha fazla göster" yok. Motto: **"Less, but deeper."**
- Tasarım siyah-beyaz, sade ve minimal.
- Uygulamada **Explore** sekmesi var. Her gün, kullanıcının seçtiği ilgi alanlarına göre **tam 5 içerik** gösteriyor:
  1. bir **makale** (article)
  2. bir **haber** sayfası (news)
  3. bir **video**
  4. bir **şarkı**
  5. bir **şiir**
- Kullanıcı en az **2 ilgi alanı** seçmek zorunda (farklı alanları birleştirmek beyni dinç tutar).
- İlgi alanları (bu İngilizce kodları aynen kullan): `sociology`, `philosophy`, `psychology`, `nature`, `art`, `language`, `creativity`, `mindfulness`, `astronomy`, `astrology`, `history`, `science`.
- Kullanıcı bir içeriği okuyunca, o konunun bölgesinde **Curiosity Map** adlı kişisel gece gökyüzüne bir yıldız ekleniyor.

## Senden istediğim: bir "kaynak kütüphanesi"
Uygulamadaki mevcut kaynaklar (Wikipedia, Stanford Encyclopedia of Philosophy, NASA, The Guardian, BBC, TED konuşmaları) sadece güvenli bir başlangıç. Benim tarzımı yansıtmıyorlar. Seninle şunları yapmak istiyorum:

1. **Tarzımı anlamak:** Sana sevdiğim kaynakları (dergiler, siteler, yazarlar, YouTube kanalları, podcast'ler, bültenler) ve "bunu çok seviyorum" / "bunu hiç istemem" dediğim örnekleri göndereceğim. Bunlardan ortak noktaları çıkar: ton, derinlik, uzunluk, bakış açısı.
2. **Araştırmak:** Her ilgi alanı için tarzıma uyan kaliteli kaynaklar bul. Benim verdiklerimi temel al, benzerlerini öner.
3. **Kütüphaneyi hazırlamak:** Sonuçları aşağıdaki formatta tek bir dosya olarak ver.

### Kaynak seçerken kurallar
- **Güvenilir ve kaliteli** olsun: tanınmış yayınlar, uzmanlar, akademik ya da editoryal denetimi olan yerler. Clickbait, yapay zekâ ile üretilmiş içerik çiftlikleri, yanlış bilgi yayan ya da çok reklamlı siteler olmasın.
- **İngilizce** olsun. Seviye: ileri seviye okuyucu için anlaşılır.
- Mümkünse **ücretsiz** olsun. Ödeme duvarı (paywall) varsa belirt.
- **Astroloji** için: tarihsel ve kültürel açıdan anlatan, dürüst kaynaklar seç (bilimsel olduğunu iddia etmeyen).
- **Telif kuralları:**
  - Makale ve haberlerde metni asla kopyalamıyoruz. Sadece başlık, kaynak adı ve **kendi yazdığımız 1-2 cümlelik özet** ile link veriyoruz.
  - Videolar sadece **resmî gömme (embed) izni olan** platformlardan: YouTube (resmî kanallar) veya TED.
  - Şarkılar sadece **resmî YouTube videosu** olsun (sanatçının ya da plak şirketinin kanalı).
  - Şiirlerin tam metni sadece **telif süresi dolmuş (public domain)** şiirler için. Telifli şiirleri koymuyoruz.
- **Linkleri kontrol et:** Her linkin gerçekten açıldığını doğrula. Doğrulayamadıklarını açıkça işaretle (`"verified": false`).
- **İleride otomatik günlük seçim** için: kaynağın RSS beslemesi varsa adresini yaz. İleride yapay zekâ her sabah bu kaynakların yeni içeriklerine bakıp seçim yapacak.

## Teslim edeceğin dosya
Sonunda her şeyi **tek bir kod bloğu** hâlinde ver. Ben onu uygulamanın sohbetine götüreceğim. Format (JavaScript):

```js
window.SOURCE_LIBRARY = {
  // 1) KAYNAKLAR: günlük seçimin yapılacağı yerler
  sources: [
    {
      id: "aeon",                       // kısa, benzersiz, küçük harf
      name: "Aeon",                     // görünen ad
      url: "https://aeon.co",           // ana sayfa
      kinds: ["article"],               // article | news | video | song | poem | podcast
      topics: ["philosophy", "psychology"],
      why: "Uzun, düşünceli denemeler; uzman yazarlar.",   // neden seçtik (Türkçe olabilir)
      tone: "derin, sakin, düşünsel",
      length: "10-25 dk okuma",
      free: true,                       // true | false | "partly"
      rss: "https://…",                 // varsa, yoksa null
      embed: "none",                    // none | youtube | ted
      verified: true                    // linki kontrol ettin mi?
    }
  ],

  // 2) BAŞLANGIÇ İÇERİKLERİ: uygulamaya hemen konabilecek örnekler
  //    Her ilgi alanı için mümkünse: 3 makale, 2 haber, 2 video. Şarkı ve şiir genel havuz.
  articles: [
    { id: "art-…", topic: "philosophy", title: "…", source: "…", minutes: 12,
      summary: "Bizim yazdığımız 1-2 cümle (İngilizce).", link: "https://…", verified: true }
  ],
  news: [
    { id: "news-…", topic: "science", title: "…", source: "…", link: "https://…",
      summary: "1 cümle (İngilizce).", verified: true }
  ],
  videos: [
    // TED için "ted" alanına konuşmanın adres parçasını yaz (ted.com/talks/ sonrasındaki kısım).
    // YouTube için "youtubeId" alanına videonun kodunu yaz (watch?v= sonrasındaki 11 karakter).
    { id: "vid-…", topic: "nature", title: "…", by: "…", minutes: 15,
      ted: "…", youtubeId: null, summary: "1-2 cümle (İngilizce).", verified: true }
  ],
  songs: [
    { id: "song-…", topic: "mindfulness", title: "…", artist: "…", year: 1970,
      youtubeId: "…", note: "Şarkıyla ilgili kısa, ilginç bir bilgi (İngilizce).", verified: true }
  ],
  poems: [
    // SADECE public domain şiirler. Metni satır satır, aslına sadık yaz.
    { id: "poem-…", topic: "nature", title: "…", poet: "…", year: 1890,
      text: "…", aboutPoet: "Şair hakkında akılda kalıcı kısa bir paragraf (İngilizce)." }
  ],

  // 3) SEÇİM KURALLARI: ileride yapay zekâ her gün nasıl seçim yapacak
  rules: [
    "Örnek: Aynı kaynaktan aynı hafta içinde en fazla 2 içerik.",
    "Örnek: Haberler en fazla 3 günlük olsun.",
    "Örnek: Makaleler 25 dakikadan uzun olmasın."
  ]
};
```

### Yazım kuralları
- `summary`, `note` ve `aboutPoet` alanları **İngilizce** olsun (uygulama İngilizce). Sade ama düşünceli bir dil kullan.
- `topic` alanında sadece yukarıdaki 12 İngilizce koddan birini kullan.
- Her `id` benzersiz olsun.

## Çalışma sırası
1. Önce bana kısaca, araştırmaya başlamak için **benden neye ihtiyacın olduğunu** sor (en fazla 5 soru).
2. Kaynaklarımı ve örneklerimi gönderince tarzımı **3-5 maddede özetle** ve onayımı al.
3. Araştırmayı yap. Önce **kaynak listesini** göster, onay alınca **başlangıç içeriklerini** hazırla.
4. En sonda dosyayı tek kod bloğu olarak ver. Altına, doğrulayamadığın linkleri ve emin olmadığın şeyleri **ayrı bir liste** hâlinde yaz.
