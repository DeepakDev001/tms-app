const Stripe = require( "stripe" );
const stripe = new Stripe( process.env.STRIPE_SECRET_KEY );

//======== Create Payment Intent
const createPaymentIntent = async ( amount, currency = "INR" ) => {
    return await stripe.paymentIntents.create( {
        amount: amount * 100,
        currency,
        payment_method_types: [ "card" ],
    } );
};

module.exports = { createPaymentIntent };
