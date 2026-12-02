import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { AreaKey } from '../content'
import { useLang } from '../i18n'
import { AreaSwitch } from './AreaSwitch'
import { BarChart3, CalendarDays, LifeBuoy, MessagesSquare, Users, Wallet } from 'lucide-react'

const sharedIcons = [Wallet, CalendarDays, MessagesSquare, Users, BarChart3, LifeBuoy]

export function Problem() {
  const { t } = useLang()
  const p = t.problem
  return (
    <section aria-labelledby="problema-title" className="border-y border-line bg-white py-20 sm:py-24">
      <div className="wrap">
        <h2 id="problema-title" className="h-section max-w-[20ch]">
          {p.title}
        </h2>
        <div className="mt-10">
          <div className="hidden grid-cols-2 gap-10 border-b border-line pb-3 text-[14px] font-semibold md:grid">
            <span className="text-muted">{p.before}</span>
            <span className="text-accent-deep">{p.after}</span>
          </div>
          <ul>
            {p.rows.map((r) => (
              <li key={r.after} className="grid gap-2 border-b border-line py-5 md:grid-cols-2 md:gap-10">
                <p className="text-[16px] text-muted">
                  <span className="mb-1 block text-[13px] font-semibold md:hidden">{p.before}</span>
                  <span className="line-through decoration-[#c7cfe2] decoration-1">{r.before}</span>
                </p>
                <p className="text-[16px] text-ink">
                  <span className="mb-1 block text-[13px] font-semibold text-accent-deep md:hidden">{p.after}</span>
                  {r.after}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

type ModulesProps = { area: AreaKey; onArea: (a: AreaKey) => void }

export function Modules({ area, onArea }: ModulesProps) {
  const { t } = useLang()
  const m = t.modules
  const reduce = useReducedMotion()
  const items = area === 'imm' ? m.imm : m.nonimm

  return (
    <section id="modulos" aria-labelledby="modulos-title" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="modulos-title" className="h-section max-w-[20ch]">
              {m.title}
            </h2>
            <p className="mt-4 max-w-[56ch] text-[17px] text-ink-soft">{m.lead}</p>
          </div>
          <AreaSwitch value={area} onChange={onArea} label={m.tabsLabel} panelId="modulos-panel" layoutId="mod-area" />
        </div>

        <div
          id="modulos-panel"
          role="tabpanel"
          aria-labelledby={`modulos-panel-tab-${area}`}
          className="mt-10 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_50px_-36px_rgba(15,32,51,0.35)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={area}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="grid sm:grid-cols-2"
            >
              {items.map((it, i) => (
                <li
                  key={it.title}
                  className={`p-6 transition-colors duration-300 hover:bg-accent-tint/50 sm:p-8 ${i > 0 ? 'border-t border-line' : ''} ${
                    i === 1 ? 'sm:border-t-0 sm:border-l' : ''
                  } ${i === 3 ? 'sm:border-l' : ''}`}
                >
                  <h3 className="text-[19px] font-bold tracking-tight text-ink">{it.title}</h3>
                  <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft">{it.body}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <h3 className="mt-16 text-[22px] font-bold tracking-tight">{m.sharedTitle}</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {m.shared.map((s, i) => {
            const Icon = sharedIcons[i]
            return (
              <li key={s.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-accent-deep ring-1 ring-line">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[16px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function How() {
  const { t } = useLang()
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="border-y border-line bg-white py-20 sm:py-24">
      <div className="wrap">
        <h2 id="como-title" className="h-section">
          {t.how.title}
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.how.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-deep font-display text-[17px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(41,80,204,0.7)]">
                  {i + 1}
                </span>
                {i < t.how.steps.length - 1 && (
                  <span className="relative hidden h-px flex-1 bg-line md:block" aria-hidden="true">
                    <motion.span
                      className="absolute inset-0 origin-left bg-accent"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Security() {
  const { t } = useLang()
  const s = t.security
  return (
    <section id="seguridad" aria-labelledby="seguridad-title" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-accent/25 blur-[110px]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 id="seguridad-title" className="h-section max-w-[18ch] !text-white">
            {s.title}
          </h2>
          <p className="mt-4 max-w-[40ch] text-[17px] text-[#C5D3EE]">{s.lead}</p>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {s.items.map((it) => (
            <li key={it.title} className="border-t border-sky/30 pt-5">
              <h3 className="text-[18px] font-bold">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#C5D3EE]">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useLang()
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  const reduce = useReducedMotion()

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 id="faq-title" className="h-section">
          {t.faq.title}
        </h2>
        <ul className="border-t border-line">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i
            const btn = `${base}-b${i}`
            const panel = `${base}-p${i}`
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    id={btn}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left text-[17px] font-semibold text-ink"
                  >
                    {f.q}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      aria-hidden="true"
                      className={`shrink-0 text-muted transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                    >
                      <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panel}
                      role="region"
                      aria-labelledby={btn}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-5 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
