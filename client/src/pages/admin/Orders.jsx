import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/css/AdminOrders.css"

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const updateStatus = async (id, status) => {
        try {
            await API.put(`/admin/order/${id}/status`, { status });

            // refresh list
            fetchOrders();

        } catch (err) {
            console.error(err);
            alert("Failed to update status ❌");
        }
    };

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);

            // FIX: ADMIN API
            const res = await API.get("/admin/orders");

            console.log("ADMIN ORDERS:", res.data);

            // FIX: correct data extraction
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
        <div className="orders-container">
            <h2 className="orders-title">Orders</h2>

            {orders.length === 0 ? (
                <p>No orders found</p>
            ) : (
                <div className="orders-grid">
                    {orders.map((order) => (
                        <div key={order._id} className="order-card">

                            <div className="order-row">
                                <span className="order-label">Total:</span> ₹ {order.totalAmount}
                            </div>

                            <div className="order-row">
                                <span className="order-label">User:</span> {order.user?.email}
                            </div>

                            <div className="order-row">
                                <span className="order-label">Status:</span>

                                <select
                                    value={order.orderStatus}
                                    onChange={(e) => updateStatus(order._id, e.target.value)}
                                    className="status-dropdown"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                </select>
                            </div>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Orders;