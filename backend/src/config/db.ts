import mongoose from "mongoose"

export const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI

  if (!MONGO_URI) {
    throw new Error(
      "The MongoDB connection is not configured. Set MONGO_URI to a valid connection string.",
    )
  }

  try {
    await mongoose.connect(MONGO_URI)
    console.log("MongoDB connection established.")
  } catch (error) {
    console.error("Could not establish a MongoDB connection:", error)
    process.exit(1)
  }
}
