// Brend fayllarini yaratadi: favicon (svg, ico, png), apple-touch-icon, manifest ikonalari, OG rasm 1200×630
// va LED solishtirish uchun vaqtinchalik placeholder rasmlar.
// Ishga tushirish: node scripts/generate-brand-assets.mjs
// Natija public/ ga yoziladi va git’ga commit qilinadi (build paytida ishlamaydi).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pub = (...p) => path.join(root, 'public', ...p)

const ACCENT = '#ffc233'
const BG = '#0b0c0e'

// ── Logo belgisi: fara + uzoq nur chiziqlari ─────────────────────────────────
const mark = (size, { radius = 8, pad = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${32 + pad * 2} ${32 + pad * 2}" width="${size}" height="${size}">
  <rect x="${-pad}" y="${-pad}" width="${32 + pad * 2}" height="${32 + pad * 2}" rx="${radius}" fill="${BG}"/>
  <path d="M17.5 8.5c4.7 0 8 3.3 8 7.5s-3.3 7.5-8 7.5c-1 0-1.6-.6-1.6-1.6V10.1c0-1 .6-1.6 1.6-1.6z" fill="${ACCENT}"/>
  <path d="M6 11h7M6 14.7h7M6 18.3h7M6 22h7" stroke="${ACCENT}" stroke-width="2" stroke-linecap="round"/>
</svg>`

fs.writeFileSync(pub('favicon.svg'), mark(32))

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer()

await sharp(await png(mark(512), 180)).toFile(pub('apple-touch-icon.png'))
await sharp(await png(mark(512), 192)).toFile(pub('icon-192.png'))
await sharp(await png(mark(512), 512)).toFile(pub('icon-512.png'))
// maskable: belgining atrofida xavfsiz bo‘shliq
await sharp(await png(mark(512, { radius: 0, pad: 7 }), 512)).toFile(pub('icon-maskable-512.png'))

// favicon.ico — ichida 16, 32, 48 px PNG
const icoSizes = [16, 32, 48]
const icoImages = await Promise.all(icoSizes.map((s) => png(mark(s), s)))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(icoImages.length, 4)
let offset = 6 + 16 * icoImages.length
const dir = icoImages.map((img, i) => {
  const e = Buffer.alloc(16)
  e.writeUInt8(icoSizes[i] % 256, 0)
  e.writeUInt8(icoSizes[i] % 256, 1)
  e.writeUInt8(0, 2)
  e.writeUInt8(0, 3)
  e.writeUInt16LE(1, 4)
  e.writeUInt16LE(32, 6)
  e.writeUInt32LE(img.length, 8)
  e.writeUInt32LE(offset, 12)
  offset += img.length
  return e
})
fs.writeFileSync(pub('favicon.ico'), Buffer.concat([header, ...dir, ...icoImages]))

fs.writeFileSync(
  pub('site.webmanifest'),
  JSON.stringify(
    {
      name: 'DALNIY.UZ — fara remonti',
      short_name: 'DALNIY.UZ',
      lang: 'uz',
      start_url: '/',
      display: 'standalone',
      background_color: BG,
      theme_color: BG,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
)

// ── OG rasm 1200×630 ─────────────────────────────────────────────────────────
const W = 1200
const H = 630
const photo = await sharp(pub('images/oldin-keyin/fara-polirovka-keyin.webp'))
  .resize(640, 480, { fit: 'cover' })
  .toBuffer()
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${H}">
  <defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="${BG}"/><stop offset=".35" stop-color="${BG}" stop-opacity="0"/></linearGradient></defs>
  <rect width="640" height="${H}" fill="url(#f)"/></svg>`)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <style>text{font-family:'Segoe UI','Inter',Arial,sans-serif}</style>
  <g transform="translate(64,96)">${mark(72).replace('<svg ', '<svg x="0" y="0" ')}</g>
  <text x="156" y="150" font-size="64" font-weight="800" fill="#f4f4f5">DALNIY<tspan fill="${ACCENT}">.UZ</tspan></text>
  <text x="64" y="290" font-size="46" font-weight="700" fill="#f4f4f5">${esc('Fara remonti va')}</text>
  <text x="64" y="346" font-size="46" font-weight="700" fill="#f4f4f5">${esc('LED linza qo‘yish')}</text>
  <text x="64" y="404" font-size="30" font-weight="500" fill="#b6b8bf">${esc('Ремонт фар и установка LED линз')}</text>
  <rect x="64" y="462" width="560" height="64" rx="16" fill="${ACCENT}"/>
  <text x="88" y="504" font-size="28" font-weight="700" fill="#15120a">${esc('Sergeli avtobozori · Toshkent')}</text>
  <text x="64" y="574" font-size="28" font-weight="600" fill="#f4f4f5">+998 94 320 11 61</text>
</svg>`)
fs.mkdirSync(pub('og'), { recursive: true })
await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
  .composite([
    { input: photo, left: W - 640, top: (H - 480) / 2 },
    { input: fade, left: W - 640, top: 0 },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(pub('og/dalniy-uz.jpg'))

// ── LED solishtirish uchun vaqtinchalik rasmlar (haqiqiy foto kelguncha) ─────
const road = (beam) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06070a"/><stop offset="1" stop-color="#0f1117"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="${beam.color}" stop-opacity="${beam.near}"/>
      <stop offset="1" stop-color="${beam.color}" stop-opacity="${beam.far}"/>
    </linearGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="${beam.blur}"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  <rect y="440" width="1600" height="460" fill="#0c0d11"/>
  <polygon points="740,440 860,440 1480,900 120,900" fill="#15171c"/>
  <polygon points="744,440 750,440 168,900 132,900" fill="#24272e"/>
  <polygon points="850,440 856,440 1468,900 1432,900" fill="#24272e"/>
  <g fill="#30333b">
    <polygon points="797,470 803,470 806,500 794,500"/><polygon points="793,540 807,540 811,590 789,590"/>
    <polygon points="787,650 813,650 819,730 781,730"/><polygon points="779,800 821,800 828,900 772,900"/>
  </g>
  <polygon points="${beam.points}" fill="url(#beam)" filter="url(#soft)"/>
</svg>`

fs.mkdirSync(pub('images/placeholders'), { recursive: true })
fs.writeFileSync(
  pub('images/placeholders/yol-galogen.svg'),
  road({ color: '#ffc46b', near: 0.32, far: 0.02, blur: 26, points: '430,900 1170,900 900,690 700,690' }),
)
fs.writeFileSync(
  pub('images/placeholders/yol-led-linza.svg'),
  road({ color: '#eef3ff', near: 0.5, far: 0.06, blur: 8, points: '250,900 1350,900 1010,560 640,580' }),
)

console.log('brand assets: ok')
