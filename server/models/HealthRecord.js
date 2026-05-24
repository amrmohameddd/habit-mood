import mongoose from "mongoose";

const healthSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        sleepHours: {
            type: Number,
            required: true,
            min: 0,
            max: 24,
        },

        waterIntake: {
            type: Number,
            required: true,
        },

        steps: {
            type: Number,
            required: true,
        },

        mood: {
            type: String,
            enum: ["very_bad", "bad", "neutral", "good", "excellent"],
            required: true,
        },

        foodQuality: {
            type: String,
            enum: ["healthy", "average", "unhealthy"],
            required: true,
        },

        score: Number,

        analysis: String,

        advice: [String],
    },
    { timestamps: true }
);

export default mongoose.model("HealthRecord", healthSchema);