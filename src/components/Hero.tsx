import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, BellRing, CalendarClock, FileCheck2, KanbanSquare } from 'lucide-react'
import dashImm from '../assets/shots/dash-imm.webp'
import dashNonImm from '../assets/shots/dash-nonimm.webp'
import { areaNames, t, type AreaKey } from '../content'
import { AreaTabs } from './AreaTabs'
import { ease } from '../lib/motion'

type Props = { area: AreaKey; onArea: (a: AreaKey) => void }


const shots: Record<AreaKey, string> = { imm: dashImm, nonimm: dashNonImm }
const chipIcons = { imm: [BellRing, FileCheck2], nonimm: [CalendarClock, KanbanSquare] } as const

export function Hero({ area, onArea }: Props) {
  const reduce = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'start 0.2'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, 0])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1])
  const chipY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, 0])

  const words = t.hero.title.split(' ')

  return (
    <section id="top" className="relative overflow-hidden pt-12 sm:pt-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[1000px] overflow-hidden">
        <div className="glow top-[-200px] left-[6%] h-[560px] w-[660px] bg-sky/50" />
        <div className="glow top-[60px] right-[-8%] h-[520px] w-[600px] bg-accent/25 [animation-delay:-9s]" />
        <div className="hero-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,var(--color-canvas))]" />
      </div>

      <div className="wrap text-center">
        <h1 className="mx-auto max-w-[13ch] text-[2.9rem] leading-[1] font-extrabold tracking-[-0.045em] text-ink sm:text-[4.6rem] lg:text-[6rem]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-top">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '110%', rotate: 4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.08, ease }}
              >
                {w}
                {i < words.length - 1 && ' '}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
          className="mx-auto mt-7 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-soft sm:text-[18.5px]"
        >
          {t.hero.lead}
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
          className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <a href="#demo" className="btn-primary group">
            {t.hero.cta}
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a href="#order" className="btn-ghost">
            {t.hero.secondary}
          </a>
        </motion.div>
      </div>

      <div className="wrap mt-14 sm:mt-20">
        <div ref={frameRef} className="relative mx-auto max-w-[1180px] [perspective:1800px]">
          <motion.div
            style={{ rotateX, scale, transformOrigin: 'center top' }}
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease }}
            className="relative"
          >
            <figure className="relative overflow-hidden rounded-[16px] bg-white p-1.5 shadow-[0_2px_4px_rgba(15,32,51,0.04),0_50px_100px_-40px_rgba(41,80,204,0.55)] ring-1 ring-line sm:rounded-[22px] sm:p-2.5">
              <div className="flex items-center justify-between gap-3 px-1.5 pt-0.5 pb-2 sm:px-2 sm:pb-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-[#ff5f57] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#febc2e] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#28c840] sm:size-2.5" />
                </div>
                <AreaTabs value={area} onChange={onArea} label="Practice area" panelId="hero-panel" layoutId="hero-area" size="sm" />
                <span className="hidden w-[46px] sm:block" aria-hidden="true" />
              </div>
              <div
                id="hero-panel"
                role="tabpanel"
                aria-labelledby={`hero-panel-tab-${area}`}
                className="relative aspect-[1440/900] overflow-hidden rounded-[9px] bg-accent-tint sm:rounded-[13px]"
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={area}
                    src={shots[area]}
                    alt={`${t.hero.frameLabel}, ${areaNames[area]} view`}
                    width={1440}
                    height={900}
                    fetchPriority="high"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(10px)', scale: 1.02 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                </AnimatePresence>
                <div aria-hidden="true" className="shine pointer-events-none absolute inset-0" />
              </div>
            </figure>

            <motion.div style={{ y: chipY }} className="pointer-events-none absolute inset-0 hidden md:block">
              <AnimatePresence mode="popLayout" initial={false}>
                {t.hero.chips[area].map((c, i) => {
                  const Icon = chipIcons[area][i]
                  const alert = area === 'imm' && i === 0
                  return (
                    <motion.div
                      key={`${area}-${i}`}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.6, delay: 1.1 + i * 0.15, ease }}
                      className={`absolute flex items-center gap-3 rounded-2xl border border-line bg-white/95 py-3 pr-5 pl-3 text-left shadow-[0_24px_50px_-20px_rgba(15,32,51,0.4)] backdrop-blur ${
                        i === 0 ? '-left-8 top-[58%] lg:-left-16' : '-right-8 top-[22%] lg:-right-16'
                      }`}
                    >
                      <span
                        className={`relative flex size-10 items-center justify-center rounded-xl ${
                          alert ? 'bg-[#FFF1EA] text-danger' : 'bg-accent-tint text-accent-deep'
                        }`}
                      >
                        {alert && <span className="ping absolute inset-0 rounded-xl bg-danger/20" aria-hidden="true" />}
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}
