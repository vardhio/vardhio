import type { ReactNode } from 'react'
import { Check, Gauge, Inbox, MapPin, Share2, Sparkles } from 'lucide-react'
import { BriefScreen, CalendarScreen, CaptionScreen, ChatScreen, CreditsScreen, GooglePostScreen, InboxScreen, ResultsScreen, ReviewScreen } from '../mockups/screens'

const areas = [
  {
    id: 'google-business', icon: MapPin, name: 'Google Business Growth', title: 'Look after your Google Business Profile',
    text: 'Keep your listing accurate, answer reviews and post updates so customers can find and trust your business.',
    points: ['Connect Google Business Profile', 'Profile audit and optimization', 'Review management and AI review replies', 'Google Posts and AI content generation', 'Photo and media management', 'Performance insights and local visibility tracking'],
    note: 'Search and Maps positions are decided by Google. Vardhio does not guarantee rankings.',
    visual: <><ReviewScreen /><GooglePostScreen /></>,
  },
  {
    id: 'social-media', icon: Share2, name: 'AI Social Media Management', title: 'Plan, create and publish for Facebook and Instagram',
    text: 'Create posts, schedule them on a calendar and keep comments and Instagram messages moving.',
    points: ['Facebook and Instagram account connection', 'AI caption and post generation', 'AI image and creative generation', 'Scheduled and automatic publishing', 'Comment auto-replies', 'Instagram DM automation', 'Content calendar'],
    visual: <><CalendarScreen /><CaptionScreen /></>,
  },
  {
    id: 'whatsapp', icon: Inbox, name: 'WhatsApp Business Automation', title: 'Answer customers on WhatsApp as a team',
    text: 'One shared inbox for your business number, with replies, templates and follow-ups in one place.',
    points: ['WhatsApp Business connection', 'Shared inbox', 'Automated replies and FAQs', 'Message templates', 'Follow-up automation', 'AI-generated promotional creatives', 'Delivery and message status tracking'],
    note: 'Messaging follows WhatsApp Business rules, including customer opt-in, template approval and reply time windows.',
    visual: <><InboxScreen /><ChatScreen /></>,
  },
  {
    id: 'creative-studio', icon: Sparkles, name: 'AI Creative Studio', title: 'Create Marketing Content Without Starting From Scratch.',
    text: 'Describe the product, service, offer or festival. Get creatives for WhatsApp and social that you can review and use.',
    points: ['AI caption and post generation', 'AI image and creative generation', 'WhatsApp and social promotional creatives', 'Bulk WhatsApp creative generation'],
    visual: <><BriefScreen /><ResultsScreen /></>,
  },
  {
    id: 'credits-and-account', icon: Gauge, name: 'Business, Team and Plans', title: 'Set up your business, team and monthly plan',
    text: 'Add your locations, invite your team and keep AI usage, credits and billing easy to follow.',
    points: ['Business profile and location setup', 'Team members and roles', 'Subscription and plan selection', 'Credit-based AI usage', 'Monthly subscription billing', 'Credit recharge', 'Automation and creative usage history'],
    visual: <CreditsScreen />,
  },
] satisfies { id: string; icon: typeof MapPin; name: string; title: string; text: string; points: string[]; note?: string; visual: ReactNode }[]

export function Features() {
  return (
    <section id="features" className="bg-mist pb-8 pt-20 lg:pt-28">
      <div className="wrap">
        <h2 data-reveal className="h2 max-w-2xl">Google, Social, WhatsApp and AI in One Place.</h2>
        <ul data-reveal className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {areas.map((a) => (
            <li key={a.id} className="bg-white last:sm:col-span-2 last:lg:col-span-1">
              <a href={`#${a.id}`} className="block h-full p-5 transition-colors hover:bg-tint">
                <a.icon size={24} className="text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-bold leading-snug">{a.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{a.title.replace(/\.$/, '')}</p>
              </a>
            </li>
          ))}
        </ul>

        {areas.map((a, i) => (
          <article key={a.id} id={a.id} className="grid scroll-mt-20 items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
            <div data-reveal className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <h3 className="text-[clamp(1.55rem,2.6vw,2.1rem)] font-extrabold leading-tight tracking-[-0.02em]">{a.title}</h3>
              <p className="lead mt-4">{a.text}</p>
              <ul className="mt-6 space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem] leading-6">
                    <Check size={18} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
              {'note' in a && <p className="mt-5 border-l-4 border-marigold pl-3 text-sm leading-6 text-muted">{a.note}</p>}
            </div>
            <div data-reveal className="grid min-w-0 items-start gap-5 sm:grid-cols-2 sm:has-[>figure:only-child]:grid-cols-1 lg:col-span-7 sm:[&>figure:nth-child(2)]:mt-12">{a.visual}</div>
          </article>
        ))}
      </div>
    </section>
  )
}
