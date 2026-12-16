import { createSlice } from '@reduxjs/toolkit'

const loadCartFromStorage = () => {
    try {
        const saved = localStorage.getItem('garden_cart')
        return saved ? JSON.parse(saved) : []
    } catch {
        return []
    }
}

const saveCartToStorage = (items) => {
    localStorage.setItem('garden_cart', JSON.stringify(items))
}

const calculateTotals = (items) => {
    const totalCount = items.reduce((sum, item) => sum + item.count, 0)
    const totalPrice = items.reduce((sum, item) => {
        const actualPrice = item.discont_price ? item.discont_price : item.price
        return sum + actualPrice * item.count
    }, 0)
    return { totalCount, totalPrice }
}

const initialItems = loadCartFromStorage()
const initialTotals = calculateTotals(initialItems)

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: initialItems,
        totalCount: initialTotals.totalCount,
        totalPrice: initialTotals.totalPrice
    },
    reducers: {
        addToCart: (state, action) => {
            const existing = state.items.find((item) => item.id === action.payload.id)
            if (existing) {
                existing.count += action.payload.count || 1
            } else {
                state.items.push({ ...action.payload, count: action.payload.count || 1})
            }
            const totals = calculateTotals(state.items)
            state.totalCount = totals.totalCount
            state.totalPrice = totals.totalPrice
            saveCartToStorage(state.items)
        },
        incrementCount: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload)
            if (item) item.count += 1
            const totals = calculateTotals(state.items)
            state.totalCount = totals.totalCount
            state.totalPrice = totals.totalPrice
            saveCartToStorage(state.items)
        },
        decrementCount: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload)
            if (item) {
                if (item.count > 1) {
                    item.count -= 1
                } else {
                    state.items = state.items.filter((i) => i.id !== action.payload)
                }
            }
            const totals = calculateTotals(state.items)
            state.totalCount = totals.totalCount
            state.totalPrice = totals.totalPrice
            saveCartToStorage(state.items)
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter((i) => i.id !== action.payload)
            const totals = calculateTotals(state.items)
            state.totalCount = totals.totalCount
            state.totalPrice = totals.totalPrice
            saveCartToStorage(state.items)
        },
        clearCart: (state) => {
            state.items = []
            state.totalCount = 0
            state.totalPrice = 0
            localStorage.removeItem('garden_cart')
        }
    }
})

export const { addToCart, incrementCount, decrementCount, removeFromCart, clearCart} =
    cartSlice.actions
export default cartSlice.reducer