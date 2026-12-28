import { useState } from 'react'
import { HomeScreen, unifiedViews } from '../mockups/screens'
import { Rings } from '../Rings'

export function Unified() {
  const [view, setView] = useState(0)
  return (
    <section className="relative overflow-hidden bg-deep py-20 lg:py-28">
      <Rings flow className="-right-40 -top-10 w-[36rem] text-teal/45" />
      <div data-reveal className="wrap relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
        <h2 className="h2 max-w-2xl !text-white">Your Business. Your Marketing. One Connected Platform.</h2>
        <p className="mt-5 max-w-xl leading-7 text-white/75">Reviews, posts, comments and WhatsApp chats arrive in one feed. Tap a channel to see how it looks.</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a channel to preview">
          {unifiedViews.map((v, i) => (
            <button key={v} type="button" aria-pressed={view === i} onClick={() => setView(i)}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-bold ${view === i ? 'bg-marigold text-deep' : 'border border-white/30 text-white hover:border-white'}`}>
              {v}
            </button>
          ))}
        </div>
        </div>
        <HomeScreen view={view} />
      </div>
    </section>
  )
}
