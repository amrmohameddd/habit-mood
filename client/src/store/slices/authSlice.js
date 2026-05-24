import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchClient } from "../../services/fetchClient";



// ===============================================================
// ==================== AUTHENTICATION THUNKS ====================
// ===============================================================

export const loginUser = createAsyncThunk(
    "auth/login",
    async (userData, thunkAPI) => {
        try {
            const data = await fetchClient("/user/login", {
                method: "POST",
                body: JSON.stringify(userData),
            });
            localStorage.setItem("token", data.token);
            return data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const registerUser = createAsyncThunk(
    "auth/register",
    async (userData, thunkAPI) => {
        try {
            const data = await fetchClient("/user/register", {
                method: "POST",
                body: JSON.stringify(userData),
            });
            localStorage.setItem("token", data.token);
            return data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

// ========================================================
// ==================== PROFILE THUNKS ====================
// ========================================================

export const getProfile = createAsyncThunk(
    "auth/getProfile",
    async (_, thunkAPI) => {
        try {
            return await fetchClient("/user/profile");
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const updateProfile = createAsyncThunk(
    "auth/updateProfile",
    async (userData, thunkAPI) => {
        try {
            return await fetchClient("/user/update", {
                method: "PUT",
                body: JSON.stringify(userData),
            });
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const updatePassword = createAsyncThunk(
    "auth/updatePassword",
    async (passwordData, thunkAPI) => {
        try {
            return await fetchClient("/user/password", {
                method: "PUT",
                body: JSON.stringify(passwordData),
            });
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);


// ==============================================================
// ==================== PROFILE IMAGE THUNKS ====================
// ==============================================================

export const uploadProfileImage = createAsyncThunk(
    "auth/uploadProfileImage",
    async (formData, thunkAPI) => {
        try {
            const token = localStorage.getItem("token");
            const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

            const res = await fetch(`${BASE_URL}/user/upload-image`, {
                method: "POST",
                headers: {
                    ...(token && { Authorization: token }),
                },
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Error uploading image");
            }

            return data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const deleteProfileImage = createAsyncThunk(
    "auth/deleteProfileImage",
    async (_, thunkAPI) => {
        try {
            return await fetchClient("/user/delete-image", {
                method: "DELETE",
            });
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);


// ====================================================
// ==================== AUTH SLICE ====================
// ====================================================

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null,
        profileUpdating: false,
    },

    reducers: {
        logout: (state) => {
            state.user = null;
            localStorage.removeItem("token");
        },
        clearError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // ============== LOGIN =============
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ============== REGISTER =============
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ============== GET PROFILE =============
            .addCase(getProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(getProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ============== UPDATE PROFILE =============
            .addCase(updateProfile.pending, (state) => {
                state.profileUpdating = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.profileUpdating = false;
                state.user = action.payload;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.profileUpdating = false;
                state.error = action.payload;
            })

            // ============== UPDATE PASSWORD =============
            .addCase(updatePassword.pending, (state) => {
                state.profileUpdating = true;
                state.error = null;
            })
            .addCase(updatePassword.fulfilled, (state) => {
                state.profileUpdating = false;
                state.error = null;
            })
            .addCase(updatePassword.rejected, (state, action) => {
                state.profileUpdating = false;
                state.error = action.payload;
            })

            // ============== UPLOAD PROFILE IMAGE =============
            .addCase(uploadProfileImage.pending, (state) => {
                state.profileUpdating = true;
                state.error = null;
            })
            .addCase(uploadProfileImage.fulfilled, (state, action) => {
                state.profileUpdating = false;
                state.user = action.payload;
            })
            .addCase(uploadProfileImage.rejected, (state, action) => {
                state.profileUpdating = false;
                state.error = action.payload;
            })

            // ============== DELETE PROFILE IMAGE =============
            .addCase(deleteProfileImage.pending, (state) => {
                state.profileUpdating = true;
                state.error = null;
            })
            .addCase(deleteProfileImage.fulfilled, (state, action) => {
                state.profileUpdating = false;
                state.user = action.payload;
            })
            .addCase(deleteProfileImage.rejected, (state, action) => {
                state.profileUpdating = false;
                state.error = action.payload;
            });
    },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;