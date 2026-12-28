import { ChatScreen, HomeScreen, ResultsScreen, ReviewScreen } from '../mockups/screens'
import { Rings } from '../Rings'

export function Hero() {
  const slot = 'w-[16.5rem] shrink-0 snap-center lg:w-auto'
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="wrap load-in relative grid items-end gap-8 pb-12 pt-12 lg:grid-cols-[1.45fr_1fr] lg:pt-20">
        <h1 className="text-[clamp(2.4rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          Your AI-Powered Growth Partner for Every Business.
        </h1>
        <div>
          <p className="lead">Manage Google Business Profile, Facebook, Instagram and WhatsApp from one place. Create content with AI, reply to customers and keep every location organised.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">Get Early Access</a>
            <a href="#features" className="btn btn-ghost">Explore Features</a>
          </div>
          <p className="mt-4 text-sm text-muted">Built for owners who manage their business on the move.</p>
        </div>
      </div>
      <div className="load-in-late relative overflow-hidden bg-deep py-14">
        <Rings className="-bottom-24 left-1/2 w-[70rem] -translate-x-1/2 text-teal/50" />
        <div className="relative mx-auto flex max-w-[75rem] snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-8.25rem)] pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-5">
          <HomeScreen className={slot} />
          <ReviewScreen className={`${slot} lg:translate-y-4`} />
          <ChatScreen className={slot} />
          <ResultsScreen className={`${slot} lg:translate-y-4`} />
        </div>
        <p className="relative mt-6 text-center text-sm text-white/75 lg:hidden">Swipe to see more screens</p>
      </div>
    </section>
  )
}
