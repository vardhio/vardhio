import { site } from '../config/site'
import { policyMeta, type PolicyDoc } from '../content/legal'
import { legalLinks } from '../data/content'
import { Form } from '../components/forms/Form'
import { Text } from '../components/Text'

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export function PolicyPage({ doc }: { doc: PolicyDoc }) {
  return (
    <div className="wrap py-10 lg:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li><a href="/" className="underline">Home</a></li><li aria-hidden="true">/</li><li aria-current="page">{doc.title}</li>
        </ol>
      </nav>
      <div className="mt-8 grid gap-12 lg:grid-cols-[15rem_1fr]">
        <aside className="order-2 lg:order-1">
          <nav aria-label="Policies" className="lg:sticky lg:top-28">
            <p className="mb-3 font-bold text-deep">Policies</p>
            <ul className="space-y-1 text-sm">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={l.href === doc.path ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-2 ${l.href === doc.path ? 'bg-tint font-bold text-deep' : 'text-muted hover:bg-mist'}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="order-1 min-w-0 max-w-[46rem] lg:order-2">
          <h1 className="text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-tight tracking-[-0.025em]">{doc.title}</h1>
          <p className="mt-3 text-sm text-muted">Effective date: <Text>{policyMeta.effectiveDate}</Text></p>
          {!site.legalApproved && (
            <p className="mt-5 rounded-xl border border-marigold bg-marigold/10 p-4 text-sm leading-6 text-deep">
              Draft pending review and approval by {site.company}. Bold items can be updated later.
            </p>
          )}
          <p className="mt-6 leading-8 text-ink"><Text>{doc.intro}</Text></p>
          {doc.sections.map((s, i) => (
            <section key={s.heading} id={slug(s.heading)} className="mt-10">
              <h2 className="text-xl font-extrabold">{i + 1}. {s.heading}</h2>
              {s.blocks.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="mt-3 list-disc space-y-2 pl-5 leading-7 marker:text-teal">
                    {b.map((li) => <li key={li}><Text>{li}</Text></li>)}
                  </ul>
                ) : <p key={j} className="mt-3 break-words leading-8"><Text>{b}</Text></p>,
              )}
            </section>
          ))}
          {doc.path === '/data-deletion' && (
            <section id="request" className="mt-12 rounded-3xl border border-line bg-mist p-6 sm:p-8">
              <h2 className="mb-5 text-xl font-extrabold">Data deletion request form</h2>
              <Form id="deletion" endpoint={site.deletionEndpoint} envName="VITE_DELETION_ENDPOINT" submitLabel="Send deletion request"
                successText="Deletion request received. We will email you to verify it."
                consent="I confirm I am the account holder or am authorised to make this request."
                fields={[
                  { name: 'fullName', label: 'Full name', required: true, autoComplete: 'name' },
                  { name: 'email', label: 'Registered email', type: 'email', required: true, autoComplete: 'email' },
                  { name: 'business', label: 'Business name', required: true, autoComplete: 'organization' },
                  { name: 'platform', label: 'Platform or account concerned', type: 'select', required: true, options: ['Entire Vardhio account', 'Facebook', 'Instagram', 'WhatsApp Business', 'Google Business Profile', 'Other'] },
                  { name: 'description', label: 'Description of deletion request', type: 'textarea', required: true, full: true },
                ]} />
            </section>
          )}
        </article>
      </div>
    </div>
  )
}
