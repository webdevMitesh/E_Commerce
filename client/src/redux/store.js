import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slices/authSlice";
import cartReducer from "../redux/slices/cartSlice";
import productReducer from "../redux/slices/productSlice";

// Load cart safely
const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem("cart");
        return data
            ? JSON.parse(data)
            : { items: [], count: 0 };
    } catch {
        return { items: [], count: 0 };
    }
};

const store = configureStore({
    reducer: {
        auth: authReducer,
        cart: cartReducer,
        products: productReducer,
    },
    preloadedState: {
        cart: loadFromLocalStorage(),
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
    devTools: process.env.NODE_ENV !== "production",
});

// Save cart
store.subscribe(() => {
    try {
        localStorage.setItem(
            "cart",
            JSON.stringify(store.getState().cart)
        );
    } catch { }
});

export default store;