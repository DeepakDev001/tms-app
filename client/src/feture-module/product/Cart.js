// src/components/product/Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../../core/data/redux/slices/product/cart/cartSlice";

const Cart = () => {
    const dispatch = useDispatch();
    const { cartItems } = useSelector( state => state.productCart );

    const total = cartItems.reduce( ( sum, item ) => sum + item.price * item.qty, 0 );

    return (
        <div className="cart-container">
            <h3>Cart ({ cartItems.length })</h3>
            { cartItems.length === 0 && <p>Your cart is empty</p> }
            { cartItems.map( item => (
                <div key={ item._id } className="cart-item">
                    <span>{ item.name } x { item.qty }</span>
                    <span>₹{ item.price * item.qty }</span>
                    <button onClick={ () => dispatch( removeFromCart( item._id ) ) }>Remove</button>
                </div>
            ) ) }
            { cartItems.length > 0 && (
                <>
                    <h4>Total: ₹{ total }</h4>
                    <button onClick={ () => dispatch( clearCart() ) }>Clear Cart</button>
                </>
            ) }
        </div>
    );
};

export default Cart;
