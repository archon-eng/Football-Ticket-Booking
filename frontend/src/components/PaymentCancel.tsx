import { Link } from "react-router-dom"

export default function PaymentCancel() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <section className="luxury-card p-7 text-center sm:p-10">
        <h1 className="font-display text-3xl font-semibold text-beige">
          No booking was made
        </h1>
        <p className="mt-3 text-sm text-text-muted">
          Return to the fixture list to choose seats again.
        </p>
        <Link to="/fixtures" className="luxury-button luxury-button-primary mt-7">
          Browse fixtures
        </Link>
      </section>
    </div>
  )
}
