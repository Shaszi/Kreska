import { buttonStyles } from '../../../components/buttonStyles'
import { useState, type FormEvent } from 'react'

const PRESETS = [7, 14, 30, 60, 100]

type GoalSetupProps = {
  initialDays?: number
  onSave: (days: number) => Promise<void>
  onCancel?: () => void
  onClear?: () => Promise<void>
}

export function GoalSetup({ initialDays = 30, onSave, onCancel, onClear }: GoalSetupProps) {
  const [days, setDays] = useState(initialDays)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = async (action: () => Promise<void>) => {
    setIsSaving(true)
    setError(null)
    try {
      await action()
    } catch {
      setError('Nie udało się zapisać celu.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    run(() => onSave(days))
  }

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-surface rounded-2xl p-[18px] sm:p-6">
      <p className="font-display text-[24px] font-semibold leading-tight text-ink">Ile dni chcesz ćwiczyć?</p>
      <p className="mt-1 max-w-xl text-ink-soft">
        Dzień liczy się, gdy ukończysz w nim co najmniej jeden rysunek. Postęp liczony jest od dziś.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setDays(preset)}
            className={[
              'min-h-11 rounded-xl border px-4 font-mono text-sm font-medium transition',
              days === preset
                ? 'border-accent bg-accent text-on-accent'
                : 'border-line-strong bg-paper-dim text-ink-soft hover:border-line-strong hover:text-ink',
            ].join(' ')}
          >
            {preset} dni
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <input
          type="range"
          min={1}
          max={365}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="h-4 w-full max-w-md cursor-pointer"
          aria-label="Liczba dni"
        />
        <input
          type="number"
          min={1}
          max={365}
          value={days}
          onChange={(e) => setDays(Math.min(365, Math.max(1, Number(e.target.value) || 1)))}
          className="min-h-11 rounded-xl w-24 border border-line-strong bg-paper-dim px-2 text-center font-mono hover:border-line-strong focus:border-accent focus:outline-none"
          aria-label="Liczba dni (pole liczbowe)"
        />
      </div>

      {error && <p className="mt-3 text-sm text-danger">{error}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className={`${buttonStyles.primary} min-h-11 px-4 text-[15px] disabled:opacity-60`}
        >
          Ustaw cel: {days} dni
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className={`${buttonStyles.secondary} min-h-11 px-4 text-[15px]`}>
            Anuluj
          </button>
        )}
        {onClear && (
          <button
            type="button"
            disabled={isSaving}
            onClick={() => run(onClear)}
            className="ml-auto min-h-11 rounded-xl px-3 text-sm font-semibold text-ink-faint hover:bg-danger-soft hover:text-danger"
          >
            Usuń cel
          </button>
        )}
      </div>
    </form>
  )
}
