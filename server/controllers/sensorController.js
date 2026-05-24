import SensorReading from "../models/SensorReading.js";

// ================================================
// ============ ADD SENSOR READING =================
// ================================================
export const addSensorReading = async (req, res) => {
    try {
        const { userId, deviceId, temperature, heartRate, spO2, steps, accelX, accelY, accelZ, timestamp } = req.body;
        // Validate required userId
        // if (!userId) {
        //     return res.status(400).json({ message: "userId is required" });
        // }

        // Validate at least one sensor reading is provided
        if (
            temperature === undefined &&
            heartRate === undefined &&
            spO2 === undefined &&
            steps === undefined &&
            accelX === undefined &&
            accelY === undefined &&
            accelZ === undefined
        ) {
            return res.status(400).json({ message: "At least one sensor reading must be provided" });
        }

        // Create sensor reading
        const sensorReading = await SensorReading.create({
            userId: userId || null,
            deviceId: deviceId || "esp32",
            temperature,
            heartRate,
            spO2,
            steps,
            accelX,
            accelY,
            accelZ,
            timestamp: timestamp ? new Date(timestamp) : new Date(),
        });

        res.status(201).json(sensorReading);
    } catch (error) {
        console.error("Add sensor reading error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ================================================
// ============ GET LATEST READING =================
// ================================================
export const getLatestReading = async (req, res) => {
    try {
        // Get latest reading from any user (for public display)
        const latestReading = await SensorReading.findOne()
            .sort({ timestamp: -1 })
            .lean();

        if (!latestReading) {
            return res.status(404).json({ message: "No sensor readings found" });
        }

        // Attach normal range check to response
        const reading = {
            ...latestReading,
            normalRanges: {
                temperature: { min: 36.1, max: 37.2 },
                heartRate: { min: 60, max: 100 },
                spO2: { min: 95, max: 100 },
            },
            isWithinNormalRanges: {
                temperature:
                    latestReading.temperature >= 36.1 && latestReading.temperature <= 37.2,
                heartRate: latestReading.heartRate >= 60 && latestReading.heartRate <= 100,
                spO2: latestReading.spO2 >= 95 && latestReading.spO2 <= 100,
            },
        };

        res.json(reading);
    } catch (error) {
        console.error("Get latest reading error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ================================================
// ============ GET READING HISTORY ================
// ================================================
export const getReadingHistory = async (req, res) => {
    try {
        const { period = "24h", minutes } = req.query;

        let startDate = new Date();

        // Handle minutes parameter (takes priority)
        if (minutes) {
            startDate.setMinutes(startDate.getMinutes() - parseInt(minutes));
        } else {
            // Parse period parameter
            switch (period) {
                case "24h":
                    startDate.setHours(startDate.getHours() - 24);
                    break;
                case "7d":
                    startDate.setDate(startDate.getDate() - 7);
                    break;
                case "30d":
                    startDate.setDate(startDate.getDate() - 30);
                    break;
                default:
                    return res.status(400).json({ message: "Invalid period. Use 24h, 7d, or 30d" });
            }
        }

        // Get readings from all users (for public display)
        const readings = await SensorReading.find({
            timestamp: { $gte: startDate },
        })
            .sort({ timestamp: -1 })
            .lean();

        if (readings.length === 0) {
            return res.json({
                message: minutes ? `No sensor readings found for the last ${minutes} minutes` : `No sensor readings found for the last ${period}`,
                data: [],
                period: minutes ? `${minutes}m` : period,
                count: 0,
            });
        }

        // Calculate statistics
        const stats = calculateStatistics(readings);

        res.json({
            period: minutes ? `${minutes}m` : period,
            count: readings.length,
            startDate,
            endDate: new Date(),
            statistics: stats,
            data: readings,
        });
    } catch (error) {
        console.error("Get reading history error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ================================================
// =========== HELPER FUNCTION ====================
// ================================================
function calculateStatistics(readings) {
    const stats = {};

    // Calculate average for each metric
    const metrics = ["temperature", "heartRate", "spO2", "steps", "accelX", "accelY", "accelZ"];

    metrics.forEach((metric) => {
        const values = readings
            .map((r) => r[metric])
            .filter((v) => v !== undefined && v !== null);

        if (values.length > 0) {
            const avg = values.reduce((a, b) => a + b, 0) / values.length;
            const min = Math.min(...values);
            const max = Math.max(...values);

            stats[metric] = {
                average: parseFloat(avg.toFixed(2)),
                min,
                max,
                count: values.length,
            };
        }
    });

    return stats;
}
