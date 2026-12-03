import type { Fixture } from "../context/AuthContext"

export type FixtureTimingStatus =
  | "available"
  | "booking-closed"
  | "in-progress"
  | "finished"
  | "unavailable"

const BOOKING_CUTOFF_MS = 48 * 60 * 60 * 1000
const MATCH_DURATION_MS = 120 * 60 * 1000

export const getFixtureTimingStatus = (
  fixture: Pick<Fixture, "date" | "time">,
  now = Date.now(),
): FixtureTimingStatus => {
  const parsedDate = new Date(fixture.date)
  const timeParts = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(fixture.time)
  if (Number.isNaN(parsedDate.getTime()) || !timeParts) {
    return "unavailable"
  }

  const kickoff = Date.UTC(
    parsedDate.getUTCFullYear(),
    parsedDate.getUTCMonth(),
    parsedDate.getUTCDate(),
    Number(timeParts[1]),
    Number(timeParts[2]),
  )
  const timeUntilKickoff = kickoff - now

  if (timeUntilKickoff > BOOKING_CUTOFF_MS) return "available"
  if (timeUntilKickoff > 0) return "booking-closed"
  if (now < kickoff + MATCH_DURATION_MS) return "in-progress"
  return "finished"
}

export const getFixtureTimingMessage = (
  status: FixtureTimingStatus,
): string => {
  switch (status) {
    case "booking-closed":
      return "Ticket sales have closed (within 48 hours of kickoff)."
    case "in-progress":
      return "Match in progress"
    case "finished":
      return "Match finished"
    case "unavailable":
      return "Match time unavailable"
    case "available":
      return "Tickets available"
  }
}
