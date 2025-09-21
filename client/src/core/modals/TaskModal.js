


import React, { useEffect, useState } from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, Input, Form, FormGroup, Label } from "reactstrap";

const TaskModal = ( { isOpen, setIsOpen, handleSubmit, editData, userList, currentUser } ) => {
    const [ form, setForm ] = useState( {
        _id: null,
        title: "",
        description: "",
        dueDate: "",
        priority: "medium",
        assignedTo: "",
        status: "pending",
    } );

    // Check if user can edit this task
    const canEditTask = () => {
        if ( !editData ) return true;
        const assignedToId = editData.assignedTo?._id || editData.assignedTo || null;
        return (
            currentUser.role === "Admin" ||
            editData.createdBy === currentUser._id ||
            assignedToId === currentUser._id
        );
    };

    const editAllowed = canEditTask();

    useEffect( () => {
        if ( editData ) {
            setForm( {
                _id: editData._id || null,
                title: editData.title || "",
                description: editData.description || "",
                dueDate: editData.dueDate ? new Date( editData.dueDate ).toISOString().split( "T" )[ 0 ] : "",
                priority: editData.priority || "medium",
                assignedTo: editData.assignedTo?._id || editData.assignedTo || "",
                status: editData.status || "pending",
            } );
        } else {
            setForm( {
                _id: null,
                title: "",
                description: "",
                dueDate: "",
                priority: "medium",
                assignedTo: currentUser.role === "Admin" ? "" : currentUser._id,
                status: "pending",
            } );
        }
    }, [ editData, isOpen, currentUser ] );

    const onChange = ( e ) => setForm( { ...form, [ e.target.name ]: e.target.value } );

    const onSubmit = ( e ) => {
        e.preventDefault();
        handleSubmit( form );
    };

    return (
        <Modal isOpen={ isOpen } toggle={ () => setIsOpen( !isOpen ) }>
            <ModalHeader toggle={ () => setIsOpen( false ) }>
                { form._id ? "Edit Task" : "Create Task" }
            </ModalHeader>
            <Form onSubmit={ onSubmit }>
                <ModalBody>
                    <FormGroup>
                        <Label for="title">Task Title</Label>
                        <Input
                            type="text"
                            id="title"
                            name="title"
                            value={ form.title }
                            onChange={ onChange }
                            required
                            disabled={ !editAllowed }
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="description">Task Description</Label>
                        <Input
                            type="textarea"
                            id="description"
                            name="description"
                            value={ form.description }
                            onChange={ onChange }
                            required
                            disabled={ !editAllowed }
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="dueDate">Due Date</Label>
                        <Input
                            type="date"
                            id="dueDate"
                            name="dueDate"
                            value={ form.dueDate }
                            onChange={ onChange }
                            required
                            disabled={ !editAllowed }
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label for="priority">Priority</Label>
                        <Input
                            type="select"
                            id="priority"
                            name="priority"
                            value={ form.priority }
                            onChange={ onChange }
                            disabled={ currentUser.role !== "Admin" }
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </Input>
                    </FormGroup>

                    <FormGroup>
                        <Label for="assignedTo">Assign To</Label>
                        <Input
                            type="select"
                            id="assignedTo"
                            name="assignedTo"
                            value={ form.assignedTo }
                            onChange={ onChange }
                            disabled={ currentUser.role !== "Admin" }
                        >
                            { currentUser.role === "Admin" && <option value="">Select User</option> }
                            { userList
                                .filter( user => user.role === "User" )
                                .map( user => (
                                    <option key={ user._id } value={ user._id }>
                                        { user.name } ({ user.email })
                                    </option>
                                ) ) }
                        </Input>
                    </FormGroup>

                    <FormGroup>
                        <Label for="status">Status</Label>
                        <Input
                            type="select"
                            id="status"
                            name="status"
                            value={ form.status }
                            onChange={ onChange }
                            disabled={
                                currentUser.role !== "Admin" &&
                                editData?.assignedTo?._id !== currentUser._id
                            }
                        >
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                        </Input>
                    </FormGroup>
                </ModalBody>

                <ModalFooter>
                    <Button color="secondary" onClick={ () => setIsOpen( false ) }>
                        Cancel
                    </Button>
                    <Button color="success" type="submit" disabled={ !editAllowed }>
                        { form._id ? "Update Task" : "Save Task" }
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default TaskModal;



