import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async Thunk to Fetch Products by collection and optiona Filters
export const fetchProductsByFilters = createAsyncThunk("product/fetchByFilters", async (
    {
        collection,
        category,
        gender,
        color,
        size,
        material,
        brand,
        minPrice,
        maxPrice,
        search,
        sortBy,
        limit,
    }) => {
    const query = new URLSearchParams();
    if (collection) query.append("collection", collection)
    if (category) query.append("category", category)
    if (gender) query.append("gender", gender)
    if (color) query.append("color", color)
    if (size) query.append("size", size)
    if (material) query.append("material", material)
    if (minPrice) query.append("minPrice", minPrice)
    if (maxPrice) query.append("maxPrice", maxPrice)
    if (search) query.append("search", search)
    if (sortBy) query.append("sortBy", sortBy)
    if (brand) query.append("brand", brand)
    if (limit) query.append("limit", limit)
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products?${query.toString()}`);
    return response.data;
}
);

//Async thunk to fetch a single product by ID
export const fetchProductsByDetails = createAsyncThunk(
    "product/fetchProductDetails",
    async (id) => {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/${id}`);
        return response.data;
    }
)

//Async thunk to update products
export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async ({ id, productData }) => {
        const response = await axios.put(
            `${import.meta.env.VITE_BACKEND_URL}/api/products/${id}`,
            productData,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("userToken")}`
                }
            }
        );
        return response.data
    }
);

export const fetchSimilarProducts = createAsyncThunk(
    "product/fetchSimilarProducts",
    async ({ id }) => {
        const response = await axios.get(
            `${import.meta.env.VITE_BACKEND_URL}/api/products/similar/${id}`
        );
        return response.data
    }
)

const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        selectedProduct: null, //Store the details in the single product
        similarProducts: [],
        loading: false,
        error: null,
        filters: {
            category: "",
            size: "",
            color: "",
            gender: "",
            brand: "",
            minPrice: "",
            maxPrice: "",
            sortBy: "",
            search: "",
            material: "",
            collection: "All",
        }
    },
    reducers: {
        setFilters: (state, action) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        clearFilters: (state) => {
            state.filters = {
                category: "",
                size: "",
                color: "",
                gender: "",
                brand: "",
                minPrice: "",
                maxPrice: "",
                sortBy: "",
                search: "",
                material: "",
                collection: "",
            };
        },
    },

    extraReducers: (builder) => {
        builder
            // Handle fetching single products details
            .addCase(fetchProductsByFilters.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductsByFilters.fulfilled, (state, action) => {
                state.loading = false;
                state.products = Array.isArray(action.payload) ? action.payload : []
            })
            .addCase(fetchProductsByFilters.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            //Handle fetching products with filter
            .addCase(fetchProductsByDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProductsByDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedProduct = action.payload
            })
            .addCase(fetchProductsByDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            //Handle updating products
            .addCase(updateProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.updateProduct = action.payload;
                const index = state.products.findIndex(
                    (product) => product._id === action.payload._id  //updateProduct._id 
                );
                if (index !== -1) {
                    state.products[index] = updateProduct;
                }
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            // Handle fetchSimilarProducts
            .addCase(fetchSimilarProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.similarProducts = action.payload
            })
            .addCase(fetchSimilarProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
});

export const { setFilters, clearFilters } = productSlice.actions;
export default productSlice.reducer;
export { productSlice };



