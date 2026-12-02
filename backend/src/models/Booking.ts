import { Document, Schema, model } from "mongoose"

export type BookingCategory = "pitch-side" | "lower-tier" | "upper-tier"

export interface IBooking extends Document {
  user: Schema.Types.ObjectId
  fixture: Schema.Types.ObjectId
  category: BookingCategory
  seats: string[]
  unitPriceCents: number
  totalCents: number
  status: "confirmed"
  createdAt: Date
  updatedAt: Date
}

const bookingSchema = new Schema<IBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    fixture: { type: Schema.Types.ObjectId, ref: "Fixture", required: true },
    category: {
      type: String,
      enum: ["pitch-side", "lower-tier", "upper-tier"],
      required: true,
    },
    seats: {
      type: [String],
      required: true,
      validate: [(value: string[]) => value.length > 0 && value.length <= 6],
    },
    unitPriceCents: { type: Number, required: true, min: 0 },
    totalCents: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["confirmed"], default: "confirmed" },
  },
  { timestamps: true },
)

bookingSchema.index({ fixture: 1, createdAt: -1 })
bookingSchema.index({ user: 1, createdAt: -1 })

export const Booking = model<IBooking>("Booking", bookingSchema)
