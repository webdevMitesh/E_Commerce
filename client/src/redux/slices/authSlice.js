import { createSlice } from "@reduxjs/toolkit";

// ✅ Load from localStorage (optional enhancement)
const storedUser = localStorage.getItem("user");

const initialState = {
    user: storedUser ? JSON.parse(storedUser) : null,
    token: localStorage.getItem("token") || null,
    loading: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // Login success
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;

            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("user", JSON.stringify(action.payload.user));
        },

        // Set user (used in App.js after /profile)
        setUser: (state, action) => {
            state.user = action.payload;

            localStorage.setItem("user", JSON.stringify(action.payload));
        },

        // Logout
        logout: (state) => {
            state.user = null;
            state.token = null;

            localStorage.removeItem("token");
            localStorage.removeItem("user");
        },

        // Optional loading state
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
});

export const { loginSuccess, logout, setUser, setLoading } = authSlice.actions;

export default authSlice.reducer;