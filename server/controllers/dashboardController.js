import HealthRecord from "../models/HealthRecord.js";
import AIDashboardCache from "../models/AIDashboardCache.js";
import { getDashboardAI } from "../services/aiDashboard.js";



// ==========================================================
// ================ GET DASHBOARD DATA ======================
// ==========================================================
export const getDashboard = async (req, res) => {
    try {
        const records = await HealthRecord.find({
            userId: req.user.userId,
        }).sort({ createdAt: -1 });

        if (!records.length) {
            return res.json({
                averages: { sleep: 0, water: 0, steps: 0, score: 0 },
                consistency: 0,
                trend: 0,
                charts: { steps: [], sleep: [] },
                ai: { insight: "", recommendation: "" },
                latest: null,
                history: [],
            });
        }

        // ================= LAST 7 DAYS =================
        const last7 = records.slice(0, 7);

        // ================= AVERAGES =================
        const avgSleep =
            last7.reduce((sum, r) => sum + r.sleepHours, 0) / last7.length;

        const avgWater =
            last7.reduce((sum, r) => sum + r.waterIntake, 0) / last7.length;

        const avgSteps =
            last7.reduce((sum, r) => sum + r.steps, 0) / last7.length;

        const avgScore =
            last7.reduce((sum, r) => sum + r.score, 0) / last7.length;

        // ================= CONSISTENCY =================
        const goodDays = last7.filter((r) => r.score >= 70).length;

        const consistency = Math.round((goodDays / last7.length) * 100);

        // ================= TREND =================
        const trend =
            last7[0].score - last7[last7.length - 1].score;

        // ================= CHART DATA =================
        const stepsChart = last7.map((r) => ({
            date: r.createdAt,
            steps: r.steps,
        }));

        const sleepChart = last7.map((r) => ({
            date: r.createdAt,
            sleep: r.sleepHours,
        }));

        // ================= AI INSIGHTS =================
        // Check: is the cached result from today?
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let aiCache = await AIDashboardCache.findOne({ userId: req.user.userId });
        let ai;

        if (aiCache) {
            const cacheDate = new Date(aiCache.updatedAt);
            cacheDate.setHours(0, 0, 0, 0);

            if (cacheDate.getTime() === today.getTime()) {
                // Use the cached result from today
                ai = {
                    insight: aiCache.insight,
                    recommendation: aiCache.recommendation,
                };
            } else {
                // Call AI for the first time today
                ai = await getDashboardAI({
                    sleep: parseFloat(avgSleep.toFixed(1)),
                    water: parseFloat(avgWater.toFixed(1)),
                    steps: Math.round(avgSteps),
                    consistency,
                });

                // Update the cache
                aiCache.insight = ai.insight;
                aiCache.recommendation = ai.recommendation;
                aiCache.updatedAt = new Date();
                await aiCache.save();
            }
        } else {
            // First time - call AI and create cache
            ai = await getDashboardAI({
                sleep: parseFloat(avgSleep.toFixed(1)),
                water: parseFloat(avgWater.toFixed(1)),
                steps: Math.round(avgSteps),
                consistency,
            });

            // Create new document in AIDashboardCache
            await AIDashboardCache.create({
                userId: req.user.userId,
                insight: ai.insight,
                recommendation: ai.recommendation,
            });
        }

        // ================= RESPONSE =================
        res.json({
            averages: {
                sleep: avgSleep.toFixed(1),
                water: avgWater.toFixed(1),
                steps: Math.round(avgSteps),
                score: Math.round(avgScore),
            },
            consistency,
            trend,
            charts: {
                steps: stepsChart,
                sleep: sleepChart,
            },
            ai: {
                insight: ai.insight,
                recommendation: ai.recommendation,
            },
            latest: records[0],
            history: records.slice(0, 7),
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};