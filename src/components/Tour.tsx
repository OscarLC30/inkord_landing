import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLang } from '../i18n'
import { tour, tourTitle } from '../tour'

const ease = [0.16, 1, 0.3, 1] as const

function AreaTag({ area }: { area: (typeof tour)[number]['area'] }) {
  const { lang } = useLang()
  const tone =
    area === 'imm'
      ? 'bg-accent-tint text-accent-deep'
      : area === 'nonimm'
        ? 'bg-[#EAF6EF] text-ok'
        : 'bg-[#F1F3F6] text-ink-soft'
  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-[12px] font-semibold ${tone}`}>
      {tourTitle[lang].areaTag[area]}
    </span>
  )
}

function Frame({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-white p-2 shadow-[0_30px_60px_-34px_rgba(15,32,51,0.45)]">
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
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const head = tourTitle[lang]

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const stop = tour[active]

  return (
    <section id="producto" aria-labelledby="producto-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 id="producto-title" className="h-section">
            {head.title}
          </h2>
          <p className="mt-4 text-[17px] text-ink-soft">{head.lead}</p>
        </div>

        <div className="mt-14 lg:mt-20 lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <ol className="relative">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] hidden w-px bg-line lg:block" />
            <motion.span
              aria-hidden="true"
              className="absolute top-2 left-[7px] hidden w-px origin-top bg-accent lg:block"
              style={{ height: 'calc(100% - 16px)' }}
              animate={{ scaleY: (active + 1) / tour.length }}
              transition={{ duration: reduce ? 0 : 0.5, ease }}
            />
            {tour.map((s, i) => {
              const c = s.copy[lang]
              const on = i === active
              return (
                <li
                  key={s.id}
                  ref={(el) => {
                    refs.current[i] = el
                  }}
                  data-index={i}
                  aria-current={on ? 'step' : undefined}
                  className="relative pb-14 last:pb-0 lg:flex lg:min-h-[62vh] lg:items-center lg:pb-0 lg:pl-10"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 left-0 hidden size-[15px] -translate-y-1/2 rounded-full border-2 transition-colors duration-300 lg:block ${
                      i <= active ? 'border-accent bg-accent' : 'border-line bg-canvas'
                    }`}
                  />
                  <div
                    className={`transition-opacity duration-500 ${on ? 'lg:opacity-100' : 'lg:opacity-40'}`}
                  >
                    <AreaTag area={s.area} />
                    <h3 className="mt-3 text-[1.6rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2rem]">
                      {c.title}
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-ink-soft">{c.body}</p>
                    <div className="mt-6 lg:hidden">
                      <Frame src={s.image} alt={c.alt} />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-min(22vw,300px))]">
              <div className="relative">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={stop.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0 round 18px)', y: 24 }}
                    animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 18px)', y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, filter: 'blur(4px)' }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <Frame src={stop.image} alt={stop.copy[lang].alt} eager />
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
