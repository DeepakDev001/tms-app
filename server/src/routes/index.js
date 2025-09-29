const app = require( "express" )();
const userRoute = require( "./user/user" );
const taskRoute = require( "./task/task" );
const productRoute = require( "./product/product" );
const orderRoute = require( "./order/order" );
const { authMiddleware, checkRole } = require( "../auth/verifyToken" )

app.use( "/reg-user", userRoute );
app.use( "/get-user", authMiddleware, userRoute );
app.use( "/login-user", userRoute );


//========== product
app.use( "/add-product", authMiddleware, productRoute );
app.use( "/get-product", authMiddleware, productRoute );
app.use( "/get-specific-product", authMiddleware, productRoute );
app.use( "/edit-product", authMiddleware, productRoute );
app.use( "/delete-product", authMiddleware, productRoute );

//========== order
app.use( "/create-order", authMiddleware, orderRoute );
app.use( "/my-orders", authMiddleware, orderRoute );
app.use( "/get-my-orders", authMiddleware, orderRoute );


//========== task
app.use( "/add-task", authMiddleware, taskRoute );
app.use( "/get-task", authMiddleware, taskRoute );
app.use( "/get-specific", authMiddleware, taskRoute );
app.use( "/edit-task", authMiddleware, taskRoute );
app.use( "/delete-task", authMiddleware, taskRoute );
app.use( "/status-task", authMiddleware, taskRoute );
app.use( "/priority-task", authMiddleware, checkRole( [ "Admin" ] ), taskRoute );


module.exports = app;