# PROJECT.md — HAND İnşaat Mühendislik Kurumsal Web Sitesi

Bu doküman, projenin mimari kararlarını, kurumsal tasarım kurallarını, kodlama/test standartlarını ve Git iş akışını tanımlar. Geliştirme sırasında (insan veya AI kodlama aracı fark etmeksizin) tüm değişiklikler bu dosyadaki kurallara uygun ilerlemelidir.

---

## 1. Proje Özeti ve Hedef

- **Amaç:** HAND İnşaat Mühendislik için veritabanı ve kullanıcı girişi gerektirmeyen, hızlı, çok dilli (`tr` / `en`), yüksek güven veren ve ileride yönetim paneli (Headless CMS) bağlanmaya hazır kurumsal tanıtım sitesi geliştirmek ve canlıya almak.
- **Referans Yaklaşım:** `https://www.birlesim.com/tr` sitesindeki kurumsal ağırlık, çok dilli yapı, sektörel proje sınıflandırması ve uluslararası faaliyet vurgusundan *yapısal ilham* alınır. Şişkin mega-menü, tekrarlanan kayıtlar, yazım/dosya adı hataları ve düz ışıklı teknik render görselleri **kopyalanmaz**.
- **Mevcut Kapsam:** Admin paneli, veritabanı ve kimlik doğrulama **yoktur**. İçerikler şimdilik tipli TypeScript dosyalarında tutulur; eksik kurumsal veriler `isSample: true` bayrağıyla temsili olarak doldurulur.

### Şirket Bilgileri

| Alan | Değer | Kaynak / Durum |
| :--- | :--- | :--- |
| Ticari Unvan | `HAND İNŞ. MÜHENDİSLİK DIŞ TİC.LTD.ŞTİ` | Resmi belge (kesin) |
| Merkez Adres | `NAMIK KEMAL MAH. 121.SOK NO:20/1 ESENYURT İSTANBUL` | Resmi belge (kesin) |
| İl | `İSTANBUL` | Resmi belge (kesin) |
| Vergi Dairesi | `AVCILAR` | Resmi belge (kesin) |
| VKN | `4570667922` | Resmi belge (kesin) |
| Telefon | `+90 212 555 01 40` | Örnek (`isSample: true`) |
| Kurumsal E-posta | `iletisim@ornek-handinsaat.com.tr` | Örnek (`isSample: true`) |
| Kuruluş Yılı | `2014` | Örnek (`isSample: true`) |

> **Yayın Öncesi Onay Notu:** `AVCILAR` vergi dairesi ve `4570667922` VKN bilgisinin alt bilgide (footer) mi yoksa yalnızca KVKK / Künye sayfasında mı gösterileceği müşteriyle netleştirilmelidir (`showTaxInfoInFooter` bayrağı varsayılan `false`).

---

## 2. Tasarım Sistemi ve Kurumsal Estetik Kuralları

**Temel İlke:** Ağırbaşlı, zamansız ve oturaklı kurumsal prestij.

### Kaçınılacaklar
- Aşırı modern/deneysel tasarım kalıpları, köşeli parantezli etiketler (`[PROJECTS]`), neon veya aşırı doygun renkler.
- Sert ve kaotik kaydırma kilitlemeleri (agresif pinning / scroll-jacking).
- Sırf şov amaçlı uzun yükleme ekranları (preloader) veya ağır WebGL/shader sahneleri.
- Yoğun `backdrop-blur` kullanımı ve mobilde takılma yaratan efektler.

### Renk Tokenları

| Token | Hex | Kullanım |
| :--- | :--- | :--- |
| `surface-base` | `#F7F6F3` | Ana sayfa zemini (sıcak kırık beyaz / taş) |
| `surface-card` | `#FFFFFF` | Kart ve içerik blokları |
| `brand-navy` | `#0F1F33` | Header geçişi, güven bandı, footer |
| `brand-navy-soft` | `#1E2C3D` | İkincil koyu yüzeyler |
| `accent-bronze` | `#967A50` | Mat bronz — yalnızca ince çizgi, aktif sekme altı ve küçük kategori başlıkları |
| `border-subtle` | `#DFDCD5` | `1px` ayırıcı sınır çizgileri |
| `text-primary` | `#232B34` | Ana gövde metni |
| `text-muted` | `#5D6874` | İkincil açıklamalar ve meta bilgiler |

### Tipografi (`next/font`, Türkçe karakter desteği doğrulanmış yerel `.woff2`)
- **Başlıklar:** `Source Serif 4`
- **Gövde, menü ve sayılar:** `Inter` (`tabular-nums` sayısal sayaçlar ve tablolarda zorunlu)

### Hareket (Motion) İlkeleri
- **Hero:** Çok yavaş yakınlaşma (`scale: 1.05 -> 1`, ~6 sn) ve sakin başlık girişi (`y: 18 -> 0`, `opacity: 0 -> 1`, `power3.out`).
- **Scroll:** **GSAP + ScrollTrigger** ile yalnızca ince çizgi açılışları (`scaleX`), yumuşak görünürlük geçişleri ve sayaç artışı.
- **Akıcı Kaydırma:** **Lenis** hafif ve doğal sürtünme ile çalışır.
- **Arayüz Geçişleri:** **Motion** yalnızca menü çekmecesi, kategori filtre sekmesi (`layoutId`) ve modal/galeri gibi React durum geçişlerini yönetir.
- **Çakışma Yasağı:** Aynı HTML elemanının `transform` özelliği hem GSAP hem Motion tarafından yönetilmez.
- **Erişilebilirlik:** Tüm animasyon bileşenleri `prefers-reduced-motion` ayarına uyar.

---

## 3. Teknoloji Yığını

| Katman | Seçim | Gerekçe / Not |
| :--- | :--- | :--- |
| Çekirdek Çatı | Next.js (App Router) + TypeScript (`strict: true`) | Statik ön üretim (SSG), SEO/Open Graph ve gelecekte sunucu rotaları için dengeli yapı |
| Stil | Tailwind CSS | Tasarım tokenları ve tutarlı grid yönetimi |
| Çoklu Dil | `next-intl` | `/tr` ve `/en` yönlendirme, yerelleştirilmiş URL slug'ları ve `hreflang` |
| Veri Doğrulama | Zod | Derleme anında şema, uzunluk ve örnek veri kontrolü |
| Uzun İçerik | MDX (`@next/mdx`) *(gerekirse)* | Haber, duyuru veya kurumsal makaleler için |
| Scroll & Koreografi | Lenis + GSAP (ScrollTrigger) | Kontrollü ve ağırbaşlı kaydırma/bölüm geçişleri |
| UI Geçişleri | Motion | React durum tabanlı menü, sekme ve modal animasyonları |
| Harita | `d3-geo` veya `dotted-map` (SVG) | Dış ticaret ağını hafif ve keskin vektör harita olarak göstermek için |
| 3B (Opsiyonel) | Three.js / React Three Fiber + Draco/Meshopt | *Yalnızca* müşterinin gerçek 3B modeli varsa; lazy-load ve mobil statik yedekle |
| Form & Güvenlik | React Hook Form + Zod + Resend + Cloudflare Turnstile | Veritabanısız doğrulamalı e-posta gönderimi ve görünmez spam koruması |
| Video & Doküman | Cloudflare/Bunny Stream veya facade YouTube + PDF kartları | Büyük ham `.mp4` dosyaları Git deposuna konmaz |
| Analiz | Plausible veya Umami | Hafif, çerezsiz ölçüm (GA4 gerekirse açık rıza onayı arkasına alınır) |
| Test | Vitest + React Testing Library + Playwright | Birim, bileşen ve uçtan uca test kapısı |
| Kod Kalitesi | ESLint + Prettier + Husky + `lint-staged` *(opsiyonel)* | Commit öncesi otomatik kontrol |
| Barındırma | Vercel (ticari plan değerlendirilerek) **veya** VPS (Docker `output: 'standalone'` + Nginx/Caddy + Cloudflare) | `next/image` ve iletişim formu Route Handler'ı sorunsuz çalışır |

> **Statik Dışa Aktarım Notu:** Zorunlu olarak `output: 'export'` kullanılırsa yerleşik `next/image` optimizasyonu ve Route Handler'lar devre dışı kalır; görsel optimizasyonu derleme öncesi betiğe ve iletişim formu ayrı bir Worker/servise taşınmalıdır.

---

## 4. Sayfa ve Rota Mimarisi (`next-intl`)

Kod içi klasör ve bileşen adları İngilizce tutulur; dış dünyaya açık URL yolları `src/i18n/routing.ts` içinde dile göre eşlenir.

| Sayfa | Türkçe URL | İngilizce URL |
| :--- | :--- | :--- |
| Ana Sayfa | `/tr` | `/en` |
| Kurumsal | `/tr/kurumsal` | `/en/corporate` |
| Faaliyet Alanları | `/tr/faaliyet-alanlari` | `/en/services` |
| Dış Ticaret | `/tr/dis-ticaret` | `/en/foreign-trade` |
| Projeler Arşivi | `/tr/projeler` | `/en/projects` |
| Proje Detay | `/tr/projeler/[slug]` | `/en/projects/[slug]` |
| İletişim | `/tr/iletisim` | `/en/contact` |
| KVKK / Yasal | `/tr/kvkk` | `/en/privacy` |

### Ana Sayfa Bölüm Akışı
1. **Header:** Logo, 5 ana bağlantı (`Kurumsal`, `Faaliyet Alanları`, `Projeler`, `Dış Ticaret`, `İletişim`), `TR / EN` seçici ve ince çerçeveli `Teklif Al` butonu.
2. **Hero:** Yüksek kontrastlı mimari/mühendislik görseli, lacivert yarı saydam örtü, serif başlık, tek cümlelik değer önerisi ve sakin `01 / 03` slayt göstergesi.
3. **StatsBand:** `1px` dikey çizgilerle ayrılmış 4 temel gösterge (tecrübe yılı, tamamlanan proje, toplam alan m², ülke sayısı).
4. **AboutSplit:** 2 sütunlu klasik düzen — dikey kurumsal fotoğraf ve kısa manifesto + kalite ilkeleri.
5. **ServicesGrid:** 4 düzenli kart (`İnşaat ve Taahhüt`, `Mühendislik ve Mekanik`, `Endüstriyel Yapılar`, `Dış Ticaret ve Tedarik`).
6. **FeaturedProjects:** Yalnızca `featured: true` işaretli en fazla **4 imza proje**.
7. **ForeignTrade + Footer:** Hafif uluslararası tedarik bölümü/harita ve koyu lacivert kurumsal alt bilgi (resmi unvan, Esenyurt adresi, iletişim, KVKK/Gizlilik/Çerez bağlantıları).

---

## 5. Klasör Yapısı (Modüler ve CMS-Hazır)

```text
hand-insaat-web/
├── PROJECT.md
├── .env.example
├── .gitignore
├── next.config.ts
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── scripts/
│   └── optimize-images.mjs          # ASCII küçük harf + WebP/AVIF üretimi (sharp)
├── public/
│   └── images/
│       └── sample/                  # Temsili görseller (yayın öncesi değişir)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/route.ts     # Resend + Turnstile + Zod doğrulamalı uç nokta
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── not-found.tsx
│   │   └── [locale]/
│   │       ├── layout.tsx
│   │       ├── page.tsx
│   │       ├── corporate/page.tsx
│   │       ├── services/page.tsx
│   │       ├── foreign-trade/page.tsx
│   │       ├── projects/
│   │       │   ├── page.tsx
│   │       │   └── [slug]/page.tsx
│   │       ├── contact/page.tsx
│   │       └── legal/page.tsx       # /tr/kvkk | /en/privacy
│   ├── components/
│   │   ├── ui/                      # Tekrar kullanılabilir atomik UI bileşenleri
│   │   ├── layout/                  # Header, Footer, Container, SampleBanner
│   │   ├── motion/                  # SmoothScroll, Reveal, Counter, DrawLine
│   │   └── sections/                # Hero, StatsBand, AboutSplit, ServicesGrid, FeaturedProjects, ForeignTradeBand
│   ├── features/
│   │   ├── projects/                # ProjectCard, ProjectFilter, ProjectGrid, helpers
│   │   └── contact/                 # ContactForm, contact-schema.ts, submit-contact.ts
│   ├── hooks/                       # useReducedMotion, useScrolledHeader vb.
│   ├── data/                        # Yalnızca src/lib/content.ts tarafından okunur
│   │   ├── company.ts
│   │   ├── projects.ts
│   │   └── services.ts
│   ├── lib/
│   │   ├── schemas.ts               # Zod veri şemaları ve ortak tipler
│   │   ├── content.ts               # Async CMS-hazır tek veri erişim katmanı
│   │   ├── format.ts                # Tarih, sayı, alan formatlayıcı saf fonksiyonlar
│   │   ├── env.ts                   # Sunucu/istemci ortam değişkeni doğrulaması
│   │   └── seo.ts                   # Metadata, canonical, hreflang ve JSON-LD yardımcıları
│   └── i18n/
│       ├── routing.ts               # Localized pathnames (tr <-> en)
│       ├── request.ts
│       ├── tr.json
│       └── en.json
└── tests/
    ├── setup.ts
    ├── unit/                        # schemas, content adapter, format, seo
    ├── components/                  # Header, ProjectFilter, ContactForm, SampleBanner
    └── e2e/                         # navigation, i18n, projects, contact, a11y/motion
```

---

## 6. Kodlama Standartları

### Dil Kuralı (Zorunlu)
- **Tüm kod İngilizce yazılır:** değişkenler, fonksiyonlar, sınıflar, arayüz/tip adları, React bileşenleri, hook'lar, dosya ve klasör adları (`src/` altı), yorum satırları, JSDoc açıklamaları, hata mesajları, log'lar, test tanımları (`describe`/`it`/`test`) ve commit mesajları **İngilizce** olmalıdır.
- **Türkçe yalnızca son kullanıcı metinlerinde bulunur:** `src/i18n/tr.json`, veri dosyalarındaki `{ tr: "...", en: "..." }` alanları ve resmi şirket kayıtları (`HAND İNŞ. MÜHENDİSLİK DIŞ TİC.LTD.ŞTİ` vb.).

### Clean ve Modüler Tasarım Kuralları
- **Tek Sorumluluk (SRP):** Her bileşen, hook ve yardımcı dosya tek bir işi yapar. Sayfa dosyaları (`page.tsx`) yalnızca veri çekme ve bölüm diziliminden sorumlu tutulur.
- **Bileşen Boyutu:** Bir bileşen ~150–200 satırı aşmaya başladığında mantıksal alt bileşenlere veya hook'lara bölünür (katı yasak değil, erken uyarı eşiği).
- **Veri Katmanı İzolasyonu:** `src/components/*`, `src/features/*` ve `src/app/*` içindeki hiçbir dosya `src/data/*` dizinini **doğrudan import etmez**. Tüm okumalar `src/lib/content.ts` içindeki `async` fonksiyonlardan geçer.
- **Tip Güvenliği:** TypeScript `strict: true`; `any` kullanılmaz. Dış girdi ve sınır katmanları (formlar, API istekleri, veri dosyaları, ortam değişkenleri) `Zod` ile doğrulanır.
- **Saf Fonksiyonlar ve Erken Dönüş:** Formatlama, filtreleme, sıralama ve yerelleştirilmiş metin seçme işlemleri yan etkisiz saf fonksiyonlar olarak `lib/` veya `features/*/helpers.ts` altında tutulur; derin `if/else` iç içeliği yerine erken `return` tercih edilir.
- **Tek Kaynak (DRY / SSOT):** Renkler, aralıklar, limitler (ör. `MAX_FEATURED_PROJECTS = 4`, `MAX_TITLE_LENGTH = 70`) ve rota adları tek bir sabit/token tanımından okunur.
- **Kırılmaz Animasyon İzolasyonu:** Sayfa bileşenlerine doğrudan GSAP/Lenis kurulum kodu yazılmaz; tüm hareket davranışı `src/components/motion/*` sarmalayıcıları üzerinden tüketilir.
- **İsimlendirme:**
  - React bileşenleri ve tipler: `PascalCase` (`FeaturedProjects.tsx`)
  - Hook'lar: `useCamelCase` (`useScrolledHeader.ts`)
  - Yardımcı dosyalar/modüller: `kebab-case` (`contact-schema.ts`)
  - Sabitler: `UPPER_SNAKE_CASE` (`MAX_FEATURED_PROJECTS`)

---

## 7. Veri Katmanı, Örnek Veri Güvenliği ve CMS Hazırlığı

### CMS-Hazır Sözleşme
Tüm veri okuma fonksiyonları (`getCompanyInfo`, `getProjects`, `getFeaturedProjects`, `getProjectBySlug`, `getServices`) `Promise` döner. İleride **Keystatic** (Git tabanlı) veya **Sanity** (bulut Headless CMS) eklendiğinde yalnızca `src/lib/content.ts` içindeki adaptör değişir; yayınlama (Publish) webhook'u `revalidateTag` / `revalidatePath` tetikler.

### Şema Korkulukları (`src/lib/schemas.ts`)
- Benzersiz, küçük harf ASCII `slug` (`^[a-z0-9-]+$`).
- Başlık en fazla `70` karakter, kısa özet en fazla `160` karakter (sayfa düzenini korumak için).
- VKN tam `10` haneli rakam (`^\d{10}$`).
- Görsel yolları küçük harf ASCII ve `.webp`, `.avif`, `.jpg` veya `.png` uzantılı (`scripts/optimize-images.mjs` ile standartlaştırılır).
- Ana sayfa vitrini yalnızca `featured: true` işaretli en fazla **4** projeyi gösterir.

### Örnek Veri Kilidi (`isSample`)
- Gerçekleşmemiş/temsili verilerin tamamında `isSample: true` alanı yer alır.
- `STRICT_NO_SAMPLE=true` veya üretim ortamında (`VERCEL_ENV === "production"`) örnek kayıt bulunursa **derleme (build) hata verip durur**.
- Önizleme/staging ortamında örnek veri aktifken sayfada sade bir `SampleBanner` ("Temsili İçerik — Önizleme Sürümü") gösterilir.

---

## 8. Test Stratejisi (Zorunlu Kalite Kapısı)

Hiçbir özellik veya hata düzeltmesi ilgili testleri yazılmadan ve geçmeden tamamlanmış sayılmaz. Test başlıkları ve açıklamaları İngilizce yazılır.

### 1. Birim Testleri (`tests/unit/` — Vitest)
- `schemas.test.ts`: Geçerli/geçersiz proje, şirket ve iletişim formu verileri; karakter limitleri (`70`/`160`), `slug` regex, VKN doğrulama, ASCII görsel yolu kontrolü.
- `content.test.ts`: Yıla göre sıralama, `getFeaturedProjects()` 4 kayıt sınırı, `getProjectBySlug()` bulunamayan kayıt davranışı ve `STRICT_NO_SAMPLE=true` iken hata fırlatma testi.
- `format.test.ts` & `seo.test.ts`: `tr`/`en` sayı-alan formatlaması, `hreflang` ve canonical URL üretimi, JSON-LD yapısı.

### 2. Bileşen Testleri (`tests/components/` — Vitest + React Testing Library)
- `Header.test.tsx`: 5 ana menü bağlantısı, `TR/EN` geçiş linki, mobil menü açma/kapatma ve klavye erişilebilirliği.
- `ProjectFilter.test.tsx`: Kategori filtresi seçimi ve boş/dolu sonuç durumları.
- `ContactForm.test.tsx`: Zorunlu alan hataları, geçersiz e-posta kontrolü, yükleniyor durumu, başarılı/başarısız API yanıtı gösterimi (fetch mock ile).
- `SampleBanner.test.tsx`: `STRICT_NO_SAMPLE`/ortam bayrağına göre görünürlük.

### 3. Uçtan Uca Testler (`tests/e2e/` — Playwright)
- `i18n-navigation.spec.ts`: `/tr` <-> `/en` geçişi, URL eşlemesi ve `hreflang` doğrulaması.
- `projects.spec.ts`: Ana sayfada en fazla 4 öne çıkan proje, `/tr/projeler` filtreleme, proje detay sayfasına geçiş ve `404` kontrolü.
- `contact.spec.ts`: İletişim formunun doğrulama ve mock API üzerinden gönderim akışı.
- `accessibility.spec.ts`: Mobil viewport yatay taşma kontrolü, `prefers-reduced-motion: reduce` altında güvenli render, temel başlık hiyerarşisi (`h1`).

### 4. Otomatik Statik ve Performans Kontrolleri
Aşağıdaki komutların tamamı `main` birleştirmesi öncesi temiz geçmelidir:

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

**Performans Hedefleri (Lighthouse CI):** `LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`. (Özellikle gerçek iOS Safari ve orta segment Android cihazlarda manuel kontrol yapılır.)

---

## 9. Git ve Commit Kuralları (Atomik Commit Zorunluluğu)

- **Her kod değişikliği commitlenir:** Çalışan, test edilmiş her küçük/mantıksal değişiklik ayrı bir commit olarak kaydedilir. Birbirinden bağımsız birden fazla değişiklik tek dev commit'te toplanmaz.
- **Dal Stratejisi:** Doğrudan `main` üzerinde geliştirme yapılmaz; her iş ayrı bir branch'te ilerler (`feat/hero-section`, `chore/setup-vitest`, `fix/mobile-header-overflow`, `refactor/content-adapter`).
- **Commit Mesajı Formatı (Conventional Commits — İngilizce, emir kipi, sonda nokta yok):**

```text
<type>(<optional-scope>): <short imperative summary in english>
```

| Prefix | Kullanım | Örnek |
| :--- | :--- | :--- |
| `feat` | Yeni özellik, sayfa veya bileşen | `feat(projects): add category filter bar and grid transitions` |
| `fix` | Hata düzeltmesi | `fix(header): prevent horizontal overflow on narrow mobile screens` |
| `chore` | Kurulum, bağımlılık, config, bakım | `chore(deps): configure vitest, rtl, and playwright` |
| `refactor` | Davranışı değiştirmeyen kod iyileştirme/bölme | `refactor(content): extract featured project limiter helper` |
| `test` | Test ekleme veya güncelleme | `test(schemas): cover vkn regex and title length guardrails` |
| `style` | Sadece biçimlendirme / görsel token düzeni | `style(theme): refine bronze divider token contrast` |
| `docs` | Dokümantasyon (`PROJECT.md`, `README.md`) | `docs: add deployment checklist to project guide` |
| `perf` | Performans ve medya optimizasyonu | `perf(images): convert hero assets to webp via sharp script` |
| `ci` | CI/CD iş akışları | `ci: add lint, typecheck, and vitest pipeline` |

### Commit Öncesi Kısa Kontrol
1. `git diff` gözden geçirilir; gereksiz `console.log`, yorum satırı kodu veya ilgisiz dosya kalmaz.
2. `.env`, API anahtarları veya ham büyük video dosyaları stage edilmez.
3. İlgili `lint`, `typecheck` ve testler çalıştırılır, ardından atomik commit atılır.

---

## 10. Geliştirme Fazları

- [ ] **Faz 0 — Temel Kurulum (`chore`):** Next.js (App Router + TypeScript strict + Tailwind), ESLint, Prettier, `next-intl`, Vitest/RTL, Playwright ve `.env.example` kurulumu.
- [ ] **Faz 1 — Tasarım Sistemi ve İskelet (`feat`, `style`):** Renk tokenları, `Source Serif 4` + `Inter` (`next/font`), `Container`, `Header`, `Footer`, `SampleBanner`, `tr`/`en` temel sözlükleri + birim/bileşen testleri.
- [ ] **Faz 2 — Veri Katmanı ve Güvenlik Kilidi (`feat`, `test`):** `schemas.ts`, `company.ts`, `projects.ts`, `services.ts`, `content.ts`, `STRICT_NO_SAMPLE` kilidi ve eksiksiz birim testleri.
- [ ] **Faz 3 — Ana Sayfa ve Hareket Sarmalayıcıları (`feat`, `test`):** `SmoothScroll` (Lenis), `Reveal`, `Counter`, `DrawLine`, `Hero`, `StatsBand`, `AboutSplit`, `ServicesGrid`, `FeaturedProjects`, `ForeignTradeBand`.
- [ ] **Faz 4 — İç Sayfalar ve İletişim Hattı (`feat`, `test`):** Kurumsal, Faaliyet Alanları, Dış Ticaret, Projeler arşivi/detay, KVKK/Gizlilik ve `/api/contact` (Zod + Turnstile + Resend) + bileşen/API testleri.
- [ ] **Faz 5 — SEO, Medya Hijyeni ve E2E Testleri (`perf`, `test`, `feat`):** `scripts/optimize-images.mjs`, `sitemap.xml`, `robots.txt`, `Organization`/`BreadcrumbList` JSON-LD, Open Graph (`1200x630`), Playwright senaryoları, Lighthouse CI ve gerçek cihaz testi.
- [ ] **Faz 6 — Canlıya Alma Hazırlığı (`chore`, `docs`):** Tüm `isSample: true` verilerin müşteri onaylı gerçek içerik/fotoğraflarla değiştirilmesi, VKN/vergi dairesi gösterim onayı, domain/SSL/DNS (`SPF`, `DKIM`, `DMARC`), `STRICT_NO_SAMPLE=true` üretim derlemesi, Google Search Console gönderimi ve teslim dokümanı.

---

## 11. Ortam Değişkenleri (`.env.example`)

```bash
# Runtime & content guardrails
NEXT_PUBLIC_SITE_URL=[https://example.com](https://example.com)
STRICT_NO_SAMPLE=false

# Contact form (server-only unless prefixed with NEXT_PUBLIC_)
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=

# Optional privacy-friendly analytics
NEXT_PUBLIC_ANALYTICS_DOMAIN=
```

---

## 12. AI Destekli Geliştirme Talimatı

Bu projede çalışan AI kodlama araçları her görevde şu sırayı izlemelidir:
1. Değişiklik yapmadan önce `PROJECT.md` kurallarını (özellikle renk/tipografi sınırları ve veri katmanı izolasyonunu) doğrula.
2. Tüm kodları, tipleri, yorumları ve testleri **İngilizce** yaz; yalnızca kullanıcı arayüzü metinlerini `src/i18n/*` veya `{ tr, en }` veri alanlarına koy.
3. Çözümü küçük, okunabilir ve modüler parçalara böl; `src/data/*` klasörünü UI'dan doğrudan import etme.
4. Değişiklikle birlikte ilgili birim/bileşen/E2E testlerini ekle veya güncelle.
5. `lint`, `typecheck` ve ilgili testleri çalıştır; temiz geçtiğinde Conventional Commits formatında atomik commit oluştur.