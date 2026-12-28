import { CheckCheck, Send } from 'lucide-react'
import { Btn, Channel, Chip, Creative, Panel, Phone, Stars } from './kit'

type P = { className?: string }

const Stat = ({ k, v }: { k: string; v: string }) => (
  <Panel><p className="text-[0.6rem] text-muted">{k}</p><p className="text-lg font-extrabold leading-tight text-deep">{v}</p></Panel>
)

export const unifiedViews = ['All', 'Google', 'Social', 'WhatsApp'] as const

const items: { c: 'G' | 'f' | 'IG' | 'WA'; view: number; text: string; status: string }[] = [
  { c: 'G', view: 1, text: 'New 4-star review from Joseph D.', status: 'Reply drafted' },
  { c: 'IG', view: 2, text: 'Comment on “Mango cold brew”', status: 'Auto-replied' },
  { c: 'WA', view: 3, text: 'Karan M. asked about a table', status: 'Assigned to Ravi' },
  { c: 'f', view: 2, text: 'Coffee offer post', status: 'Scheduled, Sat' },
  { c: 'G', view: 1, text: 'Weekend brunch Google post', status: 'Published' },
  { c: 'WA', view: 3, text: 'Booking reminder to Meera K.', status: 'Delivered' },
]

export function HomeScreen({ view = 0, className }: P & { view?: number }) {
  return (
    <Phone title="Sunrise Cafe" active={0} className={className} label={`Sample Vardhio mobile home screen with ${unifiedViews[view]} activity`}>
      <div className="grid grid-cols-2 gap-2">
        <Stat k="Reviews to reply" v="3" /><Stat k="Posts scheduled" v="8" /><Stat k="Open chats" v="5" /><Stat k="Credits left" v="640" />
      </div>
      <div key={view} className="pane-in">
        <Panel title="Today">
          {items.filter((i) => view === 0 || i.view === view).map((i) => (
            <div key={i.text} className="flex items-start gap-2 border-t border-line py-1.5 first:border-0">
              <Channel c={i.c} />
              <div className="min-w-0">
                <p className="truncate text-[0.66rem] font-semibold">{i.text}</p>
                <Chip>{i.status}</Chip>
              </div>
            </div>
          ))}
        </Panel>
      </div>
    </Phone>
  )
}

export function ReviewScreen({ className }: P) {
  return (
    <Phone title="Google reviews" active={1} className={className} label="Sample Vardhio mobile screen with profile performance, a review and an AI reply suggestion">
      <div className="grid grid-cols-3 gap-1.5"><Stat k="Views" v="1,240" /><Stat k="Calls" v="38" /><Stat k="Directions" v="96" /></div>
      <Panel title="Anita" side={<Stars n={5} />}>
        <p className="text-[0.7rem] leading-4">“Lovely filter coffee and quick service. Will come again.”</p>
        <div className="mt-2 rounded-lg border border-teal/30 bg-tint p-2">
          <p className="text-[0.6rem] font-bold text-teal">AI reply suggestion</p>
          <p className="mt-0.5 text-[0.68rem] leading-4">Thank you, Anita! We are glad you enjoyed the coffee. See you again soon.</p>
          <div className="mt-2 flex gap-1.5"><Btn>Post reply</Btn><Btn ghost>Edit</Btn></div>
        </div>
      </Panel>
      <Panel title="Joseph D." side={<Stars n={4} />}>
        <p className="text-[0.7rem]">“Good food, parking is a bit tight.”</p>
        <div className="mt-2"><Btn>Draft reply</Btn></div>
      </Panel>
      <Panel title="Profile audit"><p className="text-[0.66rem] text-muted">2 suggestions: add holiday hours and more photos.</p></Panel>
    </Phone>
  )
}

export function GooglePostScreen({ className }: P) {
  return (
    <Phone title="New Google post" active={1} className={className} label="Sample Vardhio mobile screen for writing and publishing a Google post">
      <div className="rounded-xl bg-marigold/25 px-3 py-12 text-center text-base font-extrabold text-deep">Weekend brunch is back</div>
      <Panel title="Post text"><p className="text-[0.7rem] leading-4">Join us Saturday and Sunday, 9 am to 1 pm. Fresh pancakes, filter coffee and more.</p></Panel>
      <Panel title="Button"><Chip>Call now</Chip></Panel>
      <div className="flex gap-1.5"><Btn>Publish</Btn><Btn ghost>Add photo</Btn></div>
    </Phone>
  )
}

export function CalendarScreen({ className }: P) {
  const posts: Record<number, string> = { 1: 'bg-marigold', 3: 'bg-teal', 4: 'bg-marigold', 8: 'bg-marigold', 10: 'bg-teal', 12: 'bg-marigold' }
  return (
    <Phone title="Content calendar" active={2} className={className} label="Sample Vardhio mobile content calendar with scheduled Facebook and Instagram posts and a comment">
      <Panel title="Next two weeks">
        <div className="grid grid-cols-7 gap-1">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="text-center text-[0.55rem] font-bold text-muted">{d}</span>)}
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={`flex h-8 flex-col items-center gap-0.5 rounded-md pt-0.5 text-[0.55rem] ${posts[i] ? 'bg-tint' : 'bg-mist'}`}>
              {i + 1}{posts[i] && <span className={`h-1.5 w-3 rounded-full ${posts[i]}`} />}
            </span>
          ))}
        </div>
      </Panel>
      <Panel title="Scheduled">
        {([['IG', 'Brunch reel cover', 'Fri 9:00'], ['f', 'Coffee offer', 'Sat 11:00'], ['IG', 'Cold brew launch', 'Sun 10:30']] as const).map(([c, t, h]) => (
          <p key={t} className="flex items-center gap-2 border-t border-line py-1.5 text-[0.66rem] first:border-0">
            <Channel c={c} /><span className="min-w-0 flex-1 truncate font-semibold">{t}</span><Chip>{h}</Chip>
          </p>
        ))}
      </Panel>
      <Panel title="Comments">
        <p className="text-[0.68rem]"><b>meera.k</b> Do you have vegan options?</p>
        <p className="mt-1 border-l-2 border-teal pl-2 text-[0.64rem] text-muted">Auto-reply: Yes, we do. Our menu link is in the bio.</p>
      </Panel>
    </Phone>
  )
}

export function CaptionScreen({ className }: P) {
  return (
    <Phone title="AI caption" active={2} className={className} label="Sample Vardhio mobile screen with a creative preview and an AI-written caption">
      <Creative variant={2} />
      <Panel title="Caption" side={<Chip tone="gold">Draft</Chip>}>
        <p className="text-[0.7rem] leading-4">Summer in a glass. Our mango cold brew is here. #ColdBrew #SunriseCafe</p>
      </Panel>
      <div className="flex gap-1.5"><Btn>Schedule</Btn><Btn ghost>Regenerate</Btn></div>
    </Phone>
  )
}

export function InboxScreen({ className }: P) {
  const chats = [['Karan M.', 'Is a table for four free at 8?', 'Ravi'], ['Meera K.', 'Thanks, see you then', 'Sana'], ['Joseph D.', 'Do you take party orders?', 'Unassigned'], ['Anita R.', 'What time do you close?', 'Auto-reply'], ['Farhan S.', 'Can I pre-order a cake?', 'Ravi']]
  return (
    <Phone title="WhatsApp inbox" active={3} className={className} label="Sample Vardhio mobile shared inbox with conversations assigned to team members">
      {chats.map(([n, m, who]) => (
        <Panel key={n}>
          <div className="flex items-center gap-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tint text-[0.65rem] font-extrabold text-teal">{n[0]}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.7rem] font-bold">{n}</p>
              <p className="truncate text-[0.62rem] text-muted">{m}</p>
            </div>
            <Chip tone={who === 'Unassigned' ? 'gold' : 'grey'}>{who}</Chip>
          </div>
        </Panel>
      ))}
    </Phone>
  )
}

export function ChatScreen({ className }: P) {
  const out = 'ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-teal px-3 py-2 text-white'
  const inn = 'w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-2'
  const meta = 'mt-1 flex items-center justify-end gap-1 text-[0.55rem] opacity-80'
  return (
    <Phone title="Karan M." active={3} className={className} label="Sample Vardhio mobile chat with an automated reply, team assignment, message status and an AI-assisted reply">
      <div className="text-center"><Chip>Assigned to Ravi</Chip></div>
      <div className="space-y-2 text-[0.7rem] leading-4">
        <p className={inn}>Hi, are you open today?</p>
        <div className={out}>Yes, we are open until 10 pm.<span className={meta}>Automated reply, read <CheckCheck size={11} /></span></div>
        <p className={inn}>Is a table for four free at 8?</p>
        <div className={out}>Booked for four at 8 pm. See you, Karan.<span className={meta}>Ravi, delivered <CheckCheck size={11} /></span></div>
        <div className="rounded-lg border border-dashed border-teal/50 bg-white p-2">
          <p className="text-[0.6rem] font-bold text-teal">AI-assisted reply</p>
          <p>Would you like us to send today’s specials?</p>
        </div>
      </div>
      <p className="flex items-center justify-between rounded-full bg-white px-3 py-2 text-[0.65rem] text-muted">Type a message <Send size={13} className="text-teal" /></p>
    </Phone>
  )
}

export function BriefScreen({ className }: P) {
  return (
    <Phone title="AI creative studio" active={4} className={className} label="Sample Vardhio mobile screen for describing what to promote">
      <Panel title="What are you promoting?"><p className="rounded-md border border-line p-2 text-[0.7rem] leading-4">Weekend offers for my cafe: brunch, coffee combo, new cold brew and a New Year greeting.</p></Panel>
      <Panel title="Format"><div className="flex flex-wrap gap-1"><Chip>Instagram post</Chip><Chip tone="grey">Story</Chip><Chip tone="grey">WhatsApp</Chip></div></Panel>
      <Panel title="Batch"><p className="text-[0.68rem]">4 items, 1 design each</p></Panel>
      <Panel title="Add your photo"><div className="rounded-lg border border-dashed border-line py-8 text-center text-[0.65rem] text-muted">Tap to use camera or gallery</div></Panel>
      <Btn>Generate</Btn>
    </Phone>
  )
}

export function ResultsScreen({ className }: P) {
  return (
    <Phone title="Your creatives" active={4} className={className} label="Sample Vardhio mobile screen with four generated promotional designs">
      <Chip tone="gold">4 ready to review</Chip>
      <div className="grid grid-cols-2 gap-2">{([0, 1, 2, 3] as const).map((v) => <Creative key={v} variant={v} />)}</div>
      <Panel title="Next step"><div className="flex gap-1.5"><Btn>Schedule</Btn><Btn ghost>Send on WhatsApp</Btn></div></Panel>
      <p className="px-1 text-[0.62rem] text-muted">Check text and images before you publish.</p>
    </Phone>
  )
}

export function CreditsScreen({ className }: P) {
  return (
    <Phone title="AI credits" active={0} className={className} label="Sample Vardhio mobile screen with AI credit balance and usage history">
      <Panel title="This month">
        <p className="text-2xl font-extrabold text-deep">640 <span className="text-sm font-semibold text-muted">of 1,000 left</span></p>
        <div className="my-2 h-2 rounded-full bg-mist"><div className="h-2 w-[64%] rounded-full bg-teal" /></div>
        <Btn>Recharge credits</Btn>
      </Panel>
      <Panel title="Usage history">
        {[['Image generation', 'Today', '20'], ['Review reply draft', 'Today', '2'], ['Caption batch', 'Yesterday', '12'], ['Offer creative', 'Yesterday', '20'], ['Chat reply assist', 'Mon', '1']].map(([a, b, c]) => (
          <div key={a} className="flex justify-between border-t border-line py-2 text-[0.68rem] first:border-0">
            <span><b>{a}</b><br /><span className="text-muted">{b}</span></span><span className="font-bold">{c} cr</span>
          </div>
        ))}
      </Panel>
    </Phone>
  )
}
