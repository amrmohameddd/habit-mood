import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchClient } from "../../services/fetchClient";

// ==================== HEALTH RECORDS THUNKS ====================

export const addHealthRecord = createAsyncThunk(
    "health/add",
    async (data, thunkAPI) => {
        try {
            return await fetchClient("/health/add", {
                method: "POST",
                body: JSON.stringify(data),
            });
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const getMyRecords = createAsyncThunk(
    "health/getMyRecords",
    async (_, thunkAPI) => {
        try {
            return await fetchClient("/health/my-records");
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

export const getLatestRecord = createAsyncThunk(
    "health/getLatestRecord",
    async (_, thunkAPI) => {
        try {
            return await fetchClient("/health/latest");
        } catch (err) {
            return thunkAPI.rejectWithValue(err.message);
        }
    }
);

// ==================== HEALTH SLICE ====================

const healthSlice = createSlice({
    name: "health",
    initialState: {
        records: [],
        latestRecord: null,
        lastAddedRecord: null,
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
            // ADD HEALTH RECORD
            .addCase(addHealthRecord.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addHealthRecord.fulfilled, (state, action) => {
                state.loading = false;
                state.lastAddedRecord = action.payload;
            })
            .addCase(addHealthRecord.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // GET MY RECORDS
            .addCase(getMyRecords.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMyRecords.fulfilled, (state, action) => {
                state.loading = false;
                state.records = action.payload;
            })
            .addCase(getMyRecords.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // GET LATEST RECORD
            .addCase(getLatestRecord.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getLatestRecord.fulfilled, (state, action) => {
                state.loading = false;
                state.latestRecord = action.payload;
            })
            .addCase(getLatestRecord.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearError } = healthSlice.actions;
export default healthSlice.reducer;