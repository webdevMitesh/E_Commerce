import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Checkout() {
    const navigate = useNavigate();

    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const placeOrder = async () => {
        if (loading) return;

        if (!address.trim() || address.length < 10) {
            return setError("Please enter a valid address (min 10 characters)");
        }

        try {
            setLoading(true);
            setError("");

            const res = await API.post("/orders", { address });

            console.log("Order placed:", res.data);

            navigate("/order-success");

        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Order failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px", color: "white", maxWidth: "500px" }}>
            <h2>Checkout</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <label>Delivery Address</label>

            <textarea
                placeholder="Enter delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                }}
            />

            <button onClick={placeOrder} disabled={loading}>
                {loading ? "Placing Order..." : "Place Order"}
            </button>
        </div>
    );
}

export default Checkout;