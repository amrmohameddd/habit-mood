import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cloudinary from "../config/cloudinaryConfig.js";


// ================================================
// =================== REGISTER ===================
// ================================================
export const register = async (req, res) => {
    try {
        const { name, email, password, age, weight, height, goal } = req.body;

        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: "User exists" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashed,
            age,
            weight,
            height,
            goal,
        });

        res.json(user);
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: error.message });
    }
};

// ================================================
// ==================== LOGIN =====================
// ================================================
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "Invalid email" });

        const match = await bcrypt.compare(password, user.password);

        if (!match) return res.status(400).json({ message: "Invalid password" });

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

        res.json({ token, user });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: error.message });
    }
};

// ======================================================
// ==================== GET PROFILE =====================
// ======================================================
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");
        res.json(user);
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ message: error.message });
    }
};

// =========================================================
// ==================== UPDATE PROFILE =====================
// =========================================================
export const updateProfile = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            req.body,
            { new: true }
        );

        res.json(user);
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: error.message });
    }
};

// ==========================================================
// ==================== UPDATE PASSWORD =====================
// ==========================================================
export const updatePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        const user = await User.findById(req.user.userId);

        const match = await bcrypt.compare(oldPassword, user.password);

        if (!match) return res.status(400).json({ message: "Wrong password" });

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.json({ message: "Password updated" });
    } catch (error) {
        console.error('Update password error:', error);
        res.status(500).json({ message: error.message });
    }
};

// =======================================================
// ==================== UPLOAD IMAGE =====================
// =======================================================
export const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // حذف الصورة القديمة
        if (user.profileImage?.publicId) {
            try {
                await cloudinary.uploader.destroy(user.profileImage.publicId);
            } catch (deleteError) {
                console.warn('Warning deleting old image:', deleteError.message);
            }
        }


        user.profileImage = {
            url: req.file.path,
            publicId: req.file.filename,
        };

        await user.save();

        res.json(user);
    } catch (error) {
        console.error('Upload image error:', error);
        res.status(500).json({
            message: error.message,
            details: error.status || error.statusCode || 'Unknown error'
        });
    }
};

// =======================================================
// ==================== DELETE IMAGE =====================
// =======================================================
export const deleteProfileImage = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);

        if (!user.profileImage?.publicId) {
            return res.status(400).json({ message: "No image" });
        }

        await cloudinary.uploader.destroy(user.profileImage.publicId);

        user.profileImage = { url: "", publicId: "" };

        await user.save();

        res.json({ message: "Image deleted" });
    } catch (error) {
        console.error('Delete image error:', error);
        res.status(500).json({ message: error.message });
    }
};