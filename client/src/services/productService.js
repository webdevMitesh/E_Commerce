import API from "./api";

// Get all products (with filters)
export const getProducts = async (params = {}) => {
    try {
        const res = await API.get("/products", { params });
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Failed to fetch products";
    }
};

// Get single product
export const getProductById = async (id) => {
    try {
        const res = await API.get(`/products/${id}`);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Failed to fetch product";
    }
};

// Add product (admin)
export const addProduct = async (data) => {
    try {
        const res = await API.post("/products", data);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Add product failed";
    }
};

// Update product
export const updateProduct = async (id, data) => {
    try {
        const res = await API.put(`/products/${id}`, data);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Update failed";
    }
};

// Delete product
export const deleteProduct = async (id) => {
    try {
        const res = await API.delete(`/products/${id}`);
        return res.data;
    } catch (err) {
        throw err.response?.data?.message || "Delete failed";
    }
};