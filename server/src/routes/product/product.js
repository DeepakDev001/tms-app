const app = require( "express" )();
const productController = require( "../../controllers/product/product.controller" );


app.route( "/productId" ).post( productController.createProduct );
app.route( "/getList" ).get( productController.getProducts );
app.route( "/:id" ).get( productController.getProductById );
app.route( "/:id" ).delete( productController.deleteProduct );
app.route( "/:id" ).put( productController.updateProduct );



module.exports = app;