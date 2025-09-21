const app = require( "express" )();
const userRoute = require( "./user/user" );
const taskRoute = require( "./task/task" );
const { authMiddleware, checkRole } = require( "../auth/verifyToken" )

app.use( "/reg-user", userRoute );
app.use( "/get-user", authMiddleware, userRoute );
app.use( "/login-user", userRoute );


app.use( "/add-task", authMiddleware, taskRoute );
app.use( "/get-task", authMiddleware, taskRoute );
app.use( "/get-specific", authMiddleware, taskRoute );
app.use( "/edit-task", authMiddleware, taskRoute );
app.use( "/delete-task", authMiddleware, taskRoute );
app.use( "/status-task", authMiddleware, taskRoute );
app.use( "/priority-task", authMiddleware, checkRole( [ "Admin" ] ), taskRoute );


module.exports = app;