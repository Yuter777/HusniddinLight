import { SITE_URL } from '../../content/site'

// robots.txt — prerender paytida statik fayl bo‘lib chiqadi.
export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n')
})
