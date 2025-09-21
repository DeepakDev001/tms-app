import { createAsyncThunk } from "@reduxjs/toolkit";
import { base_url } from "../../../../../environment";
import { all_api_endpoit } from "../../../../../feture-module/api/all_api";
import { getAuthHeader } from "../../../../util/getAuthHeader";
import { addTaskLocal, updateTaskLocal, removeTaskLocal } from "../../slices/task/taskSlice";

const api = all_api_endpoit;

// ========== Save Task (Create or Edit) ==========
export const saveTask = createAsyncThunk(
    "task/saveTask",
    async ( taskData, { dispatch, rejectWithValue, getState } ) => {
        try {
            const isEdit = !!taskData._id;
            const url = isEdit ? `${ base_url }${ api.editTask }${ taskData._id }` : `${ base_url }${ api.createTask }`;
            const method = isEdit ? "PUT" : "POST";

            const response = await fetch( url, {
                method,
                headers: { "Content-Type": "application/json", ...getAuthHeader() },
                body: JSON.stringify( taskData ),
            } );

            const result = await response.json();

            if ( !response.ok ) return rejectWithValue( result.message || "Failed to save task" );

            // Resolve assignedTo and createdBy names from local store
            const state = getState();
            const userList = state.userModule.user.userList || [];

            const assignedUser = userList.find( u => u._id === result.data.assignedTo );
            const createdUser = userList.find( u => u._id === result.data.createdBy );

            const taskWithUsers = {
                ...result.data,
                assignedTo: assignedUser ? { _id: assignedUser._id, name: assignedUser.name } : null,
                createdBy: createdUser ? { _id: createdUser._id, name: createdUser.name } : null,
                isEdit,
            };

            // Update local state
            if ( isEdit ) dispatch( updateTaskLocal( taskWithUsers ) );
            else dispatch( addTaskLocal( taskWithUsers ) );

            return taskWithUsers;

        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);

// ========== Fetch All Tasks ==========
export const fetchTaskList = createAsyncThunk(
    "task/fetchTasks",
    async ( page = 1, { rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.taskList }?page=${ page }&limit=10`, {
                method: "GET",
                headers: getAuthHeader(),
            } );

            const result = await response.json();

            if ( !response.ok ) return rejectWithValue( result.message || "Failed to fetch tasks" );

            return { taskList: result.data, page: result.page, totalPages: result.totalPages };
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);

// ========== Fetch Task by ID ==========
export const fetchTaskById = createAsyncThunk(
    "task/fetchTaskById",
    async ( taskId, { rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.testListgetById }${ taskId }`, {
                method: "GET",
                headers: getAuthHeader(),
            } );
            const result = await response.json();
            if ( !response.ok ) return rejectWithValue( result.message || "Failed to fetch task" );
            return result.data;
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);


// ========== Delete Task ==========
export const deleteTask = createAsyncThunk(
    "task/deleteTask",
    async ( taskId, { dispatch, rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.deleteTask }${ taskId }`, {
                method: "DELETE",
                headers: getAuthHeader(),
            } );

            const result = await response.json();

            if ( !response.ok ) return rejectWithValue( result.message || "Failed to delete task" );

            dispatch( removeTaskLocal( taskId ) );
            return { taskId, message: result.message || "Task deleted successfully" };

        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);


// ========== Update Task Status ==========
export const updateTaskStatus = createAsyncThunk(
    "task/updateTaskStatus",
    async ( { taskId, status }, { dispatch, rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.taskUpdateStatus }${ taskId }`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json", ...getAuthHeader() },
                body: JSON.stringify( { status } ),
            } );

            const result = await response.json();
            if ( !response.ok ) return rejectWithValue( result.message || "Failed to update status" );

            dispatch( updateTaskLocal( result.data ) );

            return result.data;
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);


// ========== Update Task Priority ==========
export const updateTaskPriority = createAsyncThunk(
    "task/updateTaskPriority",
    async ( { taskId, priority }, { dispatch, rejectWithValue } ) => {
        try {
            const response = await fetch( `${ base_url }${ api.taskPriority }${ taskId }`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json", ...getAuthHeader() },
                body: JSON.stringify( { priority } ),
            } );

            const result = await response.json();
            if ( !response.ok ) return rejectWithValue( result.message || "Failed to update priority" );

            dispatch( updateTaskLocal( result.data ) );

            return result.data;
        } catch ( err ) {
            return rejectWithValue( err.message || "Unexpected error" );
        }
    }
);
