import type { ReactNode } from 'react'
import { Camera, CalendarDays, Inbox, LayoutGrid, MapPin, Sparkles, Star } from 'lucide-react'

const tabs = [[LayoutGrid, 'Home'], [MapPin, 'Google'], [CalendarDays, 'Posts'], [Inbox, 'Chats'], [Sparkles, 'Create']] as const

/** Every product visual is the same mobile web app: browser bar, app header, screen and bottom tabs. */
export function Phone({ title, label, active, className = '', children }: { title: string; label: string; active: number; className?: string; children: ReactNode }) {
  return (
    <figure role="img" aria-label={label} className={`m-0 mx-auto w-full max-w-[17.5rem] text-left ${className}`}>
      <div aria-hidden="true" className="rounded-[2.4rem] bg-[#0b2326] p-2 text-ink shadow-[0_30px_50px_-28px_rgba(7,59,55,.55)] ring-1 ring-white/20">
        <div className="flex h-[35rem] flex-col overflow-hidden rounded-[1.95rem] bg-mist">
          <div className="bg-white px-3 pb-2 pt-2.5">
            <div className="mx-auto mb-2 h-1 w-14 rounded-full bg-[#0b2326]/80" />
            <p className="rounded-full bg-mist py-1 text-center text-[0.6rem] font-semibold text-muted">app.vardhio.com</p>
          </div>
          <div className="flex items-center justify-between gap-2 border-b border-line bg-white px-3 pb-2">
            <span className="flex min-w-0 items-center gap-2">
              <img src="/brand/vardhio_icon_full-color.svg" alt="" width="22" height="22" loading="lazy" />
              <span className="truncate text-[0.8rem] font-bold text-deep">{title}</span>
            </span>
            <span className="shrink-0 rounded-full bg-mist px-2 py-0.5 text-[0.55rem] font-semibold text-muted">Sample data</span>
          </div>
          <div className="min-h-0 flex-1 space-y-2 overflow-hidden p-2.5">{children}</div>
          <div className="grid grid-cols-5 border-t border-line bg-white pb-2 pt-1.5">
            {tabs.map(([Icon, name], i) => (
              <span key={name} className={`flex flex-col items-center gap-0.5 text-[0.52rem] font-bold ${i === active ? 'text-teal' : 'text-muted'}`}>
                <Icon size={15} />{name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  )
}

export function Panel({ title, side, className = '', children }: { title?: string; side?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-xl border border-line bg-white p-3 ${className}`}>
      {title && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[0.75rem] font-bold text-deep">{title}</span>
          {side}
        </div>
      )}
      {children}
    </div>
  )
}

export const Chip = ({ children, tone = 'teal' }: { children: ReactNode; tone?: 'teal' | 'gold' | 'grey' }) => (
  <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[0.62rem] font-bold ${{ teal: 'bg-tint text-teal', gold: 'bg-marigold/20 text-[#7a4c00]', grey: 'bg-mist text-muted' }[tone]}`}>
    {children}
  </span>
)

export const Btn = ({ children, ghost }: { children: ReactNode; ghost?: boolean }) => (
  <span className={`inline-block rounded-md px-2.5 py-1 text-[0.65rem] font-bold ${ghost ? 'border border-line text-deep' : 'bg-teal text-white'}`}>{children}</span>
)

export const Stars = ({ n }: { n: number }) => (
  <span className="flex gap-px text-marigold">
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={10} fill={i < n ? 'currentColor' : 'none'} />)}
  </span>
)

export const Channel = ({ c }: { c: 'G' | 'f' | 'IG' | 'WA' }) => (
  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-deep text-[0.6rem] font-extrabold text-white">
    {c === 'IG' ? <Camera size={12} /> : c}
  </span>
)

/** Promotional artwork drawn in CSS to stand in for AI-generated creatives. */
export function Creative({ variant, className = '' }: { variant: 0 | 1 | 2 | 3; className?: string }) {
  const v = [
    { bg: 'bg-deep text-white', ring: 'border-marigold', head: 'Weekend brunch', sub: 'Sat and Sun, 9 to 1' },
    { bg: 'bg-marigold text-deep', ring: 'border-white', head: 'Buy 2 coffees, get a muffin', sub: 'This week only' },
    { bg: 'bg-tint text-deep', ring: 'border-teal', head: 'New: mango cold brew', sub: 'Now on the menu' },
    { bg: 'bg-teal text-white', ring: 'border-marigold', head: 'Happy New Year', sub: 'From Sunrise Cafe' },
  ][variant]
  return (
    <div className={`relative flex aspect-square flex-col justify-end overflow-hidden rounded-lg p-2.5 ${v.bg} ${className}`}>
      <span className={`absolute -right-5 -top-5 size-20 rounded-full border-[7px] ${v.ring}`} />
      <span className={`absolute right-0 top-2 size-9 rounded-full border-[5px] ${v.ring}`} />
      <span className="relative text-[0.78rem] font-extrabold leading-tight">{v.head}</span>
      <span className="relative mt-1 text-[0.58rem] font-semibold opacity-85">{v.sub}</span>
    </div>
  )
}
