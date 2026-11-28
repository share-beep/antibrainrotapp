# Anti-Brain Rot App

A calm daily English practice app: one finishable "edition" per day, and a **Curiosity Map** night sky that grows into a galaxy as you learn.

---

## Türkçe kılavuz

### Dosyalar neyi yapıyor?

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfanın iskeleti |
| `css/style.css` | Tasarım (siyah-beyaz, kartlar, pop-up'lar) |
| `js/content.js` | **Tüm günlük içerik burada** (öneriler, şiirler, şarkılar, görevler, Fransızca kelimeler) |
| `js/storage.js` | Kaydetme: notlar, cevaplar, yıldızlar. Şimdilik kullanıcının cihazında tutuluyor |
| `js/sky.js` | Curiosity Map (yıldızlı gökyüzü) |
| `js/app.js` | Dashboard, kartlar ve pop-up'lar |

### İçeriği nasıl değiştiririm?

1. GitHub'da `js/content.js` dosyasını açın.
2. Sağ üstteki **kalem simgesine** (Edit) tıklayın.
3. Tırnak işaretleri `"..."` arasındaki yazıları değiştirin.
4. Sağ üstteki yeşil **Commit changes** düğmesine tıklayın.
5. 1-2 dakika sonra site kendiliğinden güncellenir.

Yeni bir öğe eklemek için bir `{ ... }` bloğunu kopyalayıp sonuna yapıştırın, aralarına virgül koyun ve `id` kısmına yeni, benzersiz bir ad yazın. Uygulama her gün listeden sıradaki öğeyi seçer.

### GitHub Pages ile ücretsiz yayınlama

> Önemli: Bu depo şu anda **gizli (private)**. Ücretsiz GitHub hesabında Pages yalnızca **açık (public)** depolarda çalışır. Depoyu açık yapmak istemiyorsanız ücretli GitHub Pro gerekir.

**1. Adım: Depoyu açık (public) yapın**
1. github.com'da depoyu açın: `share-beep/antibrainrotapp`
2. Üstteki **Settings** (Ayarlar) sekmesine tıklayın.
3. Sayfanın en altına inin, **Danger Zone** bölümünü bulun.
4. **Change visibility** → **Change to public** seçin ve onaylayın.

**2. Adım: Pages'i açın**
1. Yine **Settings** içinde, soldaki menüden **Pages**'e tıklayın.
2. **Source** kısmında **Deploy from a branch** seçili olsun.
3. **Branch** kısmında açılır menüden kodun bulunduğu dalı seçin (`main` ya da `ccr-6451402d-9cfwev`).
4. Yanındaki klasör menüsünde **/ (root)** seçin.
5. **Save** düğmesine tıklayın.

**3. Adım: Siteyi açın**
1. 1-3 dakika bekleyin ve sayfayı yenileyin.
2. Pages sayfasının üstünde şöyle bir adres çıkar:
   `https://share-beep.github.io/antibrainrotapp/`
3. Bu adrese tıklayın. Telefonda da aynı adres çalışır.

### Küçük ipucu: başka bir günü önizleme

Adresin sonuna `?date=2026-12-01` ekleyerek o günün içeriğini görebilirsiniz.
Örnek: `https://share-beep.github.io/antibrainrotapp/?date=2026-12-01`

### Verileriniz nerede?

Notlar, cevaplar ve yıldızlar sadece kullandığınız tarayıcıda saklanır. Başka bir telefonda veya tarayıcıda görünmez. Tarayıcı geçmişini/site verilerini silerseniz kaybolur. Kullanıcı hesapları eklendiğinde bu değişecek.
