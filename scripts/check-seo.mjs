// Generatsiya qilingan sahifalarni tekshiradi (npm run generate dan keyin):
// title ≤ 60, description ≤ 155, bitta h1, <html lang>, canonical, hreflang (uz, ru, x-default),
// og:image, JSON-LD (BreadcrumbList), har bir <img>da alt, title/description takrorlanmasligi.
// Ishga tushirish: npm run check:seo
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '.output', 'public')
if (!fs.existsSync(root)) {
  console.error('Avval: npm run generate')
  process.exit(1)
}

const files = []
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (!e.name.startsWith('_')) walk(p)
    } else if (e.name === 'index.html') files.push(p)
  }
}
walk(root)

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))
  return m ? decode(m[1]) : null
}
const metaContent = (html, key, val) => {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]).find((t) => attr(t, key) === val)
  return tag ? attr(tag, 'content') : null
}

let errors = 0
const titles = new Map()
const descs = new Map()
const rows = []

for (const file of files.sort()) {
  const rel = '/' + path.relative(root, path.dirname(file)).split(path.sep).join('/')
  const url = rel === '/' ? '/' : rel
  const html = fs.readFileSync(file, 'utf8')
  const problems = []

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
  const desc = metaContent(html, 'name', 'description') ?? ''
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1]
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length
  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).find((t) => attr(t, 'rel') === 'canonical')
  const hreflangs = [...html.matchAll(/<link\b[^>]*hreflang="([^"]+)"[^>]*>/gi)].map((m) => m[1])
  const ogImage = metaContent(html, 'property', 'og:image')
  const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])

  if (!title) problems.push('title yo‘q')
  else if (title.length > 60) problems.push(`title ${title.length} belgi: "${title}"`)
  if (!desc) problems.push('description yo‘q')
  else if (desc.length > 155) problems.push(`description ${desc.length} belgi`)
  if (!lang) problems.push('<html lang> yo‘q')
  else if (lang !== (url.startsWith('/ru') ? 'ru' : 'uz')) problems.push(`lang="${lang}" noto‘g‘ri`)
  if (h1s !== 1) problems.push(`h1 soni: ${h1s}`)
  if (!canonical) problems.push('canonical yo‘q')
  for (const h of ['uz', 'ru', 'x-default']) if (!hreflangs.includes(h)) problems.push(`hreflang ${h} yo‘q`)
  if (!ogImage) problems.push('og:image yo‘q')
  if (!jsonLd.length) problems.push('JSON-LD yo‘q')
  else {
    try {
      const data = jsonLd.map((s) => JSON.parse(s))
      const types = data.flatMap((d) => (d['@graph'] ?? [d]).map((n) => n['@type']))
      if (url !== '/' && url !== '/ru' && !types.includes('BreadcrumbList')) problems.push('BreadcrumbList yo‘q')
    } catch (e) {
      problems.push('JSON-LD parse xato: ' + e.message)
    }
  }
  for (const img of imgs) {
    const alt = attr(img, 'alt')
    if (alt === null) problems.push('alt yo‘q: ' + (attr(img, 'src') ?? img.slice(0, 60)))
    if (!attr(img, 'width') || !attr(img, 'height')) problems.push('width/height yo‘q: ' + (attr(img, 'src') ?? ''))
  }

  if (titles.has(title)) problems.push(`title takrorlangan (${titles.get(title)})`)
  titles.set(title, url)
  if (descs.has(desc)) problems.push(`description takrorlangan (${descs.get(desc)})`)
  descs.set(desc, url)

  rows.push({ url, t: title.length, d: desc.length })
  if (problems.length) {
    errors += problems.length
    console.log(`✗ ${url}`)
    for (const p of problems) console.log('   - ' + p)
  }
}

console.log(`\n${files.length} sahifa tekshirildi. Eng uzun title: ${Math.max(...rows.map((r) => r.t))}, eng uzun description: ${Math.max(...rows.map((r) => r.d))}.`)
if (errors) {
  console.log(`${errors} ta muammo topildi.`)
  process.exit(1)
}
console.log('Hammasi joyida ✓')
