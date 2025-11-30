import { createSlice } from "@reduxjs/toolkit";

export const themeSlice = createSlice({
    name: 'themeSlice',
    initialState: {
        theme: 'light'
    },
    reducers: {
        toggleTheme: (state) => {
            if (state.theme === 'light') {
                state.theme = 'dark'
            } else {
                state.theme = 'light'
            }
        }
    }
})

export const { toggleTheme } = themeSlice.actions

export const themeReducer = themeSlice.reducer