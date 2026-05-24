import mongoose from "mongoose";

const aiDashboardCacheSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        insight: {
            type: String,
            default: null,
        },

        recommendation: {
            type: String,
            default: null,
        },

        updatedAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

// ✅ فهرس لحذف المستندات القديمة تلقائياً
aiDashboardCacheSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 86400 });

export default mongoose.model("AIDashboardCache", aiDashboardCacheSchema);
