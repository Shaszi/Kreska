import { buttonStyles } from '../components/buttonStyles'
import { Link } from 'react-router-dom'
import { BrandMark } from '../components/BrandMark'
import { ChartIcon, ImageIcon, PencilIcon } from '../components/icons'
import { SketchIllustration } from '../components/SketchIllustration'
import { useAuth } from '../features/auth/authContext'

const features = [
  {
    title: 'Kreska po kresce',
    body: 'Odrysowujesz wzorzec jedną linią naraz. Algorytm porównuje kształt z wzorcem, a AI mówi, co poprawić.',
    icon: PencilIcon,
    tone: 'bg-accent-soft text-accent',
  },
  {
    title: 'Dowolne zdjęcie jako lekcja',
    body: 'Wgrywasz zdjęcie, a model rozpisuje je na kroki: od głównych brył do detali.',
    icon: ImageIcon,
    tone: 'bg-danger-soft text-danger',
  },
  {
    title: 'Cel w dniach',
    body: 'Ustawiasz, ile dni chcesz ćwiczyć. Każdy dzień z ukończonym rysunkiem wypełnia pasek.',
    icon: ChartIcon,
    tone: 'bg-success-soft text-success',
  },
]

const primaryLink = `${buttonStyles.primary} flex min-h-[52px] items-center px-7 text-[17px]`
const secondaryLink = `${buttonStyles.secondary} flex min-h-[52px] items-center px-7 text-[17px]`

export function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex min-h-[72px] max-w-6xl items-center justify-between px-6">
        <BrandMark />
        <nav className="flex items-center gap-2 text-[15px]">
          {user ? (
            <Link to="/app" className={`${buttonStyles.primary} flex min-h-11 items-center px-5`}>
              Otwórz aplikację
            </Link>
          ) : (
            <>
              <Link to="/login" className="flex min-h-11 items-center rounded-xl px-4 font-bold text-ink-soft hover:bg-surface-dim hover:text-ink">
                Zaloguj się
              </Link>
              <Link to="/signup" className={`${buttonStyles.primary} flex min-h-11 items-center px-5`}>
                Załóż konto
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-x-14 gap-y-12 py-10 md:grid-cols-[1.1fr_1fr] md:py-16">
          <div>
            <h1 className="text-[clamp(40px,5.6vw,66px)] font-extrabold leading-[1.08] text-ink">
              Rysuj{' '}
              <span className="text-accent">
                krok po kroku.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-[19px] font-semibold text-ink-soft">
              Po każdej kresce wiesz, co poprawić. Krótkie, codzienne ćwiczenia rysunku — wyznacz cel w dniach i
              obserwuj, jak rośnie.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={user ? '/app' : '/signup'} className={primaryLink}>
                {user ? 'Wróć do ćwiczeń' : 'Zacznij za darmo'}
              </Link>
              {!user && (
                <Link to="/login" className={secondaryLink}>
                  Mam już konto
                </Link>
              )}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <figure className="sheet overflow-hidden rounded-2xl border-2 border-ink bg-paper-dim">
              <div className="canvas-dots p-6">
                <SketchIllustration className="w-full" />
              </div>
              <figcaption className="flex flex-wrap gap-x-5 gap-y-1 border-t-2 border-line px-5 py-3 text-sm font-bold text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block w-6 rounded-full border-t-[3px] border-ink" /> Twoja kreska
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block w-6 border-t-[3px] border-dashed border-guide" /> Wzór
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {features.map(({ title, body, icon: Icon, tone }) => (
            <article key={title} className="rounded-2xl border-2 border-line bg-surface p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-[21px] font-semibold leading-tight text-ink">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm font-semibold text-ink-faint">
        Praca inżynierska · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
