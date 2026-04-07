import API from "./api";

// Login
export const loginUser = async (data) => {
    try {
        const res = await API.post("/auth/login", data);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Login failed";
    }
};

// Register
export const registerUser = async (data) => {
    try {
        const res = await API.post("/auth/register", data);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Registration failed";
    }
};

// Get profile
export const getProfile = async () => {
    try {
        const res = await API.get("/auth/profile");
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Failed to fetch profile";
    }
};

// Update profile
export const updateProfile = async (data) => {
    try {
        const res = await API.put("/auth/profile", data);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Update failed";
    }
};