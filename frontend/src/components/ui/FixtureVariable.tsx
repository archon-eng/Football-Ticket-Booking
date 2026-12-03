import { Link } from "react-router-dom"
import type { Fixture } from "../../context/AuthContext"
import useCurrentTime from "../../hooks/useCurrentTime"
import {
  getFixtureTimingMessage,
  getFixtureTimingStatus,
} from "../../utils/fixtureTiming"

interface FixtureVariableProps {
  fixtures: Fixture[]
}

const formatFixtureDate = (date: Fixture["date"]) => {
  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return date

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsedDate)
}

export default function FixtureVariable({ fixtures }: FixtureVariableProps) {
  const now = useCurrentTime()

  return (
    <div className="space-y-4">
      {fixtures.map((fixture, index) => {
        const timingStatus = getFixtureTimingStatus(fixture, now)

        return (
          <article
            key={
              fixture._id ??
              `${fixture.home}-${fixture.away}-${fixture.date}-${index}`
            }
            className="luxury-card luxury-card-interactive grid gap-6 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6"
          >
            <div className="grid gap-5 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(10rem,auto)] sm:items-center sm:gap-8">
              <div className="border-l border-champagne/60 pl-4">
                <p className="text-xs uppercase tracking-[0.16em] text-text-muted">
                  {formatFixtureDate(fixture.date)}
                </p>
                <p className="mt-1 font-display text-xl font-semibold tracking-normal text-beige">
                  {fixture.time}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-champagne">
                  {fixture.competition}
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-display text-xl font-semibold tracking-normal text-beige sm:text-2xl">
                    {fixture.home}
                  </h2>
                  <span className="text-xs uppercase tracking-[0.16em] text-text-muted">
                    vs
                  </span>
                  <h2 className="font-display text-xl font-semibold tracking-normal text-beige sm:text-2xl">
                    {fixture.away}
                  </h2>
                </div>
              </div>

              <div className="text-sm text-text-muted sm:text-right">
                <p>{fixture.venue}</p>
                <p className="mt-1">{fixture.competition}</p>
              </div>
            </div>

            {timingStatus === "available" ? (
              <Link
                to={
                  fixture._id
                    ? `/booking/form?fixture=${encodeURIComponent(fixture._id)}`
                    : "/booking/form"
                }
                className="luxury-button luxury-button-primary"
              >
                Choose seats <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <p className="text-sm text-text-muted" role="status">
                {getFixtureTimingMessage(timingStatus)}
              </p>
            )}
          </article>
        )
      })}
    </div>
  )
}
