import { createSlice } from "@reduxjs/toolkit";
import { userRegistration, fetchUserList } from "../../action/user/userActions";

// ===================== Initial State ===================== //
const initialState = {
    userList: [],
    loading: false,
    error: null,
};

// ===================== Slice ===================== //
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        // ➤ Add user locally (new user to top of list)
        addUserLocal(state, action) {
            state.userList.unshift(action.payload);
        },

        // ➤ Update user locally
        updateUserLocal(state, action) {
            const updated = action.payload;
            state.userList = state.userList.map((usr) =>
                usr.userId === updated.userId ? updated : usr
            );
        },

        // ➤ Reset users
        resetUsers(state) {
            state.userList = [];
        },
    },

    // ===================== Extra Reducers ===================== //
    extraReducers: (builder) => {
        builder
            // ========== Register ==========
            .addCase(userRegistration.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(userRegistration.fulfilled, (state, action) => {
                state.loading = false;
                state.userList.unshift(action.payload);
            })
            
            .addCase(userRegistration.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // ========== Fetch Users ==========
            .addCase(fetchUserList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserList.fulfilled, (state, action) => {
                state.loading = false;
                state.userList = action.payload;
            })
            .addCase(fetchUserList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

// ===================== Export ===================== //
export const { addUserLocal, updateUserLocal, resetUsers } = userSlice.actions;
export default userSlice.reducer;
