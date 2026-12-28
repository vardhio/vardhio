import { isPlaceholder, site } from '../config/site'
import { legalLinks, nav } from '../data/content'
import { Text } from './Text'

export function Footer() {
  const link = 'text-white/75 hover:text-white'
  return (
    <footer className="bg-deep text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <img src="/brand/vardhio_horizontal_reversed.svg" alt="Vardhio" width="138" height="48" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            Vardhio is an AI-powered local business growth platform, developed and operated by {site.company}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-3 font-bold">Vardhio</p>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => <li key={n.href}><a className={link} href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="mb-3 font-bold">Legal</p>
          <ul className="space-y-2 text-sm">
            {legalLinks.map((n) => <li key={n.href}><a className={link} href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="text-sm leading-6 text-white/75">
          <p className="mb-3 text-base font-bold text-white">{site.company}</p>
          <p>{site.address}</p>
          <p className="mt-2">{site.registration}</p>
          <p className="mt-2 [&_mark]:text-white">
            {isPlaceholder(site.supportEmail)
              ? <Text>{site.supportEmail}</Text>
              : <a className={link} href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>}
          </p>
          <p className="mt-2 [&_mark]:text-white">
            {isPlaceholder(site.phone)
              ? <Text>{site.phone}</Text>
              : <a className={link} href={`tel:${site.phoneTel}`}>{site.phone}</a>}
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-5 text-xs leading-5 text-white/65">
          © 2026 {site.company}. All rights reserved. Google, Facebook, Instagram and WhatsApp are trademarks of their
          owners. Vardhio is an independent product and is not endorsed by Google or Meta.
        </p>
      </div>
    </footer>
  )
}
