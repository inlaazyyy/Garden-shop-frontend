import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const BASE_URL = 'http://localhost:3333'
export const fetchCategories = createAsyncThunk(
    'categories/fetchCategories',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(`${BASE_URL}/categories/all`)
            if (!response.ok) throw new Error('Error loading categories')
            return await response.json()
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const categoriesSlice = createSlice({
    name: 'categories',
    initialState: {
        list: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.list = action.payload
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.payload
            })
    }
})

export default categoriesSlice.reducer