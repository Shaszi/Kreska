import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md'

const variantClass: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'rounded-xl bg-surface-dim font-bold text-ink-soft transition-colors hover:bg-line hover:text-ink',
  danger: 'btn-secondary text-danger',
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'min-h-10 rounded-xl px-4 text-sm',
  md: 'min-h-12 rounded-xl px-6 text-[15px]',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <button
      type="button"
      className={[
        'inline-flex items-center justify-center gap-2',
        'disabled:pointer-events-none disabled:opacity-40',
        variantClass[variant],
        sizeClass[size],
        className,
      ].join(' ')}
      {...props}
    />
  )
}

type SegmentedOption<T extends string> = { value: T; label: ReactNode; title?: string }

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className = '',
  ariaLabel,
}: {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
  ariaLabel?: string
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`inline-flex gap-1 rounded-xl bg-surface-dim p-1 ${className}`}
    >
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          tabIndex={value === option.value ? 0 : -1}
          title={option.title}
          onClick={() => onChange(option.value)}
          onKeyDown={(event) => {
            const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
            const backward = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
            if (!forward && !backward) return
            event.preventDefault()
            const next = (index + (forward ? 1 : -1) + options.length) % options.length
            event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
            onChange(options[next].value)
          }}
          className={[
            'min-h-10 flex-1 rounded-lg px-3 text-sm font-bold transition-colors motion-reduce:transition-none',
            value === option.value ? 'bg-primary text-on-primary' : 'text-ink-faint hover:text-ink',
          ].join(' ')}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function Divider() {
  return <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
}

export function Eyebrow({
  children,
  className = '',
  as: Tag = 'p',
}: {
  children: ReactNode
  className?: string
  as?: 'p' | 'h2' | 'h3'
}) {
  return (
    <Tag className={`font-sans text-[13px] font-extrabold uppercase tracking-[0.06em] text-ink-faint ${className}`}>{children}</Tag>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`border border-line bg-surface rounded-2xl ${className}`}>{children}</section>
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h1 className="text-[clamp(28px,3.4vw,38px)] font-extrabold leading-[1.1] text-ink">{title}</h1>
        {description && <p className="mt-2 max-w-[62ch] text-ink-soft">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

export function Spinner({ className = '' }: { className?: string }) {
  return <span className={`inline-block h-5 w-5 animate-spin rounded-full border-[3px] border-line border-t-accent ${className}`} />
}

export function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
}

export const rangeClass = 'h-4 cursor-pointer'
