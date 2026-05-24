import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI?.trim();

        if (!uri) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        console.log("Connecting to MongoDB...");
        console.log("MongoDB URI starts correctly:", uri.startsWith("mongodb+srv://") || uri.startsWith("mongodb://"));

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15000,
            connectTimeoutMS: 15000,
            socketTimeoutMS: 45000,
            family: 4,
        });

        console.log("MongoDB connected");
    } catch (err) {
        console.error("MongoDB connection error:");
        console.error(err);
        process.exit(1);
    }
};

export default connectDB;