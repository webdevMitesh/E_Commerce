import axios from "axios";

// Base URL (Production + Local fallback)
const BASE_URL =
    process.env.REACT_APP_API_URL || "https://ecommerce-backend.onrender.com/api";

// Create Axios instance
const API = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

// ================= REQUEST INTERCEPTOR =================
// Attach token to every request
API.interceptors.request.use(
    (config) => {
        try {
            const token = localStorage.getItem("token");

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (err) {
            console.error("Token read error:", err);
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ================= RESPONSE INTERCEPTOR =================
// Handle global errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        // 🔒 Unauthorized → logout user
        if (status === 401) {
            console.warn("Session expired. Logging out...");

            try {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
            } catch (err) {
                console.error("LocalStorage error:", err);
            }

            window.location.replace("/auth");
        }

        // ❗ Handle server error
        if (status === 500) {
            console.error("Server error occurred");
        }

        return Promise.reject(error);
    }
);

export default API;