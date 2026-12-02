import { useRef, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import type { AreaKey } from '../content'
import { useLang } from '../i18n'

type Props = {
  value: AreaKey
  onChange: (a: AreaKey) => void
  label: string
  /** When set, renders ARIA tabs that control the given panel id. */
  panelId?: string
  layoutId: string
}

const keys: AreaKey[] = ['imm', 'nonimm']

export function AreaSwitch({ value, onChange, label, panelId, layoutId }: Props) {
  const { t } = useLang()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const isTabs = Boolean(panelId)

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length
    onChange(keys[next])
    refs.current[next]?.focus()
  }

  return (
    <div
      role={isTabs ? 'tablist' : 'group'}
      aria-label={label}
      className="relative inline-flex rounded-xl border border-line bg-white p-1"
    >
      {keys.map((k, i) => {
        const active = value === k
        return (
          <button
            key={k}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            id={isTabs ? `${panelId}-tab-${k}` : undefined}
            role={isTabs ? 'tab' : undefined}
            aria-selected={isTabs ? active : undefined}
            aria-controls={isTabs ? panelId : undefined}
            aria-pressed={isTabs ? undefined : active}
            tabIndex={isTabs && !active ? -1 : 0}
            onClick={() => onChange(k)}
            onKeyDown={(e) => onKey(e, i)}
            className={`relative min-h-10 rounded-lg px-4 text-[14px] font-semibold transition-colors ${
              active ? 'text-white' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-lg bg-ink"
                transition={{ type: 'spring', duration: 0.35, bounce: 0.12 }}
              />
            )}
            <span className="relative">{t.hero.areas[k]}</span>
          </button>
        )
      })}
    </div>
  )
}
