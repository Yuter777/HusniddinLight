// Statik IPX rasm manzillari: /_ipx/f_avif&q_70&s_360x214/images/... — modifikatorlar `&` bilan ajratilgan.
// Cloudflare statik fayl serveri yo‘lda `&` ko‘rsa, uni `%26` ga 307 redirect qiladi (har bir rasmga ortiqcha so‘rov).
// Fayllar diskda `&` bilan qoladi, brauzerga esa `%26` shakli beriladi: Cloudflare ham, Vercel ham uni
// to‘g‘ridan-to‘g‘ri 200 bilan beradi.

/** Bitta manzil: modifikatorlar qismidagi `&` → `%26`. */
export function encodeIpxUrl(url: string): string {
  return url.replace(/\/_ipx\/([^/]+)/, (_, mods: string) => '/_ipx/' + mods.replace(/&/g, '%26'))
}

/** Tayyor HTML ichidagi barcha /_ipx/ manzillar (atributlarda `&` → `&amp;` bo‘lib yozilgan). */
export function encodeIpxUrlsInHtml(html: string): string {
  return html.replace(/\/_ipx\/[^/"'\s]+/g, (seg) => seg.replace(/&amp;|&/g, '%26'))
}
