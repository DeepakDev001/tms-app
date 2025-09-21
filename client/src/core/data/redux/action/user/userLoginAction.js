import { createAsyncThunk } from "@reduxjs/toolkit";
import { base_url } from "../../../../../environment";
import { all_api_endpoit } from "../../../../../feture-module/api/all_api";

const api = all_api_endpoit;

// ======== Login User ========
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (loginData, { rejectWithValue }) => {
        try {
            const response = await fetch(`${base_url}${api.userLogin}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginData),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                //=== store token in localStorage
                localStorage.setItem("token", result.token);
                localStorage.setItem("user", JSON.stringify(result.user));
                return result;
            } else {
                return rejectWithValue(result.message || "Login failed");
            }
        } catch (err) {
            return rejectWithValue(err.message || "Unexpected error");
        }
    }
);

// ======== Logout User ========
export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return true;
});
