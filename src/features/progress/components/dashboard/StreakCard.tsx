import { plural } from '../../../../utils/plural'
import type { Milestone, WeekDay } from '../../utils/streakRewards'

function Flame({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 14 16" className={`h-[84px] w-[74px] shrink-0 ${done ? 'text-accent' : 'text-line-strong'}`} aria-hidden>
      <path d="M7 0C8 4 13 6 13 10.5A6 6 0 0 1 1 10.5C1 8 3 7 4 5c.5 2 1.5 3 2.5 3C6 5 6 2 7 0z" fill="currentColor" />
      {done && (
        <path
          d="M7 8.5c.6 1.6 2.4 2.4 2.4 4.1A2.4 2.4 0 0 1 4.6 12.6c0-1 .7-1.6 1.2-2.3.3.9.8 1.3 1.2 1.3-.3-1-.3-2 0-3.1z"
          fill="var(--color-surface)"
        />
      )}
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function StreakCard({
  streak,
  isTodayDone,
  hoursLeft,
  week,
  milestone,
}: {
  streak: number
  isTodayDone: boolean
  hoursLeft: number
  week: WeekDay[]
  milestone: Milestone | null
}) {
  return (
    <section className="flex flex-col gap-6 rounded-2xl border-2 border-line bg-surface p-6 lg:col-span-7">
      <div className="flex items-center gap-5">
        <Flame done={isTodayDone} />
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-3">
            <b className="font-display text-[clamp(52px,6vw,68px)] font-extrabold leading-none text-accent">{streak}</b>
            <span className="font-display text-[22px] font-semibold">
              {plural(streak, 'dzień z rzędu', 'dni z rzędu', 'dni z rzędu')}
            </span>
          </p>
          <p className={`mt-1 text-[15px] font-semibold ${isTodayDone ? 'text-success' : 'text-ink-soft'}`}>
            {isTodayDone ? (
              'Dzisiejsza kreska zaliczona. Seria rośnie.'
            ) : (
              <>
                Dziś jeszcze bez kreski. Masz{' '}
                <b className="font-extrabold text-ink">
                  {hoursLeft} {plural(hoursLeft, 'godzinę', 'godziny', 'godzin')}
                </b>
                , żeby utrzymać serię.
              </>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {week.map((day) => (
          <div
            key={day.day}
            className={`flex flex-col items-center gap-1.5 text-[13px] font-bold ${day.isToday ? 'text-ink' : 'text-ink-faint'}`}
          >
            <span
              className={[
                'grid aspect-square w-full max-w-12 place-items-center rounded-full',
                day.done
                  ? 'bg-accent text-on-accent'
                  : day.isToday
                    ? 'border-[3px] border-dashed border-accent'
                    : 'bg-surface-dim',
              ].join(' ')}
              aria-hidden
            >
              {day.done && <Check />}
            </span>
            <span>{day.label}</span>
          </div>
        ))}
      </div>

      {milestone && (
        <div className="flex flex-col gap-2">
          <span className="text-sm text-ink-soft">
            Do odznaki „{milestone.name}”:{' '}
            <b className="text-ink">
              jeszcze {milestone.daysLeft} {plural(milestone.daysLeft, 'dzień', 'dni', 'dni')}
            </b>
          </span>
          <div className="h-3 overflow-hidden rounded-full bg-surface-dim">
            <div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${milestone.percent}%` }} />
          </div>
        </div>
      )}
    </section>
  )
}
