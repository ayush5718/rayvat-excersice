import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    categories: [],
    selectedCategory: "all",
    loading: false,
    error: null,
    skip: 0,
    limit: 10,
    total: 0,
};

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts: (state, action) => {
            state.items = action.payload.products;
            state.total = action.payload.total;
        },
        setCategories: (state, action) => {
            state.categories = action.payload;
        },
        setCategory: (state, action) => {
            state.selectedCategory = action.payload;
            state.skip = 0;
        },
        setPagination: (state, action) => {
            state.skip = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
});

export const {
    setProducts,
    setCategories,
    setCategory,
    setPagination,
    setLoading,
    setError
} = productSlice.actions;

export default productSlice.reducer;
