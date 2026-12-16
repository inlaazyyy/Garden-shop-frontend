import { configureStore } from '@reduxjs/toolkit'
import categoriesReducer from './slices/categoriesSlice'
import productReducer from './slices/productsSlice'
import cartReducer from './slices/cartSlice'

export const store = configureStore({
    reducer: {
        categories: categoriesReducer,
        products: productReducer,
        cart: cartReducer
    }
})