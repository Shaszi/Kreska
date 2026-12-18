const base = 'rounded-xl font-bold transition-colors motion-reduce:transition-none'
const outlined = `${base} border-2 border-ink bg-surface hover:bg-primary-soft`

export const buttonStyles = {
  primary: `${base} bg-primary text-on-primary hover:bg-primary-strong`,
  secondary: `${outlined} text-ink`,
  ghost: `${base} bg-surface-dim text-ink-soft hover:bg-line hover:text-ink`,
  danger: `${outlined} text-danger`,
}
