import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

/* FETCH ALL PRODUCTS  */
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            const res = await API.get("/products");
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Fetch failed"
            );
        }
    }
);

/* FETCH SINGLE PRODUCT  */
export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (id, { rejectWithValue }) => {
        try {
            const res = await API.get(`/products/${id}`);
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to load product"
            );
        }
    }
);

/* DELETE PRODUCT  */
export const deleteProduct = createAsyncThunk(
    "products/deleteProduct",
    async (id, { rejectWithValue }) => {
        try {
            await API.delete(`/products/${id}`);
            return id;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Delete failed"
            );
        }
    }
);

/*  INITIAL STATE */
const initialState = {
    products: [],
    currentProduct: null,

    loading: false,
    singleLoading: false,
    deleteLoading: false,

    error: null,
};

/*  SLICE */
const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        clearCurrentProduct: (state) => {
            state.currentProduct = null;
        },
    },
    extraReducers: (builder) => {
        builder

            /*  FETCH ALL */
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            /*  FETCH ONE */
            .addCase(fetchProductById.pending, (state) => {
                state.singleLoading = true;
                state.error = null;
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.singleLoading = false;
                state.currentProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.singleLoading = false;
                state.error = action.payload;
            })

            /*  DELETE */
            .addCase(deleteProduct.pending, (state) => {
                state.deleteLoading = true;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.deleteLoading = false;

                // remove from list
                state.products = state.products.filter(
                    (p) => p._id !== action.payload
                );
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.deleteLoading = false;
                state.error = action.payload;
            });
    },
});

/*  EXPORTS  */
export const { clearCurrentProduct } = productSlice.actions;

/*  SELECTORS  */
export const selectProducts = (state) => state.products.products;
export const selectCurrentProduct = (state) => state.products.currentProduct;

export const selectLoading = (state) => state.products.loading;
export const selectSingleLoading = (state) => state.products.singleLoading;
export const selectDeleteLoading = (state) => state.products.deleteLoading;

export const selectError = (state) => state.products.error;

export default productSlice.reducer;