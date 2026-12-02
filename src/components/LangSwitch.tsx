import { useLang } from '../i18n'
import type { Lang } from '../content'

const options: { value: Lang; label: string; name: string }[] = [
  { value: 'es', label: 'ES', name: 'Español' },
  { value: 'en', label: 'EN', name: 'English' },
]

export function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t.footer.langLabel} className="flex rounded-lg border border-line bg-white p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-label={o.name}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={`min-h-9 min-w-10 rounded-md px-2 text-[13px] font-semibold transition-colors ${
            lang === o.value ? 'bg-accent-tint text-accent-deep' : 'text-muted hover:text-ink'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
