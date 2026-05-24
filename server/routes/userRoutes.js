import express from "express";
import auth from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

import {
    register,
    login,
    getProfile,
    updateProfile,
    updatePassword,
    uploadProfileImage,
    deleteProfileImage,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", auth, getProfile);
router.put("/update", auth, updateProfile);
router.put("/password", auth, updatePassword);

router.post("/upload-image", auth, upload.single("image"), uploadProfileImage);
router.delete("/delete-image", auth, deleteProfileImage);

export default router;