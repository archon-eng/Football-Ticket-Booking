import { Document, Schema, model } from "mongoose"

export interface IFixture extends Document {
  competition: string
  home: string
  away: string
  date: Date
  time: string
  venue: string
  soldSeats: string[]
  createdAt: Date
  updatedAt: Date
}

const fixtureSchema = new Schema<IFixture>(
  {
    competition: { type: String, required: true },
    home: { type: String, required: true },
    away: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true },
    soldSeats: { type: [String], default: [] },
  },
  { timestamps: true },
)

export const Fixture = model<IFixture>("Fixture", fixtureSchema)
