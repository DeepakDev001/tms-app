import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchTaskById } from "../../core/data/redux/action/task/taskActions";
import { Button } from "reactstrap";
import "../../style/TaskDetails.css";

const TaskDetails = () => {
    const { taskId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { taskList } = useSelector( state => state.taskModule );
    const [ task, setTask ] = useState( null );

    useEffect( () => {
        if ( !taskList || taskList.length === 0 ) {
            dispatch( fetchTaskById( taskId ) );
        } else {
            const found = taskList.find( t => t._id === taskId );
            if ( found ) setTask( found );
            else dispatch( fetchTaskById( taskId ) );
        }
    }, [ dispatch, taskList, taskId ] );

    if ( !task ) return <p className="loading-text">Loading task details...</p>;

    const getStatusClass = ( status ) => {
        return status === "completed" ? "status-completed" : "status-pending";
    };

    return (
        <div className="task-details-container">
            <h2 className="task-title">{ task.title }</h2>
            <div className="task-info">
                <p><strong>Description:</strong> { task.description }</p>
                <p><strong>Due Date:</strong> { new Date( task.dueDate ).toLocaleDateString() }</p>
                <p>
                    <strong>Status:</strong>
                    <span className={ `status-badge ${ getStatusClass( task.status ) }` }>
                        { task.status.toUpperCase() }
                    </span>
                </p>
                <p>
                    <strong>Priority:</strong>
                    <span className={ `priority-badge priority-${ task.priority }` }>
                        { task.priority.toUpperCase() }
                    </span>
                </p>
                <p><strong>Assigned To:</strong> { task.assignedTo?.name || "—" }</p>
                <p><strong>Created By:</strong> { task.createdBy?.name || "—" }</p>
            </div>
            <Button color="secondary" onClick={ () => navigate( -1 ) }>Back</Button>
        </div>

    );
};

export default TaskDetails;
