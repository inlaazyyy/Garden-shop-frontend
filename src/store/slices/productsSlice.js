import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { BASE_URL } from './categoriesSlice'

export const fetchAllProducts = createAsyncThunk(
    'products/fetchAllProducts',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(`${BASE_URL}/products/all`)
            if (!response.ok) throw new Error('Error loading products')
            return await response.json()
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchProductsByCategory = createAsyncThunk(
    'products/fetchProductsByCategory',
    async (id, { rejectWithValue }) => {
        try {
            const response = await fetch(`${BASE_URL}/categories/${id}`)
            if (!response.ok) throw new Error('Category is not defined')
            return await response.json()
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

export const fetchSingleProduct = createAsyncThunk(
    'products/fetchSingleProduct',
    async (id, { rejectWithValue }) => {
        try {
            const response = await fetch(`${BASE_URL}/products/${id}`)
            if (!response.ok) throw new Error('Product is not found')
            const data = await response.json()
            return Array.isArray(data) ? data[0] : data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        list: [],
        categoryTitle: '',
        currentProduct: null,
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

        .addCase(fetchAllProducts.pending, (state) => {
            state.status = 'loading'
            state.error = null
        })
        .addCase(fetchAllProducts.fulfilled, (state, action) => {
            state.status = 'succeeded'
            state.list = action.payload
            state.categoryTitle = 'All products'
        })
        .addCase(fetchAllProducts.rejected, (state, action) =>{
            state.status = 'failed'
            state.error = action.payload
        })
        .addCase(fetchProductsByCategory.pending, (state) => {
            state.status = 'loading'
            state.error = null
        })
        .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
            state.status = 'succeeded'
            state.list = action.payload.data || []
            state.categoryTitle = action.payload.category?.title || 'Category'
        })
        .addCase(fetchProductsByCategory.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.payload
        })
        .addCase(fetchSingleProduct.pending, (state) => {
            state.status = 'loading'
            state.error = null
            state.currentProduct = null
        })
        .addCase(fetchSingleProduct.fulfilled, (state, action) => {
            state.status = 'succeeded'
            state.currentProduct = action.payload
        })
        .addCase(fetchSingleProduct.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.payload
        })
    }
})

export default productsSlice.reducer