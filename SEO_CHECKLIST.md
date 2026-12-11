# DALNIY.UZ — kod tashqarisidagi ishlar (egasi uchun)

Sayt texnik tomondan tayyor: har bir sahifa tayyor HTML, `sitemap.xml`, `robots.txt`, hreflang, JSON-LD bor.
Lekin Google va Yandex saytni tezroq topishi va xaritada chiqishi uchun quyidagilarni **qo‘lda** qilish kerak.
Tartib bilan bajaring, belgilab boring.

---

## 1. Domen va eski manzil

- [ ] **dalniy.uz** domenini Vercel’dagi loyihaga ulash: Vercel → Project → Settings → Domains → `dalniy.uz` va `www.dalniy.uz` qo‘shish. Domen sotib olingan joyda (registrator) Vercel ko‘rsatgan DNS yozuvlarini kiritish.
- [ ] `www.dalniy.uz` → `dalniy.uz` ga yo‘naltirish (Vercel’da shu domen yonidagi "Redirect to").
- [ ] `https://dalniy.uz` ochilayotganiga ishonch hosil qilgandan keyin **eski manzildan 301 redirect**ni yoqish. Tayyor qoida va yo‘riqnoma: [`deploy/vercel-redirect-301.jsonc`](deploy/vercel-redirect-301.jsonc).
  Tekshirish: `curl -I https://husniddin-light.vercel.app/ru` → `301`, `location: https://dalniy.uz/ru`.
- [ ] Agar domen boshqa bo‘lsa: `content/site.ts` ichidagi `SITE_URL`ni o‘zgartirish kifoya — canonical, sitemap, hreflang, OG hammasi shundan oladi.

## 2. Google Search Console

- [ ] https://search.google.com/search-console → "Domain" turi bilan `dalniy.uz` qo‘shish (DNS TXT yozuvi orqali tasdiqlanadi).
- [ ] Sitemaps → `https://dalniy.uz/sitemap.xml` yuborish.
- [ ] URL Inspection → bosh sahifa, `/ru` va 2–3 ta xizmat sahifasi uchun "Request indexing".
- [ ] 1–2 haftadan keyin: Pages (Indexing) hisobotida xatolar yo‘qligini, Enhancements’da FAQ va Breadcrumbs topilganini tekshirish.

## 3. Yandex Webmaster

- [ ] https://webmaster.yandex.ru → `https://dalniy.uz` qo‘shish va tasdiqlash (DNS yoki meta-teg; meta-teg kerak bo‘lsa, menga yuboring — `nuxt.config.ts`ga qo‘shib beraman).
- [ ] Индексирование → Файлы Sitemap → `https://dalniy.uz/sitemap.xml`.
- [ ] Информация о сайте → Региональность → **Ташкент**.
- [ ] Переезд сайта: eski `husniddin-light.vercel.app` ham Webmaster’da bo‘lsa, "Переезд сайта"da yangi domenni ko‘rsatish.
- [ ] Переобход страниц → bosh sahifa va `/ru`.

## 4. Xaritalar va biznes kartochkalari

Hamma joyda **bir xil** ma’lumot bo‘lsin (nom, manzil, telefon) — qidiruv tizimlari shuni solishtiradi:

> **DALNIY.UZ — fara remonti**
> Toshkent, Sergeli tumani, Sergeli avtobozori
> +998 94 320 11 61 · Seshanba–yakshanba 09:00–18:00, dushanba dam olish
> Sayt: https://dalniy.uz

- [ ] **Yandex Biznes / Yandex Xaritalar**: Yandex’da allaqachon tashkilot kartochkasi bor (havola: https://yandex.uz/maps/-/CPg5JV4~ , ID `221477491727`). Uni egasi sifatida tasdiqlab (business.yandex.ru), nomini **DALNIY.UZ** ga o‘zgartirish, rubrika "Автосервис / ремонт фар", sayt havolasi, ish vaqti va ish rasmlarini qo‘shish.
- [ ] **Google Business Profile** (https://business.google.com): yangi profil, kategoriya "Auto repair shop" (yoki "Auto electrical service"), xaritada aniq nuqta, sayt, telefon, ish vaqti, 10+ ta haqiqiy rasm (ustaxona tashqarisi, ichi, oldin/keyin).
- [ ] **2GIS** (https://account.2gis.com yoki ilova orqali "Добавить организацию"): xuddi shu ma’lumotlar bilan kartochka.

## 5. Sharhlar

- [ ] Har bir mamnun mijozdan Google yoki Yandex’da qisqa sharh so‘rash. Eng osoni — ish tugagach, Telegram’da sharh havolasini yuborish.
  Google sharh havolasi: Business Profile → "Ask for reviews" → havolani nusxalash.
- [ ] Sharhlarga (ayniqsa salbiylariga) muloyim javob yozib borish.
- [ ] Soxta sharh yozdirmang — Google va Yandex bunday kartochkalarni pasaytiradi.

## 6. Ijtimoiy tarmoqlar

- [ ] Instagram profilining "Сайт/Website" maydoniga `https://dalniy.uz` qo‘yish; bio’da "Fara remonti · LED linza · Sergeli avtobozori".
- [ ] Telegram profil/kanal tavsifiga `https://dalniy.uz` qo‘shish.
- [ ] Telegram **@username** bo‘lsa, menga yuboring — hozir saytda telefon raqami orqali havola (`t.me/+998943201161`) ishlatilyapti, u faqat raqam Telegram’da ochiq bo‘lsa ishlaydi.

## 7. Saytdagi ma’lumotlarni tasdiqlash

- [ ] [`content/facts.ts`](content/facts.ts) — eski saytdagi 20 ta da’vo ("8 yil", "2000+", "12 oylik kafolat", "Bosch va Valeo" va h.k.). Hozir saytda **ko‘rinmaydi**. To‘g‘ri bo‘lganini `confirmed: true` qiling — u avtomatik "Nega biz" bo‘limiga chiqadi.
- [ ] O‘sha fayldagi `openQuestions`: narxlar, ish muddati, kafolat, oldindan yozilish, LED qonuniyligi, himoya qoplamasi, Telegram username. Javob bersangiz, FAQ va xizmat sahifalariga qo‘shib beraman.

## 8. Kerakli rasmlar

Rasm — eng katta zaif joy. Hozirgi rasmlar vaqtinchalik:

| Joy | Hozir | Kerak |
|---|---|---|
| **LED yo‘l solishtirish** (bosh sahifa + LED sahifasi) | egasi tayyorlagan 2 ta rasm (bir xil kadr, slayder; hozircha «Namuna rasm» belgisi bilan — haqiqiy ish bo‘lsa, `content/media.ts`da `sample: false`) | 2 ta tungi foto: **bir xil joy, bir xil burchak**, kamera shtativda, mashina bir joyda turadi. 1) galogen chiroq bilan, 2) LED linza qo‘yilgandan keyin. Gorizontal, kamida **1600 px** kenglik, kamera sozlamalari (ISO, ekspozitsiya) ikkalasida bir xil. |
| **Polirovka oldin/keyin** (bosh sahifa + polirovka sahifasi) | namuna rasm (sun’iy yaratilganga o‘xshaydi, saytda "Namuna rasm" deb belgilangan) | Haqiqiy ishdan 2 ta foto: bitta fara polirovkadan oldin va keyin, bir xil burchak va yorug‘likda. Gorizontal, ≥1600 px. |
| **13 ta model sahifasi** | internet-do‘kon mahsulot rasmlari; BMW va Mercedes past sifatli (≈430 px), Damas rasmida yozuv bor | Har model uchun ustaxonada qilingan ishning 1–3 ta fotosi (fara mashinada yoki stolda), ≥1200 px. Fayl nomi: `chevrolet-spark-fara.jpg` kabi. |
| Ustaxona | yo‘q | Tashqaridan (yo‘l ko‘rsatkichi sifatida) va ichkaridan 2–3 ta foto — Google/Yandex kartochkalari uchun ham kerak. |

Rasm qo‘shish: faylni `public/images/...` ga tashlang va `data/cars.ts` yoki `content/media.ts`dagi yo‘lni yangilang (`width`/`height`ni ham). `@nuxt/image` AVIF/WebP va kerakli o‘lchamlarni o‘zi tayyorlaydi.

## 9. Har deploy’dan oldin tekshiruv (dasturchi uchun)

```bash
npm run generate      # hamma sahifani HTML qilib chiqaradi
npm run check:seo     # title/description uzunligi, h1, lang, canonical, hreflang, alt, JSON-LD
```

Deploy’dan keyin:
- https://search.google.com/test/rich-results — bosh sahifa (AutoRepair, FAQPage) va bitta xizmat sahifasi (Service, BreadcrumbList).
- https://pagespeed.web.dev — mobil natija.
