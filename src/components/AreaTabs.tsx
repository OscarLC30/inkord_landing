import { useRef, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { areaNames, type AreaKey } from '../content'

type Props = {
  value: AreaKey
  onChange: (a: AreaKey) => void
  label: string
  panelId: string
  layoutId: string
  size?: 'sm' | 'md'
}

const keys: AreaKey[] = ['imm', 'nonimm']

/** Accessible two-tab switch between practice areas (arrow keys move focus and selection). */
export function AreaTabs({ value, onChange, label, panelId, layoutId, size = 'md' }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length
    onChange(keys[next])
    refs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`relative inline-flex rounded-xl border border-line bg-white ${size === 'sm' ? 'p-0.5' : 'p-1'}`}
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
            role="tab"
            id={`${panelId}-tab-${k}`}
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(k)}
            onKeyDown={(e) => onKey(e, i)}
            className={`relative rounded-lg font-display font-semibold whitespace-nowrap transition-colors duration-200 ${
              size === 'sm' ? 'min-h-8 px-3 text-[12.5px]' : 'min-h-10 px-4 text-[14px]'
            } ${active ? 'text-white' : 'text-ink-soft hover:text-ink'}`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-lg bg-ink"
                transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
              />
            )}
            <span className="relative">{areaNames[k]}</span>
          </button>
        )
      })}
    </div>
  )
}
