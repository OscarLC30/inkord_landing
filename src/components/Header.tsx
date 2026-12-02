import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import mark from '../assets/inkord-mark.png'
import { useLang } from '../i18n'
import { LangSwitch } from './LangSwitch'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5 rounded-md" aria-label="Inkord">
      <img src={mark} alt="" width={30} height={30} className="size-[30px]" />
      <span className={`font-display text-[20px] font-bold tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>Inkord</span>
    </a>
  )
}

export function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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

  const links = [
    { href: '#producto', label: t.nav.product },
    { href: '#modulos', label: t.nav.modules },
    { href: '#seguridad', label: t.nav.security },
    { href: '#preguntas', label: t.nav.faq },
  ]

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-canvas/85 backdrop-blur-md transition-colors ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[15px] text-ink-soft">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-sm transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <LangSwitch />
          <a href="#demo" className="btn-primary min-h-10 px-4">
            {t.nav.demo}
          </a>
        </div>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t.nav.close : t.nav.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path
              d={open ? 'M5 5l12 12M17 5L5 17' : 'M3 7h16M3 15h16'}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden border-t border-line bg-canvas md:hidden"
          >
            <nav aria-label="Principal móvil" className="wrap py-3">
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center border-b border-line text-[16px] text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-3 py-4">
                <LangSwitch />
                <a href="#demo" onClick={() => setOpen(false)} className="btn-primary">
                  {t.nav.demo}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
