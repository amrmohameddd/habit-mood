import express from "express";
import auth from "../middleware/authMiddleware.js";
import apiKeyMiddleware from "../middleware/apiKeyMiddleware.js";

import {
    addSensorReading,
    getLatestReading,
    getReadingHistory,
} from "../controllers/sensorController.js";

const router = express.Router();

// ESP32 endpoints - require API key
router.post("/readings", apiKeyMiddleware, addSensorReading);

// Public endpoints - NO authentication required (for public sensor dashboard)
router.get("/latest", getLatestReading);
router.get("/history", getReadingHistory);

export default router;
