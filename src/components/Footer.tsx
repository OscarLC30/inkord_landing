import { useLang } from '../i18n'
import { Logo } from './Header'
import { LangSwitch } from './LangSwitch'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-line bg-canvas py-10">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-[14px] text-muted">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <LangSwitch />
          <p className="text-[13px] text-muted">
            © {year} Inkord. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
