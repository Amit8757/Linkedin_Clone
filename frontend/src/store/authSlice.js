import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

export const signup = createAsyncThunk("auth/signup", async (data, thunkAPI) => {
    try {
        const res = await axiosInstance.post("/auth/signup", data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Something went wrong";
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const login = createAsyncThunk("auth/login", async (data, thunkAPI) => {
    try {
        const res = await axiosInstance.post("/auth/login", data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Something went wrong";
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
    try {
        await axiosInstance.post("/auth/logout");
        return null;
    } catch (error) {
        const message = error.response?.data?.message || "Something went wrong";
        toast.error(message);
        return thunkAPI.rejectWithValue(message);
    }
});

export const checkAuth = createAsyncThunk("auth/checkAuth", async (_, thunkAPI) => {
    try {
        const res = await axiosInstance.get("/auth/me");
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(null);
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        isCheckingAuth: true,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Signup
            .addCase(signup.pending, (state) => {
                state.loading = true;
            })
            .addCase(signup.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                toast.success("Account created successfully");
            })
            .addCase(signup.rejected, (state) => {
                state.loading = false;
            })
            // Login
            .addCase(login.pending, (state) => {
                state.loading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                toast.success("Logged in successfully");
            })
            .addCase(login.rejected, (state) => {
                state.loading = false;
            })
            // Logout
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                toast.success("Logged out successfully");
            })
            // Check Auth
            .addCase(checkAuth.pending, (state) => {
                state.isCheckingAuth = true;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isCheckingAuth = false;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.user = null;
                state.isCheckingAuth = false;
            });
    },
});

export default authSlice.reducer;
