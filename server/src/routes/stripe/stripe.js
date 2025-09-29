const express = require( "express" );
const router = express.Router();
const { handleStripeWebhook } = require( "../../controllers/order/payment.controller" );

router.post( "/", handleStripeWebhook ); 

module.exports = router;
