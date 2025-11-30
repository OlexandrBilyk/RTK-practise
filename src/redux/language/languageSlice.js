import { createSlice } from "@reduxjs/toolkit";

export const languageSlice = createSlice({
    name: 'languageSlice',
    initialState: {
        language: 'ua'
    },
    reducers: {
        togglelanguage: (state) => {
            if (state.language === 'ua') {
                state.language = 'en'
            } else {
                state.language = 'ua'
            }
        }
    }
})

export const { togglelanguage } = languageSlice.actions

export const languageReducer = languageSlice.reducer