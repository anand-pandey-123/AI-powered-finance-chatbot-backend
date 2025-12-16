import mongoose from "mongoose";
import { config } from "dotenv";
config();

export async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to DB");
  } catch (error) {
    console.log("Error while DB connection", error);
  }
}
