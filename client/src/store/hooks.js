import { useDispatch, useSelector } from 'react-redux';
import {
    loginUser,
    registerUser,
    getProfile,
    updateProfile,
    updatePassword,
    uploadProfileImage,
    deleteProfileImage,
    logout,
    getDashboard,
    addHealthRecord,
    getMyRecords,
    getLatestRecord,
} from './slices';

// ==================== AUTH HOOKS ====================

/**
 * Hook for authentication operations
 * @returns Object with auth state and action dispatchers
 */
export const useAuth = () => {
    const dispatch = useDispatch();
    const { user, loading, profileUpdating, error } = useSelector(state => state.auth);

    return {
        // State
        user,
        loading,
        profileUpdating,
        error,
        isAuthenticated: !!user,

        // Actions
        login: (email, password) => dispatch(loginUser({ email, password })),
        register: (userData) => dispatch(registerUser(userData)),
        getProfile: () => dispatch(getProfile()),
        updateProfile: (data) => dispatch(updateProfile(data)),
        updatePassword: (data) => dispatch(updatePassword(data)),
        uploadProfileImage: (formData) => dispatch(uploadProfileImage(formData)),
        deleteProfileImage: () => dispatch(deleteProfileImage()),
        logout: () => dispatch(logout()),
    };
};

// ==================== DASHBOARD HOOKS ====================

/**
 * Hook for dashboard operations
 * @returns Object with dashboard state and action dispatchers
 */
export const useDashboard = () => {
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector(state => state.dashboard);

    return {
        // State
        dashboardData: data,
        loading,
        error,

        // Actions
        fetchDashboard: () => dispatch(getDashboard()),
    };
};

// ==================== HEALTH HOOKS ====================

/**
 * Hook for health operations
 * @returns Object with health state and action dispatchers
 */
export const useHealth = () => {
    const dispatch = useDispatch();
    const { records, latestRecord, lastAddedRecord, loading, error } = useSelector(state => state.health);

    return {
        // State
        records,
        latestRecord,
        lastAddedRecord,
        loading,
        error,

        // Actions
        addRecord: (data) => dispatch(addHealthRecord(data)),
        fetchRecords: () => dispatch(getMyRecords()),
        fetchLatestRecord: () => dispatch(getLatestRecord()),
    };
};
