import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: [],
};

const cartSlice = createSlice( {
    name: "productCart",
    initialState,
    reducers: {
        addToCart( state, action ) {
            const existing = state.cartItems.find( item => item._id === action.payload._id );
            if ( existing ) existing.qty += 1;
            else state.cartItems.push( { ...action.payload, qty: 1 } );
        },
        removeFromCart( state, action ) {
            state.cartItems = state.cartItems.filter( item => item._id !== action.payload );
        },
        clearCart( state ) {
            state.cartItems = [];
        },
    },
} );

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
