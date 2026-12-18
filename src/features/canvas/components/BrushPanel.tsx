import { useDarkTheme } from '../../settings/useTheme'
import { brushContrast, displayInk } from '../utils/themeColors'
import { BRUSH_SWATCHES, type BrushSettings } from '../hooks/useBrushSettings'

const MIN_VISIBLE_CONTRAST = 3

export function BrushPanel({
  brush,
  onChange,
  id = 'brush-panel',
}: {
  brush: BrushSettings
  onChange: (next: BrushSettings) => void
  id?: string
}) {
  const dark = useDarkTheme()
  const contrast = brushContrast(brush.color, brush.opacity, dark)

  return (
    <div
      id={id}
      className="flex w-[330px] max-w-full flex-col gap-4 border border-line-strong bg-surface rounded-2xl p-4 shadow-[var(--shadow-float)]"
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-[13px] font-semibold text-ink-soft">
          <span>Podgląd</span>
          <span className="tabular-nums">Kontrast {contrast.toFixed(2).replace('.', ',')}:1</span>
        </div>
        <div
          className="sheet overflow-hidden border border-line bg-paper-dim rounded-xl"
          style={{ backgroundImage: 'var(--canvas-dots)', backgroundSize: '22px 22px' }}
        >
          <svg viewBox="0 0 280 72" className="block h-auto w-full" aria-hidden>
            <path
              d="M18 48 C 60 18, 110 58, 150 36 S 230 16, 262 30"
              fill="none"
              stroke={displayInk(brush.color, dark)}
              strokeWidth={brush.width}
              strokeOpacity={brush.opacity}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-ink-soft">Kolor</span>
        <div className="grid grid-cols-9 gap-[7px]">
          {BRUSH_SWATCHES.map((swatch) => (
            <button
              key={swatch.color}
              type="button"
              title={swatch.name}
              aria-label={swatch.name}
              aria-pressed={brush.color.toLowerCase() === swatch.color.toLowerCase()}
              onClick={() => onChange({ ...brush, color: swatch.color })}
              className={[
                'block aspect-square w-full rounded-lg border border-ink/25 p-0',
                brush.color.toLowerCase() === swatch.color.toLowerCase()
                  ? 'shadow-[0_0_0_2px_var(--color-surface),0_0_0_4px_var(--color-ink)]'
                  : '',
              ].join(' ')}
              style={{ background: displayInk(swatch.color, dark) }}
            />
          ))}

          <label
            className="relative block aspect-square w-full overflow-hidden rounded-lg border border-ink/25"
            style={{ background: 'conic-gradient(#d4402c,#e3b40f,#1c7044,#2f8fc9,#1f3fd0,#6a3fb5,#d4402c)' }}
            title="Własny kolor"
          >
            <span className="sr-only">Własny kolor</span>
            <input
              type="color"
              value={brush.color}
              onChange={(event) => onChange({ ...brush, color: event.target.value })}
              className="absolute inset-0 h-full w-full cursor-pointer border-0 p-0 opacity-0"
            />
          </label>
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="flex justify-between text-[13px] font-semibold text-ink-soft">
          Grubość <span className="font-mono text-ink-faint">{brush.width} px</span>
        </span>
        <input
          type="range"
          min={1}
          max={40}
          value={brush.width}
          onChange={(event) => onChange({ ...brush, width: Number(event.target.value) })}
          className="h-7 w-full cursor-pointer accent-[var(--color-accent)]"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="flex justify-between text-[13px] font-semibold text-ink-soft">
          Krycie <span className="font-mono text-ink-faint">{Math.round(brush.opacity * 100)}%</span>
        </span>
        <input
          type="range"
          min={10}
          max={100}
          value={Math.round(brush.opacity * 100)}
          onChange={(event) => onChange({ ...brush, opacity: Number(event.target.value) / 100 })}
          className="h-7 w-full cursor-pointer accent-[var(--color-accent)]"
        />
      </label>

      {contrast < MIN_VISIBLE_CONTRAST && (
        <p role="status" className="m-0 bg-warn-soft rounded-xl px-2.5 py-2 text-[13px] text-warn">
          Kreska słabo odróżnia się od tła. {brush.opacity < 1 ? 'Zwiększ krycie lub zmień kolor.' : 'Zmień kolor.'}
        </p>
      )}
    </div>
  )
}
