import { buttonStyles } from '../../../../components/buttonStyles'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Ring } from '../../../../components/Ring'
import { Eyebrow } from '../../../../components/ui'
import { plural } from '../../../../utils/plural'
import { WARMUPS } from '../../../practice/warmups'
import type { PracticeSessionSummary } from '../../services/progressService'
import type { GoalSummary } from '../../utils/goalProgress'
import type { BadgeState } from '../../utils/streakRewards'

const ghostButton =
  `${buttonStyles.secondary} mt-auto inline-flex min-h-10 items-center justify-center self-start px-4 text-sm`

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3.5 rounded-2xl border-2 border-line bg-surface p-5 lg:col-span-4">
      <Eyebrow as="h3">{title}</Eyebrow>
      {children}
    </section>
  )
}

export function GoalCard({ goal }: { goal: GoalSummary | null }) {
  return (
    <Card title="Twój cel">
      {goal ? (
        <div className="flex items-center gap-4">
          <Ring percent={Math.round(goal.fraction * 100)} label={`Cel: ${goal.daysDone} z ${goal.goalDays} dni`}>
            <span className="font-mono">{goal.daysDone}</span>
          </Ring>
          <div className="min-w-0">
            <b className="font-mono text-[17px]">
              {goal.daysDone} z {goal.goalDays} dni
            </b>
            <p className="text-sm text-ink-faint">
              {goal.isReached
                ? 'Cel osiągnięty. Możesz ustawić kolejny.'
                : `Jeszcze ${goal.goalDays - goal.daysDone} ${plural(goal.goalDays - goal.daysDone, 'dzień', 'dni', 'dni')} do celu.`}
            </p>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-ink-faint">Nie masz jeszcze celu. Ustaw, ile dni chcesz ćwiczyć.</p>
          <Link to="/app/progress" className={ghostButton}>
            Ustaw cel
          </Link>
        </>
      )}
    </Card>
  )
}

export function ContinueCard({ session }: { session: PracticeSessionSummary | null }) {
  const percent = session?.stepsTotal ? Math.round((session.stepsCompleted / session.stepsTotal) * 100) : 0
  return (
    <Card title="Kontynuuj">
      {session ? (
        <>
          <div className="min-w-0">
            <b className="block truncate font-display text-[19px] font-semibold leading-tight" title={session.title}>
              {session.title}
            </b>
            <p className="font-mono text-sm text-ink-faint">
              {session.stepsCompleted} z {session.stepsTotal} {plural(session.stepsTotal, 'kreska', 'kreski', 'kresek')}
            </p>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-surface-dim">
            <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
          </div>
        </>
      ) : (
        <p className="text-sm text-ink-faint">Zacznij pierwsze ćwiczenie, a pojawi się tu skrót do niego.</p>
      )}
      <Link to="/app/practice" className={ghostButton}>
        {session ? 'Wróć do ćwiczenia' : 'Wybierz wzorzec'}
      </Link>
    </Card>
  )
}

const WARMUP_ART: Record<string, ReactNode> = {
  'warmup-lines': (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden>
      <path d="M10 14h20M10 20h20M10 26h20" />
    </svg>
  ),
  'warmup-ellipses': (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <ellipse cx="20" cy="20" rx="12" ry="7" />
    </svg>
  ),
}

export function WarmupCard() {
  return (
    <Card title="Szybka rozgrzewka">
      <div className="flex flex-col gap-2">
        {WARMUPS.map((warmup) => (
          <Link
            key={warmup.id}
            to={`/app/practice?ref=${warmup.id}`}
            className="flex items-center gap-3 rounded-xl bg-surface-dim/60 p-2 transition-colors hover:bg-surface-dim"
          >
            <span className="h-10 w-10 shrink-0 rounded-lg bg-paper-dim p-1.5 text-accent">{WARMUP_ART[warmup.id]}</span>
            <span className="min-w-0">
              <b className="block text-[14.5px]">{warmup.name}</b>
              <small className="text-[12.5px] text-ink-faint">
                {warmup.minutes} {plural(warmup.minutes, 'minuta', 'minuty', 'minut')} ·{' '}
                {warmup.strokes.length} {plural(warmup.strokes.length, 'kreska', 'kreski', 'kresek')}
              </small>
            </span>
          </Link>
        ))}
      </div>
    </Card>
  )
}

export function BadgesCard({ badges }: { badges: BadgeState[] }) {
  return (
    <section className="flex flex-col gap-5 rounded-2xl border-2 border-line bg-surface p-5 lg:col-span-12">
      <Eyebrow as="h3">Odznaki za serię</Eyebrow>
      <div className="relative grid grid-cols-5">
        <span className="absolute top-[25px] right-[10%] left-[10%] h-1 rounded-full bg-surface-dim" aria-hidden />
        {badges.map((badge) => (
          <div key={badge.days} className="relative flex flex-col items-center gap-2 text-center">
            <i
              className={[
                'grid h-[54px] w-[54px] place-items-center rounded-full border-2 text-[15px] font-extrabold not-italic',
                badge.got
                  ? 'border-accent bg-accent text-on-accent'
                  : badge.next
                    ? 'border-accent bg-paper-dim text-accent'
                    : 'border-line-strong bg-surface text-ink-faint',
              ].join(' ')}
              aria-hidden
            >
              {badge.got ? '✓' : badge.days}
            </i>
            <b className="text-sm">{badge.days} dni</b>
            <small className="text-[12.5px] text-ink-faint">{badge.name}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
