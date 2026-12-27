import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function getSiteUrl(value) {
  if (!value?.trim()) return null

  const url = new URL(value.trim())
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('VITE_SITE_URL must be a public HTTP(S) URL without credentials, query or fragment.')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

function portfolioSeo(site) {
  const image = site ? new URL('og-image.png', site).href : '/og-image.png'

  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const tags = [
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
      ]
      if (site) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: site.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: site.href } },
        )
      }
      return tags
    },
    generateBundle() {
      let robots = 'User-agent: *\nAllow: /\n'
      if (site) {
        robots += `\nSitemap: ${new URL('sitemap.xml', site).href}\n`
        // This is a single page. Its section anchors aren't separate URLs.
        const location = site.href.replaceAll('&', '&amp;')
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${location}</loc></url>
</urlset>
`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_SITE_URL')
  const site = getSiteUrl(env.VITE_SITE_URL)
  return {
    base: site?.pathname ?? '/',
    plugins: [react(), portfolioSeo(site)],
  }
})
