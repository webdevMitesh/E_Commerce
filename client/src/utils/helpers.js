// 💰 Format price (INR)
export const formatPrice = (price = 0) => {
    const value = Number(price) || 0;
    return `₹ ${value.toLocaleString("en-IN")}`;
};

// Get token safely
export const getToken = () => {
    try {
        return localStorage.getItem("token");
    } catch {
        return null;
    }
};

// Calculate cart total
export const calculateTotal = (cartItems = []) => {
    if (!Array.isArray(cartItems)) return 0;

    return cartItems.reduce((acc, item) => {
        const price = item?.product?.price || 0;
        const qty = item?.quantity || 1;
        return acc + price * qty;
    }, 0);
};

// Truncate long text
export const truncateText = (text = "", maxLength = 50) => {
    if (!text) return "";

    return text.length > maxLength
        ? `${text.substring(0, maxLength)}...`
        : text;
};

// Format date
export const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

// Format date + time
export const formatDateTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
    });
};

// Capitalize first letter
export const capitalize = (text = "") => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
};

// Debounce function
export const debounce = (fn, delay = 300) => {
    let timer;

    return (...args) => {
        if (timer) clearTimeout(timer);

        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
};