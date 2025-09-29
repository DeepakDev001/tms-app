const app = require( "express" )();
const orderController = require( "../../controllers/order/order.controller" );

app.route( "/orderId" ).post( orderController.createOrder );
app.route( "/getList" ).get( orderController.getOrders );
app.route( "/:orderId" ).get( orderController.getOrderById );

module.exports = app;