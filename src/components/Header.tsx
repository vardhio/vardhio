import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/content'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <a href="/#home" aria-label="Vardhio home" className="shrink-0">
          <img src="/brand/vardhio_horizontal_full-color.svg" alt="Vardhio" width="126" height="44" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[0.92rem] font-semibold text-muted hover:text-deep">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="/#contact" className="btn btn-primary !min-h-11 !px-5">Get Started</a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <ul className="wrap py-2">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="block py-3 font-semibold text-deep">{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
