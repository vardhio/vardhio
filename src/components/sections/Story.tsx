import { LiveMark } from '../Rings'
import { Bot, Check, Layers, MessagesSquare, Sparkles, Wallet, Workflow } from 'lucide-react'

export function HowItWorks() {
  const steps = [
    ['Set Up Your Business', 'Add your business profile and locations, invite team members and choose a plan.'],
    ['Connect and Create', 'Connect Google, Facebook, Instagram and WhatsApp, then generate posts, creatives and replies with AI.'],
    ['Publish, Reply and Grow', 'Schedule content, manage reviews and chats, and keep every customer conversation in one place.'],
  ]
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div data-reveal className="wrap">
        <div className="flex items-center justify-between gap-6">
          <h2 className="h2">How It Works</h2>
          <LiveMark className="w-20 shrink-0 sm:w-28" />
        </div>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative">
              {i < 2 && <span aria-hidden="true" className="absolute left-16 right-0 top-7 hidden h-0.5 bg-line md:block" />}
              <span className="grid size-14 place-items-center rounded-full border-[5px] border-teal text-lg font-extrabold text-deep">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 max-w-xs leading-7 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Why() {
  const reasons = [
    [Layers, 'Multiple platforms in one place'],
    [Sparkles, 'AI-powered content creation'],
    [MessagesSquare, 'Reviews, comments and WhatsApp chats in one place'],
    [Bot, 'Automated replies, FAQs and follow-ups'],
    [Workflow, 'Content calendar and scheduled publishing'],
    [Wallet, 'Monthly plans, AI credits and recharge'],
  ] as const
  return (
    <section className="bg-mist py-20 lg:py-24">
      <div data-reveal className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
        <h2 className="h2">Spend Less Time Managing Tools. More Time Growing Your Business.</h2>
        <ul className="divide-y divide-line rounded-2xl border border-line bg-white px-5">
          {reasons.map(([Icon, label]) => (
            <li key={label} className="flex items-center gap-4 py-4 font-bold text-deep">
              <Icon size={20} className="shrink-0 text-teal" aria-hidden="true" />{label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div data-reveal className="wrap grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="h2">Helping Businesses Grow Smarter with Technology.</h2>
          <p className="lead mt-5">Vardhio is an AI-powered business growth platform for local businesses. It brings Google Business Profile, Facebook, Instagram, WhatsApp and AI content creation together.</p>
          <p className="lead mt-4">Business owners can manage locations, work with their team, publish content, reply to customers and track usage from one place.</p>
          <p className="lead mt-4">Vardhio is developed and operated by <strong className="text-deep">Mandasa Technologies Pvt Ltd</strong>, a technology company focused on building practical digital solutions for businesses.</p>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            {['Vardhio is the product you use', 'Mandasa Technologies Pvt Ltd owns and operates it'].map((t) => (
              <li key={t} className="flex gap-2"><Check size={17} className="text-teal" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-tint p-10">
          <LiveMark className="mx-auto w-full max-w-[15rem]" label="Vardhio growth rings with marigold moving through them" />
          <p className="mt-6 text-center text-5xl font-extrabold tracking-tight text-deep">vardhio</p>
        </div>
      </div>
    </section>
  )
}
