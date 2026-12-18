import { Segmented } from '../../components/ui'
import { useTheme, type ThemeMode } from './useTheme'

const OPTIONS: { value: ThemeMode; label: string; title: string }[] = [
  { value: 'light', label: 'Jasny', title: 'Zawsze jasny' },
  { value: 'dark', label: 'Ciemny', title: 'Zawsze ciemny' },
  { value: 'auto', label: 'Auto', title: 'Tak jak w systemie' },
]

export function ThemeSetting() {
  const [mode, setMode] = useTheme()

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface p-4">
      <div className="min-w-0 flex-[1_1_18rem]">
        <p className="m-0 text-[15.5px] font-semibold text-ink">Motyw</p>
        <p className="m-0 mt-1 text-[14px] text-ink-soft">
          Auto dopasowuje wygląd aplikacji i płótna do systemu. Kolory zapisanych rysunków pozostają bez zmian.
        </p>
      </div>
      <Segmented options={OPTIONS} value={mode} onChange={setMode} ariaLabel="Motyw" className="w-full max-w-[18rem]" />
    </div>
  )
}
