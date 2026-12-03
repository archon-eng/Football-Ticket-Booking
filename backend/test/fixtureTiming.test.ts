import assert from "node:assert/strict"
import test from "node:test"
import { getFixtureTimingStatus } from "../src/utils/fixtureTiming.js"

const kickoff = Date.UTC(2030, 0, 10, 8)
const matchDate = new Date(kickoff)

test("booking is available only more than 48 hours before kickoff", () => {
  assert.equal(
    getFixtureTimingStatus(matchDate, "08:00", kickoff - 48 * 60 * 60 * 1000 - 1),
    "available",
  )
  assert.equal(
    getFixtureTimingStatus(matchDate, "08:00", kickoff - 48 * 60 * 60 * 1000),
    "booking-closed",
  )
})

test("match timing changes from in progress to finished after 120 minutes", () => {
  assert.equal(getFixtureTimingStatus(matchDate, "08:00", kickoff), "in-progress")
  assert.equal(
    getFixtureTimingStatus(matchDate, "08:00", kickoff + 119 * 60 * 1000),
    "in-progress",
  )
  assert.equal(
    getFixtureTimingStatus(matchDate, "08:00", kickoff + 120 * 60 * 1000),
    "finished",
  )
})

test("invalid fixture date or time is unavailable", () => {
  assert.equal(getFixtureTimingStatus("invalid", "08:00", kickoff), "unavailable")
  assert.equal(getFixtureTimingStatus(matchDate, "8:00 AM", kickoff), "unavailable")
})
