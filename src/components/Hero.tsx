import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { BellRing, CalendarClock, FileCheck2, KanbanSquare } from 'lucide-react'
import dashImm from '../assets/shots/dash-imm.webp'
import dashNonImm from '../assets/shots/dash-nonimm.webp'
import type { AreaKey } from '../content'
import { useLang } from '../i18n'
import { AreaSwitch } from './AreaSwitch'

type Props = { area: AreaKey; onArea: (a: AreaKey) => void }

const ease = [0.16, 1, 0.3, 1] as const
const shots: Record<AreaKey, string> = { imm: dashImm, nonimm: dashNonImm }
const chipIcons: Record<AreaKey, [typeof BellRing, typeof BellRing]> = {
  imm: [BellRing, FileCheck2],
  nonimm: [CalendarClock, KanbanSquare],
}

export function Hero({ area, onArea }: Props) {
  const { t, lang } = useLang()
  const reduce = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'start 0.25'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, 0])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.92, 1])

  const words = t.hero.title.split(' ')

  return (
    <section id="top" className="relative overflow-hidden pt-10 sm:pt-16">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        <div className="glow top-[-180px] left-[8%] h-[520px] w-[620px] bg-sky/45" />
        <div className="glow top-[80px] right-[-6%] h-[460px] w-[560px] bg-accent/25 [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--color-canvas))]" />
      </div>

      <div className="wrap text-center">
        <h1
          key={lang}
          className="mx-auto max-w-[14ch] text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink sm:text-[4.25rem] lg:text-[5.5rem]"
        >
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.08 + i * 0.07, ease }}
              >
                {w}
                {i < words.length - 1 && ' '}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
          className="mx-auto mt-6 max-w-[58ch] text-[16px] leading-relaxed text-ink-soft sm:text-[18px]"
        >
          {t.hero.lead}
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease }}
          className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <a href="#demo" className="btn-primary">
            {t.hero.cta}
          </a>
          <a href="#producto" className="btn-ghost">
            {t.hero.secondary}
          </a>
        </motion.div>
      </div>

      <div className="wrap mt-14 sm:mt-20">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mb-5 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-[14px] text-muted">{t.hero.toggleLabel}</span>
          <AreaSwitch value={area} onChange={onArea} label={t.hero.toggleLabel} layoutId="hero-area" />
        </motion.div>

        <div ref={frameRef} className="relative mx-auto max-w-[1180px] [perspective:1600px]">
          <motion.div
            style={{ rotateX, scale, transformOrigin: 'center top' }}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease }}
            className="relative"
          >
            <figure className="overflow-hidden rounded-[14px] border border-white/70 bg-white p-1.5 shadow-[0_2px_4px_rgba(15,32,51,0.04),0_40px_80px_-30px_rgba(41,80,204,0.45)] ring-1 ring-line sm:rounded-[20px] sm:p-2.5">
              <div className="flex items-center gap-1.5 px-2 pt-0.5 pb-2 sm:pb-2.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#ff5f57] sm:size-2.5" />
                <span className="size-2 rounded-full bg-[#febc2e] sm:size-2.5" />
                <span className="size-2 rounded-full bg-[#28c840] sm:size-2.5" />
              </div>
              <div className="relative aspect-[1440/900] overflow-hidden rounded-[8px] bg-accent-tint sm:rounded-[12px]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={area}
                    src={shots[area]}
                    alt={`${t.hero.frameLabel}: ${t.hero.areas[area]}`}
                    width={1440}
                    height={900}
                    fetchPriority="high"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', scale: 1.015 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </figure>

            <AnimatePresence mode="popLayout" initial={false}>
              {t.hero.chips[area].map((c, i) => {
                const Icon = chipIcons[area][i]
                return (
                  <motion.div
                    key={`${area}-${i}`}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.5, delay: 0.9 + i * 0.12, ease }}
                    className={`absolute hidden items-center gap-3 rounded-2xl border border-line bg-white/95 py-3 pr-5 pl-3 text-left shadow-[0_18px_40px_-18px_rgba(15,32,51,0.35)] backdrop-blur md:flex ${
                      i === 0 ? '-left-6 top-[30%] lg:-left-12' : '-right-6 bottom-[14%] lg:-right-12'
                    }`}
                  >
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl ${
                        i === 0 && area === 'imm' ? 'bg-[#FFF1EA] text-danger' : 'bg-accent-tint text-accent-deep'
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-[14px] font-semibold text-ink">{c.title}</span>
                      <span className="block text-[12.5px] text-muted">{c.meta}</span>
                    </span>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
