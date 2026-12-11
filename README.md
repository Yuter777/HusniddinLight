# DALNIY.UZ

Toshkentdagi fara ustaxonasi sayti: fara remonti, LED/bi-LED linza, polirovka, steklo almashtirish, sozlash.
Nuxt 3 + `@nuxtjs/i18n` + `@nuxt/image` + Tailwind. Statik generatsiya: har bir sahifa tayyor HTML bo‘lib chiqadi.

## Buyruqlar

```bash
npm install
npm run dev          # http://localhost:3000
npm run generate     # .output/public — Vercel shu papkani chiqaradi
npm run preview      # generatsiya qilingan saytni lokal ko‘rish
npm run check:seo    # generate’dan keyin SEO tekshiruvi
```

**Hosting.** Vercel — `vercel.json`. Cloudflare Workers — `wrangler.jsonc`: `npx wrangler deploy` o‘zi
`npm run generate` ni ishga tushirib, `.output/public` ni statik sayt sifatida yuklaydi (keshlash — `public/_headers`).
`wrangler.jsonc` ni o‘chirmang: usiz wrangler loyihani "Nuxt server" deb o‘zi sozlaydi va build yiqiladi.

## Qayerda nima turadi

| Nima | Fayl |
|---|---|
| Sayt manzili (`SITE_URL`) | `content/site.ts` |
| Telefon, Telegram, Instagram, manzil, ish vaqti, koordinatalar | `content/business.ts` |
| Tasdiqlanmagan da’volar va ochiq savollar | `content/facts.ts` |
| Oldin/keyin rasmlari, hero, OG rasm | `content/media.ts` |
| Xizmatlar (uz + ru matnlar, FAQ) | `data/services.ts` |
| Mashina modellari | `data/cars.ts` |
| Bosh sahifa FAQ | `data/faq.ts` |
| URL’lar (uz ↔ ru) | `data/routes.ts` |
| Interfeys matnlari (tugmalar, sarlavhalar) | `i18n/locales/uz.json`, `ru.json` |
| JSON-LD (AutoRepair, Service, FAQPage, BreadcrumbList) | `utils/schema.ts` |
| sitemap.xml, robots.txt | `server/routes/` |

**Yangi model qo‘shish:** `data/cars.ts`dagi `cars` massiviga bitta obyekt qo‘shing va rasmini `public/images/cars/` ga tashlang.
Sahifa (`/fara-remont/<slug>` va `/ru/remont-far/<slug>`), sitemap, ichki havolalar va FAQ’dagi ro‘yxat avtomatik yangilanadi.

**Favicon va OG rasmni qayta yaratish:** `node scripts/generate-brand-assets.mjs`.

Domen, Search Console, xaritalar va rasmlar bo‘yicha ishlar: [SEO_CHECKLIST.md](SEO_CHECKLIST.md).
