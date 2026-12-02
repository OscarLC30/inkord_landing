import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLang } from '../i18n'
import {
  emptyRequest,
  MESSAGE_MAX,
  submitDemoRequest,
  validate,
  type DemoArea,
  type DemoRequest,
  type FieldError,
} from '../lib/demoRequest'

type Errors = Partial<Record<keyof DemoRequest, FieldError>>
const order: (keyof DemoRequest)[] = ['name', 'firm', 'email', 'phone', 'area', 'size', 'message', 'consent']

const inputCls = (invalid: boolean) =>
  `block w-full min-h-12 rounded-lg border bg-white px-3.5 text-[16px] text-ink placeholder:text-[#94a3b8] transition-[border-color,box-shadow] focus:outline-none focus-visible:outline-none focus:ring-4 ${
    invalid
      ? 'border-danger focus:border-danger focus:ring-danger/15'
      : 'border-[#d5dcec] hover:border-[#bfc9e2] focus:border-accent focus:ring-accent/15'
  }`

export function DemoForm() {
  const { t } = useLang()
  const f = t.form
  const reduce = useReducedMotion()
  const [data, setData] = useState<DemoRequest>(emptyRequest)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof DemoRequest, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [summary, setSummary] = useState(0)
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const update = <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) => {
    const next = { ...data, [key]: value }
    setData(next)
    if (touched[key] || errors[key]) {
      const v = validate(next)
      setErrors((prev) => ({ ...prev, [key]: v[key] }))
    }
  }

  const blur = (key: keyof DemoRequest) => {
    setTouched((p) => ({ ...p, [key]: true }))
    setErrors((prev) => ({ ...prev, [key]: validate(data)[key] }))
  }

  const msg = (key: keyof DemoRequest): string | undefined => {
    const code = errors[key]
    if (!code) return undefined
    if (code === 'email') return f.errors.emailRequired
    if (code === 'emailInvalid') return f.errors.emailInvalid
    return f.errors[code as Exclude<FieldError, 'email' | 'emailInvalid'>]
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    // Honeypot: real people never fill this hidden field.
    if ((form.elements.namedItem('website') as HTMLInputElement | null)?.value) return
    const v = validate(data)
    setErrors(v)
    setTouched(Object.fromEntries(order.map((k) => [k, true])))
    const count = Object.keys(v).length
    setSummary(count)
    if (count) {
      const first = order.find((k) => v[k])
      const el = first && (form.querySelector(`[name="${first}"]`) as HTMLElement | null)
      el?.focus()
      return
    }
    setStatus('sending')
    await submitDemoRequest(data)
    setStatus('done')
    requestAnimationFrame(() => successRef.current?.focus())
  }

  const reset = () => {
    setData(emptyRequest)
    setErrors({})
    setTouched({})
    setSummary(0)
    setStatus('idle')
  }

  const liveSummary = summary > 0 && Object.values(errors).some(Boolean)
  const remaining = MESSAGE_MAX - data.message.length

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative overflow-hidden bg-[linear-gradient(135deg,#2950CC_0%,#4476FC_55%,#7FA9FD_100%)] py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="demo-title" className="text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-white sm:text-[3.5rem]">
            {f.title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-[17px] text-white/90">{f.lead}</p>
        </div>

        <div className="relative rounded-3xl bg-white p-5 shadow-[0_40px_80px_-40px_rgba(15,32,51,0.6)] sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.div
                key="done"
                ref={successRef}
                tabIndex={-1}
                role="status"
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="py-10 text-center focus:outline-none"
              >
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EDF7F1] text-ok">
                  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M5 11.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <p className="mt-5 font-display text-[24px] font-semibold">{f.successTitle}</p>
                <p className="mx-auto mt-2 max-w-[36ch] text-[16px] text-ink-soft">{f.successBody}</p>
                <button type="button" onClick={reset} className="btn-ghost mt-7">
                  {f.again}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={false}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                aria-busy={status === 'sending'}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div ref={summaryRef} role="alert" className="sm:col-span-2 empty:hidden">
                  {liveSummary && (
                    <p className="rounded-lg border border-danger/30 bg-[#FFF5F0] px-4 py-3 text-[14px] font-semibold text-danger">
                      {f.errors.summary(Object.values(errors).filter(Boolean).length)}
                    </p>
                  )}
                </div>

                <Field id="name" label={f.fields.name} error={msg('name')}>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    maxLength={120}
                    value={data.name}
                    onChange={(e) => update('name', e.target.value)}
                    onBlur={() => blur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={inputCls(Boolean(errors.name))}
                  />
                </Field>

                <Field id="firm" label={f.fields.firm} error={msg('firm')}>
                  <input
                    id="firm"
                    name="firm"
                    autoComplete="organization"
                    maxLength={160}
                    value={data.firm}
                    onChange={(e) => update('firm', e.target.value)}
                    onBlur={() => blur('firm')}
                    aria-invalid={Boolean(errors.firm)}
                    aria-describedby={errors.firm ? 'firm-error' : undefined}
                    className={inputCls(Boolean(errors.firm))}
                  />
                </Field>

                <Field id="email" label={f.fields.email} error={msg('email')}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    value={data.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => blur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputCls(Boolean(errors.email))}
                  />
                </Field>

                <Field id="phone" label={f.fields.phone} optional={f.optional} hint={f.fields.phoneHint} error={msg('phone')}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={24}
                    value={data.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    onBlur={() => blur('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                    className={inputCls(Boolean(errors.phone))}
                  />
                </Field>

                <fieldset
                  className="sm:col-span-2"
                  aria-invalid={Boolean(errors.area)}
                  aria-describedby={errors.area ? 'area-error' : undefined}
                >
                  <legend className="mb-2 text-[14px] font-semibold text-ink">{f.fields.area}</legend>
                  <div className="flex flex-wrap gap-2">
                    {(['imm', 'nonimm', 'both'] as DemoArea[]).map((a) => (
                      <label
                        key={a}
                        className={`flex min-h-12 flex-1 basis-[9.5rem] cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg border bg-white px-3.5 text-[15px] transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/15 ${
                          data.area === a
                            ? 'border-accent text-ink'
                            : errors.area
                              ? 'border-danger text-ink-soft'
                              : 'border-[#d5dcec] text-ink-soft hover:border-[#bfc9e2]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="area"
                          value={a}
                          checked={data.area === a}
                          onChange={() => {
                            update('area', a)
                            setTouched((p) => ({ ...p, area: true }))
                          }}
                          className="size-4 accent-accent focus:outline-none"
                        />
                        {f.areaOptions[a]}
                      </label>
                    ))}
                  </div>
                  <ErrorText id="area-error" text={msg('area')} />
                </fieldset>

                <Field id="size" label={f.fields.size} error={msg('size')} className="sm:col-span-2">
                  <select
                    id="size"
                    name="size"
                    value={data.size}
                    onChange={(e) => update('size', e.target.value)}
                    onBlur={() => blur('size')}
                    aria-invalid={Boolean(errors.size)}
                    aria-describedby={errors.size ? 'size-error' : undefined}
                    className={`${inputCls(Boolean(errors.size))} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='12'%20viewBox='0%200%2012%2012'%3E%3Cpath%20d='M2.5%204.5l3.5%203.5%203.5-3.5'%20fill='none'%20stroke='%2364748b'%20stroke-width='1.6'/%3E%3C/svg%3E")] bg-[position:right_14px_center] bg-no-repeat pr-10 ${
                      data.size ? '' : 'text-[#94a3b8]'
                    }`}
                  >
                    <option value="" disabled>
                      {f.fields.sizePlaceholder}
                    </option>
                    {f.fields.sizes.map((s) => (
                      <option key={s} value={s} className="text-ink">
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  id="message"
                  label={f.fields.message}
                  optional={f.optional}
                  error={msg('message')}
                  className="sm:col-span-2"
                  hint={`${data.message.length}/${MESSAGE_MAX}`}
                  hintTone={remaining < 0 ? 'danger' : 'muted'}
                >
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={data.message}
                    onChange={(e) => update('message', e.target.value)}
                    onBlur={() => blur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                    className={`${inputCls(Boolean(errors.message))} resize-y py-3`}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-[15px] text-ink-soft">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={data.consent}
                      onChange={(e) => {
                        update('consent', e.target.checked)
                        setTouched((p) => ({ ...p, consent: true }))
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-0.5 size-5 shrink-0 accent-accent"
                    />
                    {f.fields.consent}
                  </label>
                  <ErrorText id="consent-error" text={msg('consent')} />
                </div>

                {/* Honeypot, hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70 sm:w-auto">
                    {status === 'sending' && (
                      <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                    )}
                    {status === 'sending' ? f.sending : f.submit}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  hintTone?: 'muted' | 'danger'
  optional?: string
  className?: string
  children: ReactNode
}

function Field({ id, label, error, hint, hintTone = 'muted', optional, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-1.5 text-[14px] font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-muted">({optional})</span>}
      </label>
      {children}
      {error ? (
        <ErrorText id={`${id}-error`} text={error} />
      ) : (
        hint && (
          <p id={`${id}-hint`} className={`mt-1.5 text-[13px] ${hintTone === 'danger' ? 'text-danger' : 'text-muted'}`}>
            {hint}
          </p>
        )
      )}
    </div>
  )
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-[13px] font-medium text-danger">
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="mt-[2px] shrink-0">
        <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 4v3.5M7 9.6v.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {text}
    </p>
  )
}
