//=== src/components/product/Checkout.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { clearCart } from "../../core/data/redux/slices/product/cart/cartSlice";
import { base_url } from "../../environment";
import { useNavigate } from "react-router";

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();
    const { cartItems } = useSelector( state => state.productCart );
    const [ loading, setLoading ] = useState( false );

    const total = cartItems.reduce( ( sum, item ) => sum + item.price * item.qty, 0 );


    const handlePayment = async () => {
        if ( !stripe || cartItems.length === 0 ) return;

        setLoading( true );

        try {
            //==== Create order on backend & get client secret
            const res = await fetch( `${ base_url }/api/create-order/orderId`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${ localStorage.getItem( "token" ) }`,
                },
                body: JSON.stringify( {
                    products: cartItems.map( ( { _id, name, price, qty } ) => ( {
                        productId: _id,
                        name,
                        price,
                        quantity: qty,
                    } ) ),
                } ),
            } );

            const data = await res.json();

            if ( !res.ok ) throw new Error( data.message || "Failed to create order" );

            //===== Confirm card payment with Stripe
            const card = elements.getElement( CardElement );
            const payment = await stripe.confirmCardPayment( data.clientSecret, {
                payment_method: { card },
            } );

            if ( payment.error ) {
                alert( payment.error.message );
            } else if ( payment.paymentIntent.status === "succeeded" ) {
                alert( `Payment successful! Your order number is ${ data.orderNumber }` );
                console.log( "Order ID:", data.orderId );
                console.log( "Order Number:", data.orderNumber );
                dispatch( clearCart() );
                navigate( `/order-success/${ data.orderId }` );
            }

        } catch ( err ) {
            alert( err.message );
        }

        setLoading( false );
    };

    return (
        <div className="checkout-container">
            <h3>Checkout</h3>
            <p>Total: ₹{ total }</p>
            <CardElement />
            <button onClick={ handlePayment } disabled={ !stripe || loading }>
                { loading ? "Processing..." : "Pay Now" }
            </button>
        </div>
    );
};

export default Checkout;
