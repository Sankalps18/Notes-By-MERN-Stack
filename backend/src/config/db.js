import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;

    if (!mongoUri) {
      throw new Error("Missing MongoDB connection string in MONGO_URI or MONGO_URL");
    }

    await mongoose.connect(mongoUri);
    console.log("MONGODB CONNECTED SUCCESSFULLY!");
  } catch (error) {
    console.error("error MONGODB", error);
    process.exit(1);
  }
};
