
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: []
};

const cartSlice = createSlice({
    name: "cart",
    initialState,

    reducers: {

        // Store cart products
        setCart: (state, action) => {
            state.items = action.payload;
        },

        // Clear cart
        clearCart: (state) => {
            state.items = [];
        }

    }
});

export const { setCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
