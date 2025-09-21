//=== src/redux/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";

import userReducer from "./slices/user/userSlice";
import authReducer from "./slices/user/userLoginSlice";
import taskReducer from "./slices/task/taskSlice";

// ====== User Module Reducer (grouping same as other modules)
const userModuleReducer = combineReducers( {
    user: userReducer,
    auth: authReducer,
} );

const store = configureStore( {
    reducer: {
        userModule: userModuleReducer,
        taskModule: taskReducer,
    },
} );

// ====== Custom hook for dispatch
export const useAppDispatch = () => useDispatch();
export default store;
