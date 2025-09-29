const mongoose = require( "mongoose" );

//=== user
const userSchema = require( "./user/user.schema" );
exports.userModel = mongoose.model( "user", userSchema );

//===== Task
const taskSchema = require( "./task/task.schema" );
exports.taskModel = mongoose.model( "task", taskSchema );

//===== Product
const productSchema = require( "./product/product.schema" );
exports.productModel = mongoose.model( "product", productSchema );

const orderSchema = require( "./order/order.schema" );
exports.orderModel = mongoose.model( "order", orderSchema );