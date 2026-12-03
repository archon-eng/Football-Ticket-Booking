import type { Request, Response } from "express"
import { Types } from "mongoose"
import { z } from "zod"
import { Booking, type BookingCategory } from "../models/Booking.js"
import { Fixture } from "../models/Fixtures.js"
import { getFixtureTimingStatus } from "../utils/fixtureTiming.js"

const CATEGORY_PRICES: Record<BookingCategory, number> = {
  "pitch-side": 2500,
  "lower-tier": 2000,
  "upper-tier": 1500,
}

const bookingSchema = z.object({
  fixtureId: z.string().refine((value) => Types.ObjectId.isValid(value), {
    message: "The selected match is invalid.",
  }),
  category: z.enum(["pitch-side", "lower-tier", "upper-tier"]),
  seats: z
    .array(z.string().regex(/^[A-E][1-8]$/, "Select a valid seat."))
    .min(1, { message: "Select at least one seat." })
    .max(6, { message: "You may reserve up to six seats per match." })
    .refine((seats) => new Set(seats).size === seats.length, {
      message: "Select each seat only once.",
    }),
})

export const getFixtureSeats = async (req: Request, res: Response) => {
  const fixtureId = req.params.fixtureId
  if (typeof fixtureId !== "string" || !Types.ObjectId.isValid(fixtureId)) {
    return res
      .status(400)
      .json({ message: "The selected match is invalid." })
  }

  const fixture = await Fixture.findById(fixtureId).select("soldSeats")
  if (!fixture) {
    return res
      .status(404)
      .json({ message: "We could not find the requested match." })
  }

  return res.status(200).json({ occupiedSeats: fixture.soldSeats })
}

export const createBooking = async (req: Request, res: Response) => {
  if (!req.auth?.userId) {
    return res
      .status(401)
      .json({ message: "Please sign in to reserve seats." })
  }

  const result = bookingSchema.safeParse(req.body)
  if (!result.success) {
    return res
      .status(400)
      .json({ errors: z.flattenError(result.error).fieldErrors })
  }

  const { fixtureId, category, seats } = result.data

  try {
    const selectedFixture = await Fixture.findById(fixtureId).select("date time")
    if (!selectedFixture) {
      return res
        .status(404)
        .json({ message: "We could not find the requested match." })
    }

    const timingStatus = getFixtureTimingStatus(
      selectedFixture.date,
      selectedFixture.time,
    )
    if (timingStatus !== "available") {
      const message =
        timingStatus === "booking-closed"
          ? "Ticket sales close 48 hours before kickoff."
          : timingStatus === "in-progress"
            ? "This match is already in progress."
            : timingStatus === "finished"
              ? "This match has finished."
              : "This match is unavailable for booking."
      return res.status(409).json({ message })
    }

    const fixture = await Fixture.findOneAndUpdate(
      { _id: fixtureId, soldSeats: { $nin: seats } },
      { $addToSet: { soldSeats: { $each: seats } } },
      { new: true },
    )

    if (!fixture) {
      const exists = await Fixture.exists({ _id: fixtureId })
      return res.status(exists ? 409 : 404).json({
        message: exists
          ? "One or more selected seats have just been reserved by another guest. Please choose different seats."
          : "We could not find the requested match.",
      })
    }

    const unitPriceCents = CATEGORY_PRICES[category]
    try {
      const booking = await Booking.create({
        user: req.auth.userId,
        fixture: fixtureId,
        category,
        seats,
        unitPriceCents,
        totalCents: unitPriceCents * seats.length,
        status: "confirmed",
      })

      return res.status(201).json({
        booking: {
          _id: booking._id.toString(),
          fixture: fixtureId,
          category,
          seats,
          unitPriceCents,
          totalCents: booking.totalCents,
          status: booking.status,
        },
      })
    } catch (error) {
      await Fixture.updateOne(
        { _id: fixtureId },
        { $pull: { soldSeats: { $in: seats } } },
      )
      throw error
    }
  } catch (error) {
    console.error("Booking creation error:", error)
    return res.status(500).json({
      message:
        "We could not complete your reservation. Please try again shortly.",
    })
  }
}
