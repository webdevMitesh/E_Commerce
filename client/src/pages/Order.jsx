import { useEffect, useState } from "react";
import API from "../services/api";
import "../assets/css/Orders.css";

function Order() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await API.get("/orders/my-orders");

            setOrders(res.data.orders || []);

        } catch (err) {
            console.error(err);
            setError("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) return <p>Loading orders...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="user-orders-container">
            <h2>My Orders</h2>

            {orders.length === 0 ? (
                <p>No orders yet</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id} className="user-order-card">

                        <div className="order-header">
                            <span>₹ {order.totalAmount}</span>

                            <span className={`status ${order.orderStatus.toLowerCase()}`}>
                                {order.orderStatus}
                            </span>
                        </div>

                        <div className="order-items">
                            {order.products?.map((item) => (
                                <div key={item.product._id} className="order-item">

                                    <img
                                        src={`http://localhost:5000/uploads/${item.product.image}`}
                                        alt={item.product.name}
                                    />

                                    <div>
                                        <p>{item.product.name}</p>
                                        <p>Qty: {item.quantity}</p>
                                    </div>

                                </div>
                            ))}
                        </div>

                    </div>
                ))
            )}
        </div>
    );
}

export default Order;