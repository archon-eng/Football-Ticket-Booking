import { useAuth } from "../context/AuthContext"
import VenueVariable from "./ui/VenueVariable"

export default function Venues() {
  const { fixtures, loadingFixtures } = useAuth()

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <header className="max-w-3xl border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          The venue collection
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-normal text-beige sm:text-5xl">
          Remarkable grounds. A matchday to remember.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-text-muted">
          Explore the distinguished grounds hosting upcoming fixtures and
          discover the setting for your next matchday.
        </p>
      </header>

      {loadingFixtures ? (
        <p className="py-10 text-sm text-text-muted" role="status">
          Preparing your venue collection...
        </p>
      ) : fixtures === null ? (
        <p className="py-10 text-sm text-text-muted" role="status">
          Venue details are temporarily unavailable. Please return shortly.
        </p>
      ) : fixtures.length === 0 ? (
        <p className="py-10 text-sm text-text-muted">
          No venues are available at the moment. Please check back soon.
        </p>
      ) : (
        <VenueVariable fixtures={fixtures} />
      )}
    </div>
  )
}
