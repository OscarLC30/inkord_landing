import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Bell, Bot, ChevronLeft, FileSignature, ListChecks, Mail, MessageSquare, SendHorizontal, Smartphone, UserRoundCheck } from 'lucide-react'
import intakeDash from '../assets/shots/intake-dashboard.webp'
import intakeContracts from '../assets/shots/intake-contracts.webp'
import staffMobile from '../assets/shots/mobile-staff.webp'
import { t } from '../content'
import { ease } from '../lib/motion'

/* ---------- Intake IA ---------- */
const intakeIcons = [ListChecks, Bot, UserRoundCheck, FileSignature]

export function Intake() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const backY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const frontY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [110, -70])

  return (
    <section id="intake" aria-labelledby="intake-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="intake-title" className="h-section max-w-[18ch]">
            {t.intake.title}
          </h2>
          <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-ink-soft">{t.intake.lead}</p>
          <motion.ul
            className="mt-10 grid gap-6 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
          >
            {t.intake.points.map((p, i) => {
              const Icon = intakeIcons[i]
              return (
                <motion.li
                  key={p.title}
                  variants={{ hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }}
                  className="flex gap-3.5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-deep">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[15.5px] font-semibold text-ink">{p.title}</span>
                    <span className="mt-0.5 block text-[14.5px] leading-relaxed text-ink-soft">{p.body}</span>
                  </span>
                </motion.li>
              )
            })}
          </motion.ul>
        </div>

        <div ref={ref} className="relative pb-[18%] sm:pb-[22%]">
          <motion.div style={{ y: backY }} className="relative w-[92%] overflow-hidden rounded-[18px] bg-white p-1.5 shadow-[0_40px_80px_-40px_rgba(15,32,51,0.5)] ring-1 ring-line sm:p-2">
            <img src={intakeDash} alt={t.intake.dashAlt} width={1440} height={900} loading="lazy" className="aspect-[1440/900] w-full rounded-[12px] object-cover object-top" />
          </motion.div>
          <motion.div
            style={{ y: frontY }}
            className="absolute right-0 bottom-0 w-[66%] overflow-hidden rounded-[16px] bg-white p-1.5 shadow-[0_40px_80px_-30px_rgba(15,32,51,0.55)] ring-1 ring-line sm:p-2"
          >
            <img src={intakeContracts} alt={t.intake.contractAlt} width={1440} height={810} loading="lazy" className="aspect-[1440/810] w-full rounded-[10px] object-cover object-top" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Mobile ---------- */
const mobileIcons = [MessageSquare, Bell, Smartphone]

function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[42px] bg-ink p-[9px] shadow-[0_50px_90px_-40px_rgba(15,32,51,0.7)] ring-1 ring-black/10 ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[34px] bg-white">
        <span aria-hidden="true" className="absolute top-2 left-1/2 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  )
}

/** Sample client-app screen: a correspondence alert arrives, then a message and the client's reply. */
function ClientApp() {
  const a = t.mobile.app
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? 4 : 0)

  useEffect(() => {
    if (reduce) return
    if (!inView) return
    const timers = [0, 600, 1700, 2700, 3900].map((ms, i) => window.setTimeout(() => setStep(i), ms))
    return () => timers.forEach(clearTimeout)
  }, [inView, reduce])

  const pop = { initial: { opacity: 0, y: 12, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.4, ease } }

  return (
    <div ref={ref} className="flex h-full flex-col bg-canvas pt-10 text-left" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line bg-white px-4 pb-3">
        <ChevronLeft size={18} className="text-muted" />
        <div className="min-w-0">
          <p className="truncate font-display text-[13px] font-bold text-ink">{a.caseName}</p>
          <p className="text-[11px] text-ok">{a.status}</p>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col gap-2.5 overflow-hidden px-3 pt-3">
        <AnimatePresence>
          {step >= 1 && (
            <motion.div {...pop} className="flex gap-2.5 rounded-2xl border border-line bg-white p-3 shadow-[0_10px_24px_-16px_rgba(15,32,51,0.45)]">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-deep">
                <Mail size={15} />
              </span>
              <span>
                <span className="block font-display text-[12px] font-bold text-ink">{a.notifTitle}</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-ink-soft">{a.notifBody}</span>
              </span>
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div {...pop} className="mt-1 max-w-[86%]">
              <p className="mb-1 text-[10px] font-medium text-muted">{a.team}</p>
              <p className="rounded-2xl rounded-tl-md bg-white px-3 py-2 text-[11.5px] leading-snug text-ink ring-1 ring-line">{a.msgIn}</p>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div {...pop} className="ml-auto flex gap-1 rounded-2xl rounded-tr-md bg-accent-deep px-3 py-2.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className="typing-dot size-1.5 rounded-full bg-white/80" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </motion.div>
          )}
          {step >= 4 && (
            <motion.p {...pop} className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-accent-deep px-3 py-2 text-[11.5px] leading-snug text-white">
              {a.msgOut}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="m-3 flex items-center gap-2 rounded-full border border-line bg-white py-2 pr-2 pl-4">
        <span className="flex-1 truncate text-[11px] text-muted">{a.typing}</span>
        <span className="flex size-7 items-center justify-center rounded-full bg-accent-deep text-white">
          <SendHorizontal size={13} />
        </span>
      </div>
    </div>
  )
}

export function Mobile() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const leftY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -30])
  const rightY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -60])

  return (
    <section id="mobile" aria-labelledby="mobile-title" className="relative overflow-hidden border-y border-line bg-white py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] bottom-[-20%] size-[620px] rounded-full bg-sky/25 blur-[120px]" />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 id="mobile-title" className="h-section max-w-[16ch]">
            {t.mobile.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft">{t.mobile.lead}</p>
          <ul className="mt-10 space-y-6">
            {t.mobile.points.map((p, i) => {
              const Icon = mobileIcons[i]
              return (
                <li key={p.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-deep">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[16px] font-semibold text-ink">{p.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-relaxed text-ink-soft">{p.body}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div ref={ref} className="relative mx-auto flex w-full max-w-[560px] items-start justify-center gap-4 sm:gap-8">
          <motion.div style={{ y: leftY }} className="w-[48%] max-w-[260px]">
            <Phone className="aspect-[9/19.2]">
              <ClientApp />
            </Phone>
          </motion.div>
          <motion.div style={{ y: rightY }} className="mt-16 w-[48%] max-w-[260px]">
            <Phone className="aspect-[9/19.2]">
              <div className="h-full pt-8"><img src={staffMobile} alt={t.mobile.staffAlt} width={375} height={812} loading="lazy" className="size-full object-cover object-top" /></div>
            </Phone>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
