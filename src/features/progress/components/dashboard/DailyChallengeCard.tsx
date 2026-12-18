import { Link } from 'react-router-dom'
import { plural } from '../../../../utils/plural'
import type { Challenge } from '../../utils/dailyChallenge'

const chip = 'rounded-lg bg-on-primary/15 px-2.5 py-1 text-[13px] font-bold'

export function DailyChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <section className="relative flex flex-col gap-3.5 overflow-hidden rounded-2xl bg-primary p-6 text-on-primary lg:col-span-5">
      <svg
        viewBox="0 0 170 150"
        className="pointer-events-none absolute -top-2.5 -right-6 hidden w-[190px] sm:block"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".28"
        strokeWidth="5"
        strokeLinecap="round"
        aria-hidden
      >
        <ellipse cx="96" cy="60" rx="60" ry="30" transform="rotate(-18 96 60)" />
        <ellipse cx="96" cy="60" rx="38" ry="18" transform="rotate(-18 96 60)" />
        <ellipse cx="110" cy="112" rx="44" ry="20" transform="rotate(-10 110 112)" />
      </svg>

      <span className={`self-start ${chip}`}>Wyzwanie dnia</span>
      <h3 className="max-w-[16ch] text-[30px] font-semibold leading-[1.1]">{challenge.title}</h3>
      <p className="max-w-[46ch] text-[15px] font-semibold">
        {challenge.strokes} kresek, około {challenge.minutes} {plural(challenge.minutes, 'minuty', 'minut', 'minut')}.{' '}
        {challenge.body}
      </p>
      <div className="flex flex-wrap gap-2">
        <span className={chip}>Podtrzymuje serię</span>
        <span className={chip}>Odznaka dnia</span>
      </div>
      <Link to="/app/practice" className="mt-auto inline-flex min-h-12 items-center justify-center self-start rounded-xl bg-on-primary px-6 font-bold text-primary transition-opacity hover:opacity-90">
        Zacznij wyzwanie
      </Link>
    </section>
  )
}
