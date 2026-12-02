import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import mark from '../assets/inkord-mark.png'
import { t } from '../content'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 rounded-md" aria-label="Inkord, back to top">
      <img src={mark} alt="" width={30} height={30} className="size-[30px]" />
      <span className={`font-display text-[20px] font-bold tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>
        Inkord
      </span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? 'border-b border-line bg-canvas/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[14.5px] text-ink-soft">
            {t.nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link rounded-sm transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#demo" className="btn-primary hidden min-h-10 px-5 lg:inline-flex">
          {t.nav.demo}
        </a>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <motion.path
              animate={{ d: open ? 'M5 5L17 17' : 'M3 7L19 7' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <motion.path
              animate={{ d: open ? 'M17 5L5 17' : 'M3 15L19 15' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-[linear-gradient(90deg,#2950CC,#4476FC,#7FA9FD)]"
      />
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label="Main mobile" className="wrap pb-5">
              <ul className="flex flex-col">
                {t.nav.links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.25 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center border-b border-line font-display text-[17px] font-semibold text-ink"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a href="#demo" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">
                {t.nav.demo}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
