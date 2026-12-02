import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { BellRing, Briefcase, CalendarClock, Check, ClipboardList, Files, MessageSquare, Wallet } from 'lucide-react'
import { t } from '../content'

const icons = {
  questionnaire: ClipboardList,
  forms: Files,
  alert: BellRing,
  calendar: CalendarClock,
  billing: Wallet,
  message: MessageSquare,
}

/** Where each card sits in the "scattered" state, relative to its sorted slot. */
const scatter = [
  { x: -150, y: 40, r: -11, bg: '#FFFDF4' },
  { x: 170, y: -30, r: 8, bg: '#FFF6DE' },
  { x: -90, y: 120, r: 5, bg: '#F1F3F7' },
  { x: 160, y: 60, r: -7, bg: '#FFF4B0' },
  { x: -170, y: -10, r: 9, bg: '#EAF7EE' },
  { x: 110, y: -150, r: -5, bg: '#EEF1F6' },
]

const ROW = 70
const HEAD = 76

function useIsSmall() {
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const on = () => setSmall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return small
}

type CardProps = {
  i: number
  progress: MotionValue<number>
  factor: number
  item: (typeof t.order.items)[number]
}

function Card({ i, progress, factor, item }: CardProps) {
  const s = scatter[i]
  const start = 0.12 + i * 0.03
  const end = 0.58 + i * 0.03
  const x = useTransform(progress, [start, end], [s.x * factor, 0])
  const y = useTransform(progress, [start, end], [s.y * factor, 0])
  const rotate = useTransform(progress, [start, end], [s.r, 0])
  const backgroundColor = useTransform(progress, [start, end], [s.bg, '#FFFFFF'])
  const fromOpacity = useTransform(progress, [start + 0.15, start + 0.25], [1, 0])
  const toOpacity = useTransform(progress, [end - 0.1, end], [0, 1])
  const check = useTransform(progress, [end, end + 0.06], [0, 1])
  const Icon = icons[item.icon]

  return (
    <motion.li
      style={{ x, y, rotate, backgroundColor, top: HEAD + i * ROW }}
      className="absolute inset-x-0 flex h-[60px] items-center gap-3 rounded-2xl border border-line px-3 shadow-[0_14px_30px_-18px_rgba(15,32,51,0.35)] sm:px-4"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-deep">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-[14px] font-semibold text-ink">{item.title}</span>
        <span className="relative block h-[18px] text-[12.5px]">
          <motion.span style={{ opacity: fromOpacity }} className="absolute inset-0 truncate text-muted">
            {item.from}
          </motion.span>
          <motion.span style={{ opacity: toOpacity }} className="absolute inset-0 truncate text-accent-deep">
            {item.to}
          </motion.span>
        </span>
      </span>
      <motion.span
        style={{ opacity: check, scale: check }}
        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ok text-white"
        aria-hidden="true"
      >
        <Check size={14} strokeWidth={3} />
      </motion.span>
    </motion.li>
  )
}

export function Order() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const small = useIsSmall()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const settled = useMotionValue(1)
  const progress = reduce ? settled : scrollYProgress

  const headOpacity = useTransform(progress, [0.55, 0.7], [0, 1])
  const headY = useTransform(progress, [0.55, 0.7], [-12, 0])
  const beforeOpacity = useTransform(progress, [0, 0.3, 0.42], [1, 1, 0])
  const afterOpacity = useTransform(progress, [0.42, 0.55], [0, 1])
  const stageScale = useTransform(progress, [0, 0.6], [0.96, 1])

  const items = t.order.items
  const stageHeight = HEAD + items.length * ROW

  return (
    <section
      id="order"
      ref={ref}
      aria-labelledby="order-title"
      className={`relative ${reduce ? 'py-24' : 'h-[260vh]'} border-y border-line bg-white`}
    >
      <div className={`${reduce ? '' : 'sticky top-0 flex min-h-[100svh] items-center'} overflow-hidden`}>
        <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="order-title" className="h-section max-w-[14ch]">
              {t.order.title}
            </h2>
            <div className="relative mt-6 min-h-[84px] max-w-[42ch] text-[17px] leading-relaxed sm:text-[18px]">
              <motion.p style={{ opacity: beforeOpacity }} className="absolute inset-0 text-ink-soft">
                {t.order.before}
              </motion.p>
              <motion.p style={{ opacity: afterOpacity }} className="absolute inset-0 font-medium text-ink">
                {t.order.after}
              </motion.p>
            </div>
          </div>

          <motion.div style={{ scale: stageScale }} className="relative mx-auto w-full max-w-[460px]">
            <div className="relative" style={{ height: stageHeight }}>
              <motion.div
                style={{ opacity: headOpacity, y: headY }}
                className="absolute inset-x-0 top-0 flex h-[60px] items-center gap-3 rounded-2xl bg-ink px-4 text-white"
              >
                <span className="flex size-9 items-center justify-center rounded-xl bg-white/10">
                  <Briefcase size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-display text-[15px] font-semibold">{t.order.fileTitle}</span>
                <span className="ml-auto rounded-full bg-sky/20 px-2.5 py-0.5 text-[12px] font-medium text-sky">
                  Immigration
                </span>
              </motion.div>
              <ul>
                {items.map((item, i) => (
                  <Card key={item.title} i={i} item={item} progress={progress} factor={small ? 0.45 : 1} />
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
