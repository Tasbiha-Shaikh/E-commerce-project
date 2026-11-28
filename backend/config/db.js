import mongoose from "mongoose";

let dbConnected = false;

export const isDbConnected = () => dbConnected;

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2500,
    });
    dbConnected = true;
    console.log("MongoDB connected");
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      console.error("DB error:", err.message);
      process.exit(1);
    }
    dbConnected = false;
    console.warn(
      `⚠️ MongoDB not reachable (${err.message}). Running with in-memory fallback store.`
    );
  }
};