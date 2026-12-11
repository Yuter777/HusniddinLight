// `nuxi generate` paytida ishlatiladigan ipxStatic provayderi (nuxt.config.ts → image.providers.ipxStatic).
// Asl ipxStatic bilan bir xil, faqat brauzerda rasm manzilidagi `&` → `%26` (sababi: utils/ipx-url.ts).
// Serverda (prerender) `&` qoladi: Nitro rasm fayllarini aynan shu manzil bo‘yicha yaratadi.
// Tayyor HTML’dagi manzillar esa nuxt.config.ts dagi `prerender:generate` hookida `%26` ga o‘tkaziladi,
// shuning uchun gidratsiyada HTML va brauzer hisoblagan manzil bir xil chiqadi.
import { defineProvider } from '@nuxt/image/runtime'
import ipxStatic from '@nuxt/image/runtime/providers/ipxStatic'
import { encodeIpxUrl } from '../utils/ipx-url'

export default defineProvider(() => {
  const base = ipxStatic()
  return {
    ...base,
    getImage(src: string, options: any, ctx: any) {
      const image = base.getImage(src, options, ctx)
      return import.meta.client ? { ...image, url: encodeIpxUrl(image.url) } : image
    },
  }
})
