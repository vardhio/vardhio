import { Check, ChevronDown, X } from 'lucide-react'
import { faqs, plans } from '../../data/content'
import { LiveMark, Rings } from '../Rings'
import { Text } from '../Text'

export function Pricing() {
  return (
    <section id="pricing" className="bg-mist py-20 lg:py-28">
      <div data-reveal className="wrap">
        <h2 className="h2">Plans for different stages</h2>
        <p className="lead mt-4">Monthly plans for Google, Facebook, Instagram and WhatsApp. AI features run on credits that come with each plan.</p>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-2">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col rounded-[1.75rem] bg-white p-7 sm:p-8 ${p.featured ? 'border-2 border-deep shadow-[0_18px_40px_-24px_rgba(7,59,55,0.45)]' : 'border border-line'}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-[1.7rem] font-extrabold tracking-[-0.03em]">{p.name}</h3>
                {p.featured && p.badge && (
                  <span className="rounded-full bg-marigold px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.06em] text-deep">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[0.98rem] leading-6 text-muted">{p.tagline}</p>
              <p className="mt-7 flex items-end gap-1.5">
                <span className="text-[2.55rem] font-extrabold leading-none tracking-[-0.04em] text-ink">₹{p.price}</span>
                <span className="pb-1 text-sm text-muted">/month</span>
              </p>
              <p className="mt-3 text-[0.98rem]">
                <span className="font-bold text-ink">{p.credits} AI credits</span>
                <span className="text-muted"> each month</span>
              </p>
              <ul className="mt-6 mb-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f.label} className={`flex items-start gap-3 text-[0.95rem] leading-6 ${f.included ? 'text-ink' : 'text-muted'}`}>
                    <span
                      className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${f.included ? 'bg-tint text-teal' : 'bg-[#fde8e6] text-[#d92d20]'}`}
                      aria-hidden="true"
                    >
                      {f.included ? <Check size={13} strokeWidth={3} /> : <X size={13} strokeWidth={3} />}
                    </span>
                    <span>
                      <span className="sr-only">{f.included ? 'Included: ' : 'Not included: '}</span>
                      {f.label}
                    </span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`btn mt-auto w-full ${p.featured ? 'bg-deep text-white hover:bg-ink' : 'btn-ghost'}`}>
                Get Early Access
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="faqs" className="py-20 lg:py-28">
      <div data-reveal className="wrap grid gap-10 lg:grid-cols-[1fr_1.8fr]">
        <div>
          <h2 className="h2">Frequently asked questions</h2>
          <p className="lead mt-4">Something else on your mind? <a href="#contact" className="font-semibold text-teal underline">Ask us</a>.</p>
        </div>
        <div className="border-b border-line">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-bold">{q}</h3>
                <ChevronDown size={20} className="shrink-0 text-teal transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-8 leading-7 text-muted"><Text>{a}</Text></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-teal py-20 text-center lg:py-28">
      <Rings flow className="-bottom-24 -left-24 w-[26rem] text-white/10" />
      <Rings flow className="-bottom-24 -right-24 w-[26rem] text-white/10" />
      <div data-reveal className="wrap relative">
        <LiveMark onDark className="mx-auto mb-8 w-28" />
        <h2 className="h2 mx-auto max-w-2xl !text-white">Ready to Make Your Business Grow Smarter?</h2>
        <p className="mx-auto mt-5 max-w-lg leading-7 text-white/90">Manage Google, social media, WhatsApp and AI content from one place with Vardhio.</p>
        <a href="#contact" className="btn btn-gold mt-8">Get Early Access</a>
      </div>
    </section>
  )
}
