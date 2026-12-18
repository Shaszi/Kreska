export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 34 34" className="shrink-0" aria-hidden>
        <rect width="34" height="34" rx="3" fill="var(--color-primary)" />
        <path
          d="M8 22 C12 10, 16 26, 20 15 S 25 12, 27 11"
          fill="none"
          stroke="var(--color-on-primary)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-[23px] font-extrabold leading-none tracking-[-0.01em] text-ink">Kreska</span>
    </span>
  )
}
