import HealthRecord from "../models/HealthRecord.js";
import User from "../models/User.js";
import { analyzeHealthAI } from "../services/aiController.js";

const getBasicScore = ({ sleepHours, waterIntake, steps, mood }) => {
    let score = 0;

    if (Number(sleepHours) >= 7) score += 25;
    if (Number(waterIntake) >= 2) score += 25;
    if (Number(steps) >= 8000) score += 25;
    if (mood === "good") score += 25;

    return score;
};


// =================================================================
// ================== ADD + ANALYZE HEALTH RECORD ==================
// =================================================================
export const addHealthRecord = async (req, res) => {
    try {
        const { sleepHours, waterIntake, steps, mood, foodQuality } = req.body;

        if (
            sleepHours === undefined ||
            waterIntake === undefined ||
            steps === undefined ||
            !mood ||
            !foodQuality
        ) {
            return res.status(400).json({
                message: "All health fields are required",
            });
        }

        const basicScore = getBasicScore({
            sleepHours,
            waterIntake,
            steps,
            mood,
        });

        const userProfile = await User.findById(req.user.userId).select(
            "age height weight goal"
        );

        // 🔥 AI Analysis
        const aiResult = await analyzeHealthAI({
            sleepHours,
            waterIntake,
            steps,
            mood,
            foodQuality,
            basicScore,
            age: userProfile?.age,
            height: userProfile?.height,
            weight: userProfile?.weight,
            goal: userProfile?.goal,
        });

        const record = await HealthRecord.create({
            userId: req.user.userId,
            sleepHours,
            waterIntake,
            steps,
            mood,
            foodQuality,
            score: aiResult.score,
            analysis: aiResult.analysis,
            advice: aiResult.advice,
        });

        res.json(record);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// ===========================================================
// ===================== GET ALL RECORDS =====================
// ===========================================================
export const getMyRecords = async (req, res) => {
    const records = await HealthRecord.find({
        userId: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json(records);
};


// ===========================================================
// ==================== GET LATEST RECORD ====================
// ===========================================================
export const getLatestRecord = async (req, res) => {
    const record = await HealthRecord.findOne({
        userId: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json(record);
};