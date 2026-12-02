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
| `js/core.js` | Ortak parçalar: pop-up, notlar, Done düğmeleri, tarih, koç sunucusuyla bağlantı |
| `js/today.js` | Today sekmesi (ana sayfa) |
| `js/articulate.js` | Articulation sekmesi: Oku → Konuş → Koç → Yaz → Tebrik |
| `js/explore.js` | Explore sekmesi: ilgi alanlarına göre günde 5 içerik |
| `js/archive.js` | Archive sekmesi: her gün bir gazete sayfası, kenarda mavi kalem notlar |
| `js/main.js` | Sekmeler arası geçiş |
| `js/config.js` | Ayarlar: yapay zekâ sunucusunun adresi |
| `shared/coach-core.mjs` | Koçun talimatları ve Claude'a gönderilen istek (Claude Sonnet 5.5) |
| `js/coach-direct.mjs` | Koçu kendi anahtarınızla doğrudan tarayıcıdan çalıştırır |
| `js/vendor/anthropic-sdk.mjs` | Resmî Anthropic JavaScript kütüphanesi (tek dosya hâlinde) |
| `server/` | İsteğe bağlı sunucu: koçu başkaları için de açmak isterseniz (Cloudflare Worker) |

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

### Yapay zekâ koçunu bağlama

Koç (konuşma ve yazı analizi) Claude ile çalışır. İki yol var:

**A) Sadece kendiniz için (en kolay, sunucu gerekmez)**
1. https://console.anthropic.com adresinde hesap açın.
2. **Billing** bölümünden biraz kredi ekleyin (örneğin 5 $).
3. **Limits** bölümünden aylık harcama sınırı koyun (örneğin 10 $).
4. **API Keys** → **Create Key** tıklayın ve anahtarı kopyalayın (`sk-ant-` ile başlar).
5. Uygulamada **Articulation** sekmesini açın. Altta sağdaki **"Coach settings"** yazısına tıklayın.
6. Anahtarı yapıştırın ve **"Save and check"** düğmesine basın. "Your coach is connected" yazısı çıkınca hazırsınız.

Anahtar sadece o tarayıcıda, o cihazda saklanır; sitenin dosyalarına asla yazılmaz.

**B) Başkaları da kullanacaksa (sunucu)**
`server/` klasöründeki küçük Cloudflare sunucusunu kurun. Adımlar: Cloudflare'de **Workers & Pages → Create → Import a repository**, kök klasör `server`; sonra **Settings → Variables and Secrets** içine `ANTHROPIC_API_KEY` adıyla anahtarı ekleyin; son olarak sunucunun adresini `js/config.js` dosyasındaki `feedbackServer` satırına yazın.

Koçun talimatları `shared/coach-core.mjs` dosyasındadır; iki yol da aynı dosyayı kullanır.

### Küçük ipucu: başka bir günü önizleme

Adresin sonuna `?date=2026-12-01` ekleyerek o günün içeriğini görebilirsiniz.
Örnek: `https://share-beep.github.io/antibrainrotapp/?date=2026-12-01`

### Verileriniz nerede?

Notlar, cevaplar ve yıldızlar sadece kullandığınız tarayıcıda saklanır. Başka bir telefonda veya tarayıcıda görünmez. Tarayıcı geçmişini/site verilerini silerseniz kaybolur. Kullanıcı hesapları eklendiğinde bu değişecek.
