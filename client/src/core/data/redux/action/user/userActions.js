import { createAsyncThunk } from "@reduxjs/toolkit";
import { base_url } from "../../../../../environment";
import { all_api_endpoit } from "../../../../../feture-module/api/all_api";
import { getAuthHeader } from "../../../../util/getAuthHeader";

const api = all_api_endpoit;

// ========== User Registration ==========
export const userRegistration = createAsyncThunk(
    "user/registerUser",
    async ( userData, { rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.userReg }`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify( userData ),
            } );

            const result = await response.json();

            if ( response.ok ) {
                return result.data;
            } else {
                return rejectWithValue( result.message || "Failed to register user" );
            }
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);

// ========== Fetch All Users ==========
export const fetchUserList = createAsyncThunk(
    "user/fetchUsers",
    async ( _, { rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.userList }`, {
                method: "GET",
                headers: getAuthHeader(),
            } );

            const result = await response.json();

            if ( response.ok ) {
                return result.data;
            } else {
                return rejectWithValue( result.message || "Failed to fetch users" );
            }
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);
