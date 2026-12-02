import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  BarChart3,
  CalendarDays,
  Fingerprint,
  History,
  LifeBuoy,
  LockKeyhole,
  MessagesSquare,
  Plus,
  ShieldCheck,
  SplitSquareHorizontal,
  Users,
  Wallet,
} from 'lucide-react'
import { t, type AreaKey } from '../content'
import { tour } from '../tour'
import { ease } from '../lib/motion'
import { AreaTabs } from './AreaTabs'

/* ---------- Forms band: a slow marquee of the forms Inkord fills ---------- */
export function FormsBand() {
  const codes = t.forms.codes
  return (
    <section aria-labelledby="forms-title" className="py-14 sm:py-16">
      <h2 id="forms-title" className="wrap text-center font-display text-[15px] font-semibold text-ink-soft">
        {t.forms.title}
      </h2>
      <div className="marquee-mask mt-7 overflow-hidden">
        <ul className="marquee flex w-max gap-3" aria-label="Supported forms">
          {[...codes, ...codes].map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= codes.length}
              className="rounded-xl border border-line bg-white px-5 py-3 font-display text-[18px] font-bold tracking-tight text-ink shadow-[0_6px_16px_-12px_rgba(15,32,51,0.4)]"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Product tour: sticky screen that follows the story ---------- */
function Frame({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[18px] bg-white p-2 shadow-[0_40px_80px_-40px_rgba(15,32,51,0.5)] ring-1 ring-line">
      <img
        src={src}
        alt={alt}
        width={1440}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="aspect-[1440/900] w-full rounded-[12px] object-cover object-top"
      />
    </div>
  )
}

export function Tour() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const stop = tour[active]

  return (
    <section id="product" aria-labelledby="product-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 id="product-title" className="h-section">
            {t.tour.title}
          </h2>
          <p className="mt-4 text-[17px] text-ink-soft">{t.tour.lead}</p>
        </div>

        <div className="mt-14 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <ol className="relative">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] hidden w-[2px] rounded bg-line lg:block" />
            <motion.span
              aria-hidden="true"
              className="absolute top-0 left-[7px] hidden h-full w-[2px] origin-top rounded bg-accent lg:block"
              animate={{ scaleY: (active + 1) / tour.length }}
              transition={{ duration: reduce ? 0 : 0.6, ease }}
            />
            {tour.map((s, i) => {
              const on = i === active
              return (
                <li
                  key={s.id}
                  ref={(el) => {
                    refs.current[i] = el
                  }}
                  data-index={i}
                  aria-current={on ? 'step' : undefined}
                  className="relative pb-16 last:pb-0 lg:flex lg:min-h-[58vh] lg:items-center lg:pb-0 lg:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 left-0 hidden size-4 -translate-y-1/2 rounded-full border-2 transition-all duration-300 lg:block ${
                      on ? 'scale-125 border-accent bg-white shadow-[0_0_0_6px_rgba(68,118,252,0.15)]' : i < active ? 'border-accent bg-accent' : 'border-line bg-canvas'
                    }`}
                  />
                  <div className={`transition-[opacity,transform] duration-500 ${on ? 'lg:opacity-100' : 'lg:translate-x-[-4px] lg:opacity-35'}`}>
                    <h3 className="text-[1.6rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2rem]">{s.title}</h3>
                    <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-ink-soft">{s.body}</p>
                    <div className="mt-6 lg:hidden">
                      <Frame src={s.image} alt={s.alt} />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-min(20vw,290px))]">
              <div className="relative">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={stop.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0 round 18px)', y: 30 }}
                    animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 18px)', y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98, filter: 'blur(6px)' }}
                    transition={{ duration: 0.65, ease }}
                  >
                    <Frame src={stop.image} alt={stop.alt} eager />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Practices: Immigration and Non-Immigration side by side ---------- */
const sharedIcons = [Wallet, CalendarDays, MessagesSquare, Users, BarChart3, LifeBuoy]

export function Practices({ area, onArea }: { area: AreaKey; onArea: (a: AreaKey) => void }) {
  const reduce = useReducedMotion()
  const p = t.practices
  const items = area === 'imm' ? p.imm : p.nonimm

  return (
    <section id="practices" aria-labelledby="practices-title" className="border-y border-line bg-white py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="practices-title" className="h-section max-w-[18ch]">
              {p.title}
            </h2>
            <p className="mt-4 max-w-[58ch] text-[17px] text-ink-soft">{p.lead}</p>
          </div>
          <AreaTabs value={area} onChange={onArea} label="Practice area" panelId="practices-panel" layoutId="practices-area" />
        </div>

        <div id="practices-panel" role="tabpanel" aria-labelledby={`practices-panel-tab-${area}`} className="mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={area}
              className="grid gap-4 sm:grid-cols-2"
              initial="hidden"
              animate="show"
              exit="hide"
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.06 } } }}
            >
              {items.map((it) => (
                <motion.li
                  key={it.title}
                  variants={{
                    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
                    hide: { opacity: 0, transition: { duration: 0.12 } },
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-line bg-canvas p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#c9d7f3] hover:shadow-[0_24px_40px_-30px_rgba(41,80,204,0.6)] sm:p-8"
                >
                  <h3 className="text-[20px] font-bold tracking-tight text-ink">{it.title}</h3>
                  <p className="mt-2 max-w-[44ch] text-[15.5px] leading-relaxed text-ink-soft">{it.body}</p>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <h3 className="mt-20 text-[22px] font-bold tracking-tight">{p.sharedTitle}</h3>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {p.shared.map((s, i) => {
            const Icon = sharedIcons[i]
            return (
              <li key={s.title} className="group flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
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

/* ---------- How it works ---------- */
export function How() {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="how-title" className="py-24 sm:py-32">
      <div className="wrap">
        <h2 id="how-title" className="h-section max-w-[18ch]">
          {t.how.title}
        </h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {t.how.steps.map((s, i) => (
            <li key={s.title}>
              <div className="flex items-center gap-4">
                <motion.span
                  initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.35, ease }}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-deep font-display text-[18px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(41,80,204,0.7)]"
                >
                  {i + 1}
                </motion.span>
                {i < t.how.steps.length - 1 && (
                  <span className="relative hidden h-[2px] flex-1 rounded bg-line md:block" aria-hidden="true">
                    <motion.span
                      className="absolute inset-0 origin-left rounded bg-accent"
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.35, ease }}
                    />
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-[20px] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 max-w-[36ch] text-[15.5px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Security ---------- */
const securityIcons = [Fingerprint, SplitSquareHorizontal, LockKeyhole, History]

export function Security() {
  const reduce = useReducedMotion()
  return (
    <section id="security" aria-labelledby="security-title" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-[560px] rounded-full bg-accent/30 blur-[120px]" />
      <div aria-hidden="true" className="security-grid pointer-events-none absolute inset-0" />
      <div className="wrap relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <motion.span
            initial={reduce ? false : { rotate: -12, scale: 0.8, opacity: 0 }}
            whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, ease }}
            className="flex size-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2950CC,#7FA9FD)] shadow-[0_20px_40px_-16px_rgba(68,118,252,0.8)]"
          >
            <ShieldCheck size={28} strokeWidth={1.8} aria-hidden="true" />
          </motion.span>
          <h2 id="security-title" className="h-section mt-8 max-w-[16ch] !text-white">
            {t.security.title}
          </h2>
        </div>
        <motion.ul
          className="grid gap-4 sm:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
        >
          {t.security.items.map((it, i) => {
            const Icon = securityIcons[i]
            return (
              <motion.li
                key={it.title}
                variants={{ hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-sky/40 hover:bg-white/[0.07]"
              >
                <Icon size={22} strokeWidth={1.8} className="text-sky" aria-hidden="true" />
                <h3 className="mt-4 text-[18px] font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#C5D3EE]">{it.body}</p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  const reduce = useReducedMotion()

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-24 sm:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 id="faq-title" className="h-section max-w-[12ch]">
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
                    className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[17px] font-semibold text-ink"
                  >
                    {f.q}
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-[background-color,transform,color] duration-300 ${
                        isOpen ? 'rotate-45 bg-accent-deep text-white' : 'bg-accent-tint text-accent-deep group-hover:bg-[#dce8ff]'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={16} strokeWidth={2.2} />
                    </span>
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
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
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
