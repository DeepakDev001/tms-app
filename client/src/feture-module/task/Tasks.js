import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTaskList, saveTask, deleteTask, updateTaskStatus, updateTaskPriority } from "../../core/data/redux/action/task/taskActions";
import { fetchUserList } from "../../core/data/redux/action/user/userActions";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";
import { FaTrash, FaEdit } from "react-icons/fa";
import "../../style/Tasks.css";
import { all_routes } from "../router/all_routers";
import Swal from "sweetalert2";
import TaskModal from "../../core/modals/TaskModal";
import { getUserRole, getUserInfo } from "../../core/util/getAuthHeader";

const Tasks = () => {
    const routes = all_routes;
    const userRole = getUserRole();
    const currentUser = getUserInfo();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { taskList, loading, error, page, totalPages } = useSelector( state => state.taskModule );
    const { userList } = useSelector( state => state.userModule.user );

    const [ isOpen, setIsOpen ] = useState( false );
    const [ editData, setEditData ] = useState( null );
    const [ currentPage, setCurrentPage ] = useState( 1 );

    //===== Fetch tasks & user list
    useEffect( () => {
        dispatch( fetchTaskList( currentPage ) );
        if ( !userList || userList.length === 0 ) {
            dispatch( fetchUserList() );
        }
    }, [ dispatch, userList, currentPage ] );

    //====== Open modal for edit
    const handleEdit = ( task ) => {
        setEditData( task );
        setIsOpen( true );
    };

    //====== Submit handler for both create & edit
    const handleSubmit = ( formData ) => {
        dispatch( saveTask( formData ) )
            .unwrap()
            .then( () => {
                Swal.fire( "Success!", `Task ${ formData._id ? "updated" : "created" } successfully`, "success" );
            } )
            .catch( ( err ) => {
                Swal.fire( "Error!", err || "Failed to save task", "error" );
            } );

        setIsOpen( false );
        setEditData( null );
    };

    const handleDelete = ( taskId ) => {
        Swal.fire( {
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        } ).then( ( result ) => {
            if ( result.isConfirmed ) {
                dispatch( deleteTask( taskId ) )
                    .unwrap()
                    .then( ( res ) => Swal.fire( "Deleted!", res.message, "success" ) )
                    .catch( ( err ) => Swal.fire( "Error!", err || "Failed to delete task", "error" ) );
            }
        } );
    };

    const handlePageChange = ( pageNumber ) => {
        if ( pageNumber >= 1 && pageNumber <= totalPages ) setCurrentPage( pageNumber );
    };

    const goToDetails = ( taskId ) => {
        navigate( `${ routes.tasksDetails.replace( ":taskId", taskId ) }` );
    };

    //===== Mark task as completed or change status
    const handleStatusChange = ( task, newStatus ) => {
        dispatch( updateTaskStatus( { taskId: task._id, status: newStatus } ) )
            .unwrap()
            .then( () => Swal.fire( "Success!", "Task status updated", "success" ) )
            .catch( err => Swal.fire( "Error!", err || "Failed to update status", "error" ) );
    };
    //==== Mark task as change priority
    const handlePriorityChange = ( task, newPriority ) => {
        dispatch( updateTaskPriority( { taskId: task._id, priority: newPriority } ) )
            .unwrap()
            .then( () => Swal.fire( "Success!", "Task priority updated", "success" ) )
            .catch( err => Swal.fire( "Error!", err || "Failed to update priority", "error" ) );
    };

    //=========== jsx return
    return (
        <div className="tasks-container">
            <div className="tasks-header">
                <h3>Task Management</h3>

                <Button color="primary" onClick={ () => {
                    setEditData( null ); 
                    setIsOpen( true );
                } }>
                    + New Task
                </Button>
            </div>

            {/*======== Task Modal =======*/ }
            <TaskModal
                isOpen={ isOpen }
                setIsOpen={ setIsOpen }
                handleSubmit={ handleSubmit }
                editData={ editData }
                userList={ userList }
                currentUser={ currentUser }
            />

            { loading && <p className="text-blue">Loading tasks...</p> }
            { error && <p className="text-red">{ error }</p> }

            { taskList.length > 0 && !loading && (
                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Title</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Priority</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            { taskList.map( ( task, index ) => (
                                <tr key={ task._id }>
                                    <td>{ index + 1 + ( page - 1 ) * 10 }</td>
                                    <td
                                        style={ { cursor: "pointer", color: "blue" } }
                                        onClick={ () => goToDetails( task._id ) }
                                    >
                                        { task.title }
                                    </td>
                                    <td>{ new Date( task.dueDate ).toLocaleDateString() }</td>
                                    <td>
                                        <select
                                            className={ `status-${ task.status }` }
                                            value={ task.status }
                                            onChange={ ( e ) => handleStatusChange( task, e.target.value ) }
                                            style={ { padding: "2px 6px", borderRadius: "4px" } }
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                    </td>
                                    <td>
                                        { userRole === "User" ? (
                                            <span className={ `priority-badge priority-${ task.priority }` }>
                                                { task.priority.toUpperCase() }
                                            </span>
                                        ) : (
                                            <select
                                                className={ `priority-${ task.priority }` }
                                                value={ task.priority }
                                                onChange={ ( e ) => handlePriorityChange( task, e.target.value ) }
                                                style={ { padding: "2px 6px", borderRadius: "4px" } }
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                            </select>
                                        ) }
                                    </td>
                                    <td>
                                        { task.status !== "completed" && (
                                            <>
                                                { ( userRole === "Admin" || task.createdBy._id === currentUser._id || task.assignedTo?._id === currentUser._id ) && (
                                                    <FaEdit
                                                        style={ { cursor: "pointer", marginRight: "10px" } }
                                                        onClick={ () => handleEdit( task ) }
                                                    />
                                                ) }
                                                { ( userRole === "Admin" || task.createdBy._id === currentUser._id ) && (
                                                    <FaTrash
                                                        style={ { cursor: "pointer", color: "red", marginRight: "10px" } }
                                                        onClick={ () => handleDelete( task._id ) }
                                                    />
                                                ) }
                                            </>
                                        ) }
                                    </td>

                                </tr>
                            ) ) }
                        </tbody>
                    </table>

                    {/* Pagination */ }
                    <div className="pagination">
                        <Button onClick={ () => handlePageChange( currentPage - 1 ) } disabled={ currentPage === 1 }>Prev</Button>
                        { [ ...Array( totalPages ) ].map( ( _, i ) => (
                            <Button
                                key={ i + 1 }
                                onClick={ () => handlePageChange( i + 1 ) }
                                color={ currentPage === i + 1 ? "primary" : "secondary" }
                            >
                                { i + 1 }
                            </Button>
                        ) ) }
                        <Button onClick={ () => handlePageChange( currentPage + 1 ) } disabled={ currentPage === totalPages }>Next</Button>
                    </div>
                </div>
            ) }

            { taskList.length === 0 && !loading && <p className="no-tasks">No tasks found</p> }
        </div>
    );
};

export default Tasks;




