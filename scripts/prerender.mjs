// Turns the React app into one static HTML file per route, plus sitemap.xml and robots.txt.
import { existsSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

function findSsrEntry() {
  const pinned = ['dist-ssr/entry-server.js', 'dist-ssr/assets/entry-server.js']
  for (const file of pinned) if (existsSync(file)) return file

  const assetsDir = 'dist-ssr/assets'
  if (existsSync(assetsDir)) {
    const hashed = readdirSync(assetsDir).find((file) => /^entry-server-.*\.js$/.test(file))
    if (hashed) return join(assetsDir, hashed)
  }

  throw new Error('Could not find the SSR entry. Expected dist-ssr/entry-server.js or dist-ssr/assets/entry-server-*.js')
}

const { render, routes, siteUrl, headTags } = await import(pathToFileURL(findSsrEntry()).href)

// Cloudflare Vite plugin writes the client build to dist/client. Plain Vite writes to dist.
const outDir = existsSync('dist/client/index.html') ? 'dist/client' : 'dist'
const template = readFileSync(join(outDir, 'index.html'), 'utf8')
// Preload the Latin font so headings do not reflow.
const font = readdirSync(join(outDir, 'assets')).find((f) => /latin-wght-normal.*\.woff2$/.test(f) && !f.includes('latin-ext'))
const preload = font ? `\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />` : ''

const page = (path) => template
  .replace('<!--head-->', () => headTags(path) + preload)
  .replace('<!--app-->', () => render(path))

for (const { path } of routes) writeFileSync(path === '/' ? join(outDir, 'index.html') : join(outDir, `${path.slice(1)}.html`), page(path))
writeFileSync(join(outDir, '404.html'), page('/404'))

writeFileSync(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${siteUrl}${r.path}</loc></url>`).join('\n')}
</urlset>
`)
writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} pages and 404.html for ${siteUrl}`)
