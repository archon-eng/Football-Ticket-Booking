import { Link } from "react-router-dom"

const questions = [
  {
    question: "How can I explore a fixture?",
    answer:
      "Browse the fixture collection, select a match, and choose Explore seating to review available tiers and reservation pricing.",
  },
  {
    question: "Can I choose my seating tier?",
    answer:
      "Yes. Choose from pitch-side, lower-tier, and upper-tier seating, with clear pricing for each seat. Confirming your reservation holds your selected seats.",
  },
  {
    question: "Are seats reserved while I review my selection?",
    answer:
      "No. Seats are reserved only after you confirm your selection. Once confirmed, they are no longer available to other guests.",
  },
  {
    question: "Is payment collected online?",
    answer:
      "No. Confirming a reservation holds the selected seats but does not collect payment. Online payment will become available when a secure payment service is introduced.",
  },
  {
    question: "Do I need an account to explore?",
    answer:
      "No. Explore venues and fixtures without signing in. An account is required to reserve seats; administrator accounts are subject to approval.",
  },
]

export default function FAQ() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <header className="max-w-3xl border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          Guest services
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-normal text-beige sm:text-5xl">
          Considered answers for your next matchday.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-text-muted">
          Find the details you need to plan your next matchday with confidence.
        </p>
      </header>

      <section
        className="mt-6 grid gap-3"
        aria-label="Frequently asked questions"
      >
        {questions.map(({ question, answer }) => (
          <details
            key={question}
            className="luxury-card luxury-card-interactive group px-5 py-2"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-2 font-display text-lg font-semibold tracking-normal text-beige marker:hidden">
              {question}
              <span
                className="text-xl font-normal text-champagne transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-2 pr-8 pt-3 text-sm leading-7 text-text-secondary">
              {answer}
            </p>
          </details>
        ))}
      </section>

      <div className="mt-12 flex flex-col justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">
        <p className="text-sm text-text-muted">
          Ready to discover your next matchday?
        </p>
        <Link to="/fixtures" className="luxury-button luxury-button-primary">
          Explore fixtures <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  )
}
