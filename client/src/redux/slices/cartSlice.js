import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    count: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setCart: (state, action) => {
            const items = Array.isArray(action.payload)
                ? action.payload
                : [];

            state.items = items;

            state.count = items.reduce(
                (acc, item) => acc + (item.quantity || 1),
                0
            );
        },

        // ADD THIS (MISSING FUNCTION)
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;

            const item = state.items.find(
                (i) => i.product?._id === id
            );

            if (item) {
                item.quantity = quantity;
            }

            // update total count
            state.count = state.items.reduce(
                (acc, item) => acc + (item.quantity || 1),
                0
            );
        },

        removeFromCart: (state, action) => {
            const id = action.payload;

            state.items = state.items.filter(
                (i) => i.product?._id !== id
            );

            state.count = state.items.reduce(
                (acc, item) => acc + (item.quantity || 1),
                0
            );
        },

        clearCart: (state) => {
            state.items = [];
            state.count = 0;
        },
    },
});

export const {
    setCart,
    updateQuantity,
    removeFromCart,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;