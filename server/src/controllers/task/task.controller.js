const { taskModel } = require( "../../models/index" );

//===  Create Task
exports.createTask = async ( req, res ) => {
    try {
        const { title, description, dueDate, priority, assignedTo } = req.body;

        // Normal user can assign task only to themselves
        const assignedUser =
            req.user.role === "Admin" ? assignedTo || req.user._id : req.user._id;

        const task = new taskModel( {
            title,
            description,
            dueDate,
            priority,
            assignedTo: assignedUser,
            createdBy: req.user._id,
        } );
        await task.save();

        res.status( 201 ).json( {
            success: true,
            message: "Task created successfully",
            data: task,
        } );
    } catch ( error ) {
        res.status( 400 ).json( { success: false, message: error.message } );
    }
};

//===  Get All Tasks (pagination + user/admin filter)
exports.getTasks = async ( req, res ) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        let query = {};

        if ( req.user.role !== "Admin" ) {
            // Normal user sees assigned tasks OR tasks created by them
            query = {
                $or: [ { assignedTo: req.user._id }, { createdBy: req.user._id } ],
            };
        }

        const tasks = await taskModel
            .find( query )
            .populate( "assignedTo", "name email" )
            .populate( "createdBy", "name email" )
            .skip( ( page - 1 ) * limit )
            .limit( Number( limit ) )
            .sort( { createdAt: -1 } );

        const count = await taskModel.countDocuments( query );

        res.json( {
            success: true,
            message: "Tasks fetched successfully",
            page: Number( page ),
            totalPages: Math.ceil( count / limit ),
            count,
            data: tasks,
        } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};

//======== Get single task details
exports.getTaskById = async ( req, res ) => {
    try {
        const task = await taskModel.findById( req.params.id )
            .populate( "assignedTo", "name email" )
            .populate( "createdBy", "name email" );

        if ( !task ) {
            return res.status( 404 ).json( { success: false, message: "Task not found" } );
        }
        if ( req.user.role !== "Admin" &&
            task.assignedTo._id.toString() !== req.user._id &&
            task.createdBy._id.toString() !== req.user._id
        ) {
            return res.status( 403 ).json( { success: false, message: "Access denied" } );
        }

        res.json( { success: true, data: task } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};


//===  Update Task
exports.updateTask = async ( req, res ) => {
    try {
        const task = await taskModel.findById( req.params.id );
        if ( !task )
            return res
                .status( 404 )
                .json( { success: false, message: "Task not found" } );

        const userId = req.user._id;

        //=== Ownership & Role check
        if (
            req.user.role !== "Admin" &&
            task.assignedTo.toString() !== userId &&
            task.createdBy.toString() !== userId
        ) {
            return res
                .status( 403 )
                .json( { success: false, message: "Access denied" } );
        }

        if ( req.user.role === "Admin" ) {
            //==== Admin can update all fields
            task.title = req.body.title || task.title;
            task.description = req.body.description || task.description;
            task.dueDate = req.body.dueDate || task.dueDate;
            task.priority = req.body.priority || task.priority;
            task.assignedTo = req.body.assignedTo || task.assignedTo;
            task.status = req.body.status || task.status;
        } else {
            //=== Normal user can update only title, description, dueDate of their own or assigned task
            task.title = req.body.title || task.title;
            task.description = req.body.description || task.description;
            task.dueDate = req.body.dueDate || task.dueDate;

            //==== Status update only if assigned to them
            if ( task.assignedTo.toString() === userId ) {
                task.status = req.body.status || task.status;
            }
        }

        await task.save();
        res.json( { success: true, message: "Task updated successfully", data: task } );
    } catch ( error ) {
        res.status( 400 ).json( { success: false, message: error.message } );
    }
};

//===  Delete Task
exports.deleteTask = async ( req, res ) => {
    try {
        const task = await taskModel.findById( req.params.id );
        if ( !task )
            return res
                .status( 404 )
                .json( { success: false, message: "Task not found" } );

        //===== Ownership & Role check
        if ( req.user.role !== "Admin" && task.createdBy.toString() !== req.user._id ) {
            return res
                .status( 403 )
                .json( { success: false, message: "Access denied" } );
        }
        await task.deleteOne();

        res.json( { success: true, message: "Task deleted successfully" } );
    } catch ( error ) {
        res.status( 500 ).json( { success: false, message: error.message } );
    }
};

//===  Update Task Status
exports.updateStatus = async (req, res) => {
    try {
        const task = await taskModel.findById(req.params.id);
        if (!task)
            return res
                .status(404)
                .json({ success: false, message: "Task not found" });

        const userId = req.user._id ? req.user._id.toString() : req.user.id;

        let isAssigned = false;

        if (Array.isArray(task.assignedTo)) {
            isAssigned = task.assignedTo.map(u => u.toString()).includes(userId);
        } else {
            isAssigned = task.assignedTo.toString() === userId;
        }

        if (req.user.role !== "Admin" && !isAssigned && task.createdBy.toString() !== userId) {
            return res
                .status(403)
                .json({ success: false, message: "Access denied" });
        }

        if (!req.body.status) {
            return res
                .status(400)
                .json({ success: false, message: "Please provide a status" });
        }

        task.status = req.body.status;
        await task.save();

        res.json({ success: true, message: "Status updated successfully", data: task });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};


//===  Update Priority
exports.updatePriority = async ( req, res ) => {
    try {
        const task = await taskModel.findById( req.params.id );
        if ( !task )
            return res
                .status( 404 )
                .json( { success: false, message: "Task not found" } );

        // Only Admin can update priority
        if ( req.user.role !== "Admin" ) {
            return res
                .status( 403 )
                .json( { success: false, message: "Access denied" } );
        }

        task.priority = req.body.priority || task.priority;
        await task.save();

        res.json( { success: true, message: "Priority updated successfully", data: task } );
    } catch ( error ) {
        res.status( 400 ).json( { success: false, message: error.message } );
    }
};