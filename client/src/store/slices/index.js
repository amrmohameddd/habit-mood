// ==================== AUTH SLICE EXPORTS ====================
export {
    loginUser,
    registerUser,
    getProfile,
    updateProfile,
    updatePassword,
    uploadProfileImage,
    deleteProfileImage,
    logout,
    clearError as clearAuthError,
} from './authSlice';

// ==================== DASHBOARD SLICE EXPORTS ====================
export {
    getDashboard,
    clearError as clearDashboardError,
} from './dashboardSlice';

// ==================== HEALTH SLICE EXPORTS ====================
export {
    addHealthRecord,
    getMyRecords,
    getLatestRecord,
    clearError as clearHealthError,
} from './healthSlice';
