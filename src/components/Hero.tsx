import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { AreaKey } from '../content'
import { useLang } from '../i18n'
import { AreaSwitch } from './AreaSwitch'

type Props = { area: AreaKey; onArea: (a: AreaKey) => void }

export function Hero({ area, onArea }: Props) {
  const { t } = useLang()
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="wrap grid items-center gap-12 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-24 lg:pb-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="max-w-[16ch] text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] text-ink sm:text-[3.4rem] lg:text-[3.9rem]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft sm:text-[18px]">{t.hero.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#demo" className="btn-primary">
              {t.hero.cta}
            </a>
            <a href="#modulos" className="btn-ghost">
              {t.hero.secondary}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          className="min-w-0"
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="text-[14px] text-muted">
              {t.hero.toggleLabel}
            </span>
            <AreaSwitch value={area} onChange={onArea} label={t.hero.toggleLabel} layoutId="hero-area" />
          </div>
          <CaseMock area={area} />
        </motion.div>
      </div>
    </section>
  )
}

function CaseMock({ area }: { area: AreaKey }) {
  const { t } = useLang()
  const m = t.hero.mock
  const reduce = useReducedMotion()

  return (
    <figure
      className="relative rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-24px_rgba(47,90,224,0.25)]"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <figcaption className="text-[12px] text-muted">{m.caption}</figcaption>
      </div>

      <div className="relative min-h-[348px] p-5 sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={area}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-2 py-0.5 text-[12px] font-semibold ${
                  area === 'imm' ? 'bg-accent-tint text-accent-deep' : 'bg-[#EDF7F1] text-ok'
                }`}
              >
                {t.hero.areas[area]}
              </span>
            </div>
            {area === 'imm' ? <ImmView /> : <NonImmView />}
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  )
}

function Row({ tone, title, meta }: { tone: 'alert' | 'info' | 'ok'; title: string; meta: string }) {
  const dot = tone === 'alert' ? 'bg-danger' : tone === 'ok' ? 'bg-ok' : 'bg-accent'
  return (
    <div className="flex items-start gap-3 rounded-xl border border-line px-4 py-3">
      <span className={`mt-[7px] size-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-ink">{title}</p>
        <p className="text-[13px] text-muted">{meta}</p>
      </div>
    </div>
  )
}

function ImmView() {
  const m = useLang().t.hero.mock
  const current = 2
  return (
    <div className="mt-3">
      <p className="font-display text-[22px] font-semibold tracking-tight text-ink">{m.imm.process}</p>
      <ol className="mt-4 space-y-2.5">
        {m.imm.steps.map((s, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={s} className="flex items-center gap-3 text-[14px]">
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                  done
                    ? 'bg-accent text-white'
                    : active
                      ? 'border-2 border-accent text-accent-deep'
                      : 'border border-line text-muted'
                }`}
                aria-hidden="true"
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 12 12">
                    <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span className={done ? 'text-ink-soft' : active ? 'font-semibold text-ink' : 'text-muted'}>
                <span className="sr-only">
                  {m.step} {i + 1}:{' '}
                </span>
                {s}
              </span>
            </li>
          )
        })}
      </ol>
      <div className="mt-5 grid gap-2.5">
        <Row tone="alert" title={m.imm.alert} meta={m.imm.alertMeta} />
        <Row tone="info" title={m.imm.forms} meta={m.imm.formsMeta} />
      </div>
    </div>
  )
}

function NonImmView() {
  const m = useLang().t.hero.mock
  const current = 2
  return (
    <div className="mt-3">
      <p className="font-display text-[22px] font-semibold tracking-tight text-ink">{m.nonimm.process}</p>
      <ol className="mt-5 grid grid-cols-5 gap-1.5" aria-label={m.nonimm.current}>
        {m.nonimm.stages.map((s, i) => (
          <li key={s} className="min-w-0" aria-current={i === current ? 'step' : undefined}>
            <span
              className={`block h-1.5 rounded-full ${
                i < current ? 'bg-ok' : i === current ? 'bg-ok/45' : 'bg-line'
              }`}
            />
            <span
              className={`mt-2 hidden truncate text-[12px] sm:block ${i === current ? 'font-semibold text-ink' : 'text-muted'}`}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[13px] text-muted">
        {m.nonimm.current}: <span className="font-semibold text-ink">{m.nonimm.stages[current]}</span>
      </p>
      <div className="mt-5 grid gap-2.5">
        <Row tone="info" title={m.nonimm.reminder} meta={m.nonimm.reminderMeta} />
        <Row tone="ok" title={m.nonimm.billing} meta={m.nonimm.billingMeta} />
      </div>
    </div>
  )
}
