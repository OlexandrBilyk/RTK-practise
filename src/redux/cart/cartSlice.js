import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name: 'cartSlice',
    initialState: {
        items: []
    },
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload)
        },
        removeItem: (state, action) => {
            const new_items = state.items.filter((el) => el !== action.payload)
            state.items = new_items
        },
        clearCart: (state) => {
            state.items = []
        }


    }
})

export const { addItem, removeItem, clearCart } = cartSlice.actions

export const cartReducer = cartSlice.reducer