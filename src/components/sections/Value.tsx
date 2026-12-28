import { Clock, FolderCheck, LayoutGrid, MessageSquare, PenTool, Users } from 'lucide-react'

const benefits = [
  [Clock, 'Save time on daily marketing', 'Plan, draft and schedule from your phone in the gaps of a busy day.'],
  [LayoutGrid, 'Manage platforms in one place', 'Google, Facebook, Instagram and WhatsApp activity sit side by side.'],
  [PenTool, 'Create content faster with AI', 'Start from a generated caption or design, then make it your own.'],
  [MessageSquare, 'Improve customer engagement', 'Keep up with reviews, comments and messages before they pile up.'],
  [Users, 'Work as a team', 'Invite team members, set roles and share one WhatsApp inbox.'],
  [FolderCheck, 'Keep activities organised', 'A content calendar, usage history and clear statuses show what is done and what is next.'],
] as const

export function Value() {
  return (
    <section className="py-20 lg:py-28">
      <div data-reveal className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 className="h2">Everything Your Business Needs. All in One Place.</h2>
          <p className="lead mt-5">Business owners often use one tool for Google listings, another for social media, a third for designs and a phone for customer chats. Things get missed.</p>
          <p className="lead mt-4">Vardhio brings these daily activities into one connected platform that works in your phone’s browser.</p>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {benefits.map(([Icon, title, text]) => (
            <li key={title} className="border-t border-line py-6">
              <Icon size={22} className="text-teal" aria-hidden="true" />
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
