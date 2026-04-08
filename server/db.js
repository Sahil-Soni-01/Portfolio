import mongoose from "mongoose";

let isConnected = false;

export async function connectToDatabase(uri) {
  if (isConnected) {
    return mongoose.connection;
  }

  if (!uri) {
    throw new Error("Missing MONGODB_URI. Add it to your environment variables.");
  }

  await mongoose.connect(uri, {
    dbName: "sahil_portfolio"
  });

  isConnected = true;
  return mongoose.connection;
}
