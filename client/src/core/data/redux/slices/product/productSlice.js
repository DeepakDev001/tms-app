import { createSlice } from "@reduxjs/toolkit";
import { fetchProductList, fetchProductById } from "../../action/product/productActions";

const initialState = {
    productList: [],
    loading: false,
    error: null,
    page: 1,
    totalPages: 1,
};

const productSlice = createSlice( {
    name: "product",
    initialState,
    reducers: {
        addProductLocal( state, action ) {
            state.productList.unshift( action.payload );
        },
        updateProductLocal( state, action ) {
            const updated = action.payload;
            state.productList = state.productList.map( p =>
                p._id === updated._id ? updated : p
            );
        },
        removeProductLocal( state, action ) {
            state.productList = state.productList.filter( p => p._id !== action.payload );
        },
        resetProducts( state ) {
            state.productList = [];
        },
    },
    extraReducers: builder => {
        builder
            // Fetch List
            .addCase( fetchProductList.pending, state => {
                state.loading = true;
                state.error = null;
            } )
            .addCase( fetchProductList.fulfilled, ( state, action ) => {
                state.loading = false;
                state.productList = action.payload.productList;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            } )
            .addCase( fetchProductList.rejected, ( state, action ) => {
                state.loading = false;
                state.error = action.payload;
            } )

            // Fetch Single
            .addCase( fetchProductById.pending, state => {
                state.loading = true;
                state.error = null;
            } )
            .addCase( fetchProductById.fulfilled, ( state, action ) => {
                state.loading = false;
                const idx = state.productList.findIndex( p => p._id === action.payload._id );
                if ( idx >= 0 ) state.productList[ idx ] = action.payload;
                else state.productList.push( action.payload );
            } )
            .addCase( fetchProductById.rejected, ( state, action ) => {
                state.loading = false;
                state.error = action.payload;
            } );
    },
} );

export const { addProductLocal, updateProductLocal, removeProductLocal, resetProducts } =
    productSlice.actions;

export default productSlice.reducer;
