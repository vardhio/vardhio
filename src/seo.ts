import { isPlaceholder, site } from './config/site'
import { policies } from './content/legal'

const home = {
  path: '/',
  title: 'Vardhio | AI Business Growth Platform for Local Businesses',
  description: 'Manage Google Business Profile, schedule AI social media posts and automate WhatsApp Business chats with Vardhio.',
}

export const routes = [home, ...policies.map((p) => ({ path: p.path, title: p.seoTitle, description: p.description }))]
export const siteUrl = site.url

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function jsonLd(path: string, title: string) {
  const org = {
    '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.company, url: `${site.url}/`,
    logo: `${site.url}/favicon-512x512.png`, brand: { '@type': 'Brand', name: site.name },
    ...(isPlaceholder(site.supportEmail) ? {} : { email: site.supportEmail }),
    ...(isPlaceholder(site.phone) ? {} : { telephone: site.phoneTel }),
    ...(isPlaceholder(site.address) ? {} : { address: site.address }),
    ...(site.social.some((s) => s.href) ? { sameAs: site.social.filter((s) => s.href).map((s) => s.href) } : {}),
  }
  const graph: object[] = [
    org,
    { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: `${site.url}/`, publisher: { '@id': org['@id'] } },
  ]
  if (path === '/')
    graph.push({
      '@type': 'SoftwareApplication', name: site.name, url: `${site.url}/`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
      description: home.description, publisher: { '@id': org['@id'] },
    })
  else
    graph.push({
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: title, item: `${site.url}${path}` },
      ],
    })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

export function headTags(path: string) {
  const r = routes.find((x) => x.path === path)
  if (!r) return '<title>Page not found | Vardhio</title>\n<meta name="robots" content="noindex" />'
  const url = `${site.url}${path}`
  const t = esc(r.title), d = esc(r.description), image = `${site.url}/og-image.png`
  const crumb = policies.find((p) => p.path === path)?.title ?? 'Home'
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Vardhio" />',
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Vardhio, AI business growth platform, by Mandasa Technologies Pvt Ltd" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${jsonLd(path, crumb)}</script>`,
  ].join('\n    ')
}
