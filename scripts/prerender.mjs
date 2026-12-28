// Turns the React app into one static HTML file per route, plus sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { render, routes, siteUrl, headTags } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
// Preload the Latin font so headings do not reflow.
const font = readdirSync('dist/assets').find((f) => /latin-wght-normal.*\.woff2$/.test(f) && !f.includes('latin-ext'))
const preload = font ? `\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />` : ''

const page = (path) => template
  .replace('<!--head-->', () => headTags(path) + preload)
  .replace('<!--app-->', () => render(path))

for (const { path } of routes) writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}.html`, page(path))
writeFileSync('dist/404.html', page('/404'))

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${siteUrl}${r.path}</loc></url>`).join('\n')}
</urlset>
`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} pages and 404.html for ${siteUrl}`)
