import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { base_url } from "../../environment";

const OrderSuccess = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [ order, setOrder ] = useState( null );
    const [ loading, setLoading ] = useState( true );

    useEffect( () => {
        const fetchOrder = async () => {
            try {
                const res = await fetch( `${ base_url }/api/get-my-orders/${ orderId }`, {
                    headers: {
                        Authorization: `Bearer ${ localStorage.getItem( "token" ) }`,
                    },
                } );
                const data = await res.json();
                if ( !res.ok ) throw new Error( data.message || "Failed to fetch order" );
                setOrder( data.data );
            } catch ( err ) {
                alert( err.message );
            } finally {
                setLoading( false );
            }
        };

        fetchOrder();
    }, [ orderId ] );

    if ( loading ) return <div>Loading...</div>;
    if ( !order ) return <div>Order not found.</div>;

    //========= JSX Return 
    return (
        <div style={ { maxWidth: "600px", margin: "2rem auto", padding: "1rem", textAlign: "center", border: "1px solid #ddd", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" } }>
            <h1>🎉 Payment Successful!</h1>
            <p>Thank you for your purchase.</p>
            <h2>Order Number: <span style={ { color: "#4caf50" } }>{ order.orderNumber }</span></h2>
            <h3>Total Amount: ₹{ order.amount }</h3>

            <div style={ { textAlign: "left", marginTop: "1rem" } }>
                <h4>Products:</h4>
                <table style={ { width: "100%", borderCollapse: "collapse", marginTop: "0.5rem" } }>
                    <thead>
                        <tr style={ { backgroundColor: "#f4f4f4" } }>
                            <th style={ { border: "1px solid #ddd", padding: "8px", textAlign: "left" } }>Product Name</th>
                            <th style={ { border: "1px solid #ddd", padding: "8px", textAlign: "center" } }>Quantity</th>
                            <th style={ { border: "1px solid #ddd", padding: "8px", textAlign: "right" } }>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        { order.products.map( ( p ) => (
                            <tr key={ p.productId._id }>
                                <td style={ { border: "1px solid #ddd", padding: "8px" } }>{ p.name }</td>
                                <td style={ { border: "1px solid #ddd", padding: "8px", textAlign: "center" } }>{ p.quantity }</td>
                                <td style={ { border: "1px solid #ddd", padding: "8px", textAlign: "right" } }>
                                    ₹{ p.price * p.quantity }
                                </td>
                            </tr>
                        ) ) }
                    </tbody>
                </table>
            </div>


            <button
                onClick={ () => navigate( "/orders" ) }
                style={ { marginTop: "2rem", padding: "0.8rem 2rem", backgroundColor: "#4caf50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" } }
            >
                Go to My Orders
            </button>
        </div>
    );
};

export default OrderSuccess;
