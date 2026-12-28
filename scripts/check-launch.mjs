// Lists every placeholder still visible in the built site. Exits 1 until all are filled.
import { readFileSync, readdirSync, existsSync } from 'node:fs'

if (!existsSync('dist')) { console.error('Run "npm run build" first.'); process.exit(1) }
const found = new Map()
for (const file of readdirSync('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(`dist/${file}`, 'utf8')
  for (const [, text] of html.matchAll(/<mark[^>]*>\[(.*?)\]<\/mark>/gs)) {
    const label = text.replace(/<!--.*?-->/g, '')
    found.set(label, (found.get(label) ?? new Set()).add(file))
  }
}
if (!found.size) { console.log('No placeholders left.'); process.exit(0) }
console.log(`${found.size} placeholders still to fill:\n`)
for (const [label, files] of found) console.log(`- ${label}  (${[...files].join(', ')})`)
process.exit(1)
