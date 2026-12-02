import { useAuth } from "../context/AuthContext"
import FixtureVariable from "./ui/FixtureVariable"

export default function Fixtures() {
  const { fixtures, loadingFixtures } = useAuth()

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <section>
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
              Find your next matchday
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-normal text-beige sm:text-5xl">
              Discover a fixture worth remembering.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-muted">
              Explore scheduled matches, review the details, and choose the
              occasion that feels right.
            </p>
          </div>
        </div>

        <p className="my-6 text-xs leading-5 text-text-muted">
          Fixture details and seat availability may change.
        </p>

        {loadingFixtures ? (
          <p
            className="luxury-card my-8 px-6 py-10 text-sm text-text-muted"
            role="status"
          >
            Curating the fixture list...
          </p>
        ) : fixtures === null ? (
          <p
            className="luxury-card my-8 px-6 py-10 text-sm text-text-muted"
            role="status"
          >
            Fixture details are temporarily unavailable. Please return shortly.
          </p>
        ) : fixtures.length === 0 ? (
          <p className="luxury-card my-8 px-6 py-10 text-sm text-text-muted">
            No fixtures are available at the moment. Please check back soon.
          </p>
        ) : (
          <FixtureVariable fixtures={fixtures} />
        )}
      </section>
    </div>
  )
}
