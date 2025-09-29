const stripe = require( "stripe" )( process.env.STRIPE_SECRET_KEY );
const { orderModel } = require( "../../models" );

/**
 * Stripe webhook handler
 */
exports.handleStripeWebhook = async ( req, res ) => {
    const sig = req.headers[ "stripe-signature" ];

    let event;
    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch ( err ) {
        console.error( "Webhook signature verification failed:", err.message );
        return res.status( 400 ).send( `Webhook Error: ${ err.message }` );
    }

    //====== handle the events you care about
    switch ( event.type ) {
        case "payment_intent.succeeded": {
            const paymentIntent = event.data.object;

            // update order status to paid
            await orderModel.findOneAndUpdate(
                { paymentIntentId: paymentIntent.id },
                { $set: { paymentStatus: "paid" } }
            );

            console.log( "✅ Order updated to paid for PaymentIntent", paymentIntent.id );
            break;
        }

        case "payment_intent.payment_failed": {
            const paymentIntent = event.data.object;

            // update order status to failed
            await orderModel.findOneAndUpdate(
                { paymentIntentId: paymentIntent.id },
                { $set: { paymentStatus: "failed" } }
            );

            console.log( "⚠️ Payment failed for PaymentIntent", paymentIntent.id );
            break;
        }

        default:
            // Optional: log unhandled event types
            console.log( `Unhandled event type: ${ event.type }` );
    }

    res.json( { received: true } );
};
