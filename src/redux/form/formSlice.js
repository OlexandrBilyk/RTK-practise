import { createSlice } from "@reduxjs/toolkit";

export const formSlice = createSlice({
    name: 'formSlice',
    initialState: {
        name: ''
    },
    reducers: {
        setName: (state, action) => {
            state.name = action.payload
        }
    }
})

export const { setName } = formSlice.actions
export const formReducer = formSlice.reducer