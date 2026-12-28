import { useState, type FormEvent } from 'react'
import { isPlaceholder, site } from '../../config/site'

export type FieldDef = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select'
  options?: string[]
  required?: boolean
  autoComplete?: string
  full?: boolean
}

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'

function validate(f: FieldDef, v: string) {
  if (f.required && !v) return `Enter ${f.label.toLowerCase()}.`
  if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address like name@business.com.'
  if (v && f.type === 'tel' && !/^\+?[\d\s()-]{7,20}$/.test(v)) return 'Enter a phone number with 7 or more digits.'
  if (f.type === 'textarea' && v && v.length < 10) return 'Add a little more detail (at least 10 characters).'
  if (v.length > 2000) return 'Keep this under 2,000 characters.'
  return ''
}

/**
 * Posts JSON to `endpoint`. With no endpoint set it says so and keeps what was typed;
 * it never reports success unless the server returned a 2xx response.
 */
export function Form({ id, fields, endpoint, envName, submitLabel, successText, consent }: {
  id: string; fields: FieldDef[]; endpoint: string; envName: string; submitLabel: string; successText: string; consent: string
}) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]))
    if (data.website) return // honeypot
    const next: Record<string, string> = {}
    for (const f of fields) {
      const msg = validate(f, data[f.name] ?? '')
      if (msg) next[f.name] = msg
    }
    if (!data.consent) next.consent = 'Tick the box so we can use these details to reply.'
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      setStatus('idle')
      ;(form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    if (!endpoint) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ form: id, ...data, submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const fallback = isPlaceholder(site.supportEmail) ? 'our support email' : site.supportEmail

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const fieldId = `${id}-${f.name}`
        const props = {
          id: fieldId, name: f.name, className: 'field', required: f.required, autoComplete: f.autoComplete,
          'aria-invalid': !!errors[f.name], 'aria-describedby': errors[f.name] ? `${fieldId}-error` : undefined,
        }
        return (
          <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
            <label htmlFor={fieldId} className="mb-1.5 block text-sm font-bold text-deep">
              {f.label}{!f.required && <span className="font-normal text-muted"> (optional)</span>}
            </label>
            {f.type === 'textarea' ? <textarea {...props} rows={4} maxLength={2000} />
              : f.type === 'select' ? (
                <select {...props} defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {f.options!.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : <input {...props} type={f.type ?? 'text'} maxLength={200} />}
            {errors[f.name] && <p id={`${fieldId}-error`} className="mt-1 text-sm text-[#b42318]">{errors[f.name]}</p>}
          </div>
        )
      })}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-6 text-muted">
          <input type="checkbox" name="consent" className="mt-1 size-4 accent-teal" />
          <span>{consent} See our <a href="/privacy-policy" className="font-semibold text-teal underline">Privacy Policy</a>.</span>
        </label>
        {errors.consent && <p className="mt-1 text-sm text-[#b42318]">{errors.consent}</p>}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : submitLabel}
        </button>
        <div role="status" aria-live="polite">
          {status === 'sent' && <p className="mt-4 rounded-xl bg-tint p-4 font-semibold text-deep">{successText}</p>}
          {status === 'failed' && <p className="mt-4 rounded-xl bg-[#fdecea] p-4 text-[#8a1c13]">Your message was not sent. Check your connection and try again, or write to {fallback}.</p>}
          {status === 'unconfigured' && (
            <p className="mt-4 rounded-xl bg-marigold/20 p-4 text-sm leading-6 text-deep">
              <strong>Nothing was sent.</strong> This form is not connected to a server yet.
              {!isPlaceholder(site.supportEmail) && <> Please email {site.supportEmail} instead.</>}
              {import.meta.env.DEV && <> Developer: set <code>{envName}</code> in <code>.env</code> to a POST endpoint.</>}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
