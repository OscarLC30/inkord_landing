import { useLang } from '../i18n'
import { Logo } from './Header'
import { LangSwitch } from './LangSwitch'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo light />
          <p className="mt-2 font-display text-[14px] tracking-[0.01em] text-[#C5D3EE]">every agreement, in order.</p>
          <p className="mt-4 text-[14px] text-[#C5D3EE]">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <LangSwitch />
          <p className="text-[13px] text-[#C5D3EE]">
            © {year} Inkord. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
