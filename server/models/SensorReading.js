import mongoose from "mongoose";

const sensorReadingSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
        },
        deviceId: {
            type: String,
            default: "esp32",
        },

        temperature: {
            type: Number,
            required: false,
            min: -50,
            max: 60,
        },

        heartRate: {
            type: Number,
            required: false,
            min: 0,
            max: 300,
        },

        spO2: {
            type: Number,
            required: false,
            min: 0,
            max: 100,
        },

        steps: {
            type: Number,
            required: false,
            min: 0,
        },

        accelX: {
            type: Number,
            required: false,
        },

        accelY: {
            type: Number,
            required: false,
        },

        accelZ: {
            type: Number,
            required: false,
        },

        timestamp: {
            type: Date,
            default: Date.now,
            required: true,
        },
    },
    { timestamps: true }
);

// Index for efficient querying by userId and timestamp
sensorReadingSchema.index({ userId: 1, timestamp: -1 });

// Method to check if readings are within normal ranges
sensorReadingSchema.methods.isWithinNormalRanges = function () {
    const normalRanges = {
        temperature: { min: 36.1, max: 37.2 },
        heartRate: { min: 60, max: 100 },
        spO2: { min: 95, max: 100 },
    };

    const withinNormal = {};

    if (this.temperature !== undefined) {
        withinNormal.temperature =
            this.temperature >= normalRanges.temperature.min &&
            this.temperature <= normalRanges.temperature.max;
    }

    if (this.heartRate !== undefined) {
        withinNormal.heartRate =
            this.heartRate >= normalRanges.heartRate.min &&
            this.heartRate <= normalRanges.heartRate.max;
    }

    if (this.spO2 !== undefined) {
        withinNormal.spO2 =
            this.spO2 >= normalRanges.spO2.min &&
            this.spO2 <= normalRanges.spO2.max;
    }

    return withinNormal;
};

export default mongoose.model("SensorReading", sensorReadingSchema);
