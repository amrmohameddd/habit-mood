import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchClient } from "../../services/fetchClient";

// ==================== DASHBOARD THUNKS ====================

export const getDashboard = createAsyncThunk(
    "dashboard/get",
    async (_, thunkAPI) => {
        try {
            return await fetchClient("/dashboard");
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

// ==================== DASHBOARD SLICE ====================

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState: {
        data: null,
        loading: false,
        error: null,
    },

    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // GET DASHBOARD
            .addCase(getDashboard.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getDashboard.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(getDashboard.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearError } = dashboardSlice.actions;
export default dashboardSlice.reducer;