import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { base_url } from "../../environment";

const OrdersPage = () => {
    const [ orders, setOrders ] = useState( [] );
    const [ loading, setLoading ] = useState( true );
    const navigate = useNavigate();

    useEffect( () => {
        const fetchOrders = async () => {
            try {
                const res = await fetch( `${ base_url }/api/my-orders/getList`, {
                    headers: {
                        Authorization: `Bearer ${ localStorage.getItem( "token" ) }`,
                    },
                } );
                const data = await res.json();
                if ( !res.ok ) throw new Error( data.message || "Failed to fetch orders" );
                setOrders( data.data );
            } catch ( err ) {
                alert( err.message );
            } finally {
                setLoading( false );
            }
        };

        fetchOrders();
    }, [] );

    if ( loading ) return <div>Loading...</div>;

    if ( !orders || orders.length === 0 ) {
        return (
            <div style={ { textAlign: "center", marginTop: "2rem" } }>
                <h2>No Orders Found</h2>
                <button
                    onClick={ () => navigate( "/" ) }
                    style={ {
                        marginTop: "1rem",
                        padding: "0.8rem 2rem",
                        backgroundColor: "#4caf50",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                    } }
                >
                    Shop Now
                </button>
            </div>
        );
    }

    return (
        <div style={ { maxWidth: "800px", margin: "2rem auto", padding: "1rem" } }>
            <h1 style={ { textAlign: "center" } }>My Orders</h1>

            <table style={ { width: "100%", borderCollapse: "collapse", marginTop: "1rem" } }>
                <thead>
                    <tr style={ { backgroundColor: "#f4f4f4" } }>
                        <th style={ { border: "1px solid #ddd", padding: "8px" } }>Order Number</th>
                        <th style={ { border: "1px solid #ddd", padding: "8px" } }>Amount</th>
                        <th style={ { border: "1px solid #ddd", padding: "8px" } }>Status</th>
                        <th style={ { border: "1px solid #ddd", padding: "8px" } }>Date</th>
                        <th style={ { border: "1px solid #ddd", padding: "8px" } }>Action</th>
                    </tr>
                </thead>
                <tbody>
                    { orders.map( ( order ) => (
                        <tr key={ order._id }>
                            <td style={ { border: "1px solid #ddd", padding: "8px" } }>{ order.orderNumber }</td>
                            <td style={ { border: "1px solid #ddd", padding: "8px" } }>₹{ order.amount }</td>
                            <td style={ { border: "1px solid #ddd", padding: "8px" } }>{ order.paymentStatus }</td>
                            <td style={ { border: "1px solid #ddd", padding: "8px" } }>
                                { new Date( order.createdAt ).toLocaleDateString() }
                            </td>
                            <td style={ { border: "1px solid #ddd", padding: "8px" } }>
                                <button
                                    onClick={ () => navigate( `/order-success/${ order._id }` ) }
                                    style={ {
                                        padding: "0.4rem 1rem",
                                        backgroundColor: "#2196f3",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "3px",
                                        cursor: "pointer",
                                    } }
                                >
                                    View
                                </button>
                            </td>
                        </tr>
                    ) ) }
                </tbody>
            </table>
        </div>
    );
};

export default OrdersPage;
