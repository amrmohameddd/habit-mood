import express from "express";
import auth from "../middleware/authMiddleware.js";

import {
    addHealthRecord,
    getMyRecords,
    getLatestRecord,
} from "../controllers/healthController.js";

const router = express.Router();

router.post("/add", auth, addHealthRecord);
router.get("/my-records", auth, getMyRecords);
router.get("/latest", auth, getLatestRecord);

export default router;