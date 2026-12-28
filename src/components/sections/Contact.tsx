import { isPlaceholder, site } from '../../config/site'
import { Form } from '../forms/Form'
import { Text } from '../Text'

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div data-reveal className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="h2">Let’s Talk About Growing Your Business.</h2>
          <p className="lead mt-5">Tell us about your business and the accounts you want to manage. Use this form to request early access too.</p>
          <dl className="mt-8 space-y-5 text-[0.95rem]">
            <div><dt className="font-bold text-deep">Company</dt><dd className="text-muted">{site.company}, operator of Vardhio</dd></div>
            <div><dt className="font-bold text-deep">Support email</dt><dd className="text-muted">
              {isPlaceholder(site.supportEmail) ? <Text>{site.supportEmail}</Text> : <a href={`mailto:${site.supportEmail}`} className="underline">{site.supportEmail}</a>}
            </dd></div>
            <div><dt className="font-bold text-deep">Phone</dt><dd className="text-muted">
              {isPlaceholder(site.phone) ? <Text>{site.phone}</Text> : <a href={`tel:${site.phoneTel}`} className="underline">{site.phone}</a>}
            </dd></div>
            <div><dt className="font-bold text-deep">Website</dt><dd className="text-muted"><a href={site.website} className="underline">vardhio.com</a></dd></div>
            <div><dt className="font-bold text-deep">Business address</dt><dd className="text-muted"><Text>{site.address}</Text></dd></div>
            <div><dt className="font-bold text-deep">Company registration</dt><dd className="text-muted">{site.registration}</dd></div>
            <div><dt className="font-bold text-deep">Social media</dt><dd className="flex flex-wrap gap-3 text-muted">
              {site.social.map((s) => s.href
                ? <a key={s.label} href={s.href} rel="noopener" target="_blank" className="underline">{s.label}</a>
                : <Text key={s.label}>{`[[${s.label} link]]`}</Text>)}
            </dd></div>
          </dl>
        </div>
        <div className="rounded-3xl border border-line bg-mist p-6 sm:p-8">
          <Form id="contact" endpoint={site.contactEndpoint} envName="VITE_CONTACT_ENDPOINT" submitLabel="Send message"
            successText="Message sent. We will reply to the email address you gave."
            consent="I agree that Mandasa Technologies Pvt Ltd may use these details to reply to me."
            fields={[
              { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
              { name: 'business', label: 'Business name', required: true, autoComplete: 'organization' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'message', label: 'Message', type: 'textarea', required: true, full: true },
            ]} />
        </div>
      </div>
    </section>
  )
}
