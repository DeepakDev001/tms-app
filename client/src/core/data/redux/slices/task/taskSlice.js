import { createSlice } from "@reduxjs/toolkit";
import { fetchTaskById, fetchTaskList, updateTaskPriority, updateTaskStatus } from "../../action/task/taskActions";

// ===================== Initial State =====================
const initialState = {
    taskList: [],
    loading: false,
    error: null,
    page: 1,
    totalPages: 1,
};

// ===================== Slice =====================
const taskSlice = createSlice( {
    name: "task",
    initialState,
    reducers: {
        // ➤ Add task locally
        addTaskLocal( state, action ) {
            state.taskList.unshift( action.payload );
        },

        // ➤ Update task locally
        updateTaskLocal( state, action ) {
            const updated = action.payload;
            state.taskList = state.taskList.map( tsk =>
                tsk._id === updated._id ? updated : tsk
            );
        },

        // ➤ Remove task locally
        removeTaskLocal( state, action ) {
            state.taskList = state.taskList.filter( tsk => tsk._id !== action.payload );
        },

        // ➤ Reset tasks
        resetTasks( state ) {
            state.taskList = [];
        },
    },

    // ===================== Extra Reducers =====================
    extraReducers: builder => {
        builder
            //=== Fetch Tasks
            .addCase( fetchTaskList.pending, state => {
                state.loading = true;
                state.error = null;
            } )
            .addCase( fetchTaskList.fulfilled, ( state, action ) => {
                state.loading = false;
                state.taskList = action.payload.taskList;
                state.page = action.payload.page;
                state.totalPages = action.payload.totalPages;
            } )
            .addCase( fetchTaskList.rejected, ( state, action ) => {
                state.loading = false;
                state.error = action.payload;
            } )

            //=== fetch single task
            .addCase( fetchTaskById.pending, state => { state.loading = true; state.error = null; } )
            .addCase( fetchTaskById.fulfilled, ( state, action ) => {
                state.loading = false;
                const idx = state.taskList.findIndex( t => t._id === action.payload._id );
                if ( idx >= 0 ) state.taskList[ idx ] = action.payload;
                else state.taskList.push( action.payload );
            } )
            .addCase( fetchTaskById.rejected, ( state, action ) => { state.loading = false; state.error = action.payload; } )

            //==== Update Task Status
            .addCase( updateTaskStatus.pending, state => { state.loading = true; state.error = null; } )
            .addCase( updateTaskStatus.fulfilled, ( state, action ) => {
                state.loading = false;
                state.taskList = state.taskList.map( tsk =>
                    tsk._id === action.payload._id ? action.payload : tsk
                );
            } )
            .addCase( updateTaskStatus.rejected, ( state, action ) => { state.loading = false; state.error = action.payload; } )

            //==== Update Task Priority
            .addCase( updateTaskPriority.pending, state => { state.loading = true; state.error = null; } )
            .addCase( updateTaskPriority.fulfilled, ( state, action ) => {
                state.loading = false;
                state.taskList = state.taskList.map( tsk =>
                    tsk._id === action.payload._id ? action.payload : tsk
                );
            } )
            .addCase( updateTaskPriority.rejected, ( state, action ) => { state.loading = false; state.error = action.payload; } );

    },
} );

export const { addTaskLocal, updateTaskLocal, removeTaskLocal, resetTasks } = taskSlice.actions;
export default taskSlice.reducer;
