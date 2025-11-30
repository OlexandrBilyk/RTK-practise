import { configureStore } from "@reduxjs/toolkit";
import { counterReducer } from "./counter/counterSlice";
import { themeReducer } from "./theme/themeSlice";
import { cartReducer } from "./cart/cartSlice";
import { languageReducer } from "./language/languageSlice";
import { addClickReducer } from "./click/clickSlice";
import { formReducer } from "./form/formSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        theme: themeReducer,
        cart: cartReducer,
        language: languageReducer,
        click: addClickReducer,
        form: formReducer,
    }
})