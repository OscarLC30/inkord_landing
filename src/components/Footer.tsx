import { t } from '../content'
import { Logo } from './Header'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-white">
      <div className="wrap flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo light />
          <p className="mt-3 font-display text-[14px] text-[#C5D3EE]">every agreement, in order.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[14px] text-[#C5D3EE]">
            {t.nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap mt-10 border-t border-white/10 pt-6 text-[13px] text-[#C5D3EE]">
        © {year} Inkord. {t.footer.tagline} {t.footer.rights}
      </div>
    </footer>
  )
}
