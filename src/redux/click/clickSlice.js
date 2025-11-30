import { createSlice } from "@reduxjs/toolkit";

export const clickSlice = createSlice({
    name: 'clickSlice',
    initialState: {
        count: 0
    },
    reducers: {
        addClick: (state) => {
            state.count += 1
        }
    }
})

export const { addClick } = clickSlice.actions

export const addClickReducer = clickSlice.reducer