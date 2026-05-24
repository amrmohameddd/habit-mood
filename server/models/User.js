import mongoose from 'mongoose';
import { GOAL_OPTIONS } from '../config/goalOptions.js';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        minlength: [2, 'Name must be at least 2 characters'],
        maxlength: [50, 'Name must not exceed 50 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters'],
    },
    age: {
        type: Number,
        required: [true, 'Age is required'],
        min: [18, 'Age must be at least 18'],
        max: [150, 'Age must not exceed 150'],
    },
    weight: {
        type: Number,
        required: [true, 'Weight is required'],
        min: [30, 'Weight must be at least 30 kg'],
        max: [500, 'Weight must not exceed 500 kg'],
    },
    height: {
        type: Number,
        required: [true, 'Height is required'],
        min: [100, 'Height must be at least 100 cm'],
        max: [250, 'Height must not exceed 250 cm'],
    },
    goal: {
        type: String,
        required: [true, 'Goal is required'],
        enum: {
            values: GOAL_OPTIONS,
            message: 'Goal must be one of the allowed options',
        },
    },
    profileImage: {
        url: { type: String, default: '' },
        publicId: { type: String, default: '' },
    },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
