import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../redux/slices/cartSlice";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../assets/css/Cart.css";

function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const items = useSelector((state) => state.cart.items || []);

    const total = items.reduce(
        (acc, item) =>
            acc + (item.product?.price || 0) * item.quantity,
        0
    );

    // QUANTITY HANDLER
    const changeQty = (id, qty) => {
        if (qty < 1) return;
        dispatch(updateQuantity({ id, quantity: qty }));
    };

    // CHECKOUT
    const handleCheckout = async () => {
        try {
            setLoading(true);

            await API.post("/orders");

            dispatch(clearCart());
            navigate("/orders");

        } catch (err) {
            alert(err.response?.data?.message || "Checkout failed ❌");
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return <h2 className="empty-cart">Your Cart is Empty 🛒</h2>;
    }

    return (
        <div className="cart-container">

            {/* LEFT */}
            <div className="cart-left">
                {items.map((item) => (
                    <div className="cart-card" key={item.product._id}>

                        <img
                            src={`http://localhost:5000/uploads/${item.product.image}`}
                            alt=""
                        />

                        <div className="cart-info">
                            <h3>{item.product.name}</h3>
                            <p>₹ {item.product.price}</p>

                            {/* QUANTITY */}
                            <div className="qty-box">
                                <button onClick={() => changeQty(item.product._id, item.quantity - 1)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => changeQty(item.product._id, item.quantity + 1)}>+</button>
                            </div>

                            <button
                                className="remove-btn"
                                onClick={() => dispatch(removeFromCart(item.product._id))}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* RIGHT */}
            <div className="cart-right">
                <h2>Price Details</h2>

                <div className="price-row">
                    <span>Total Items</span>
                    <span>{items.length}</span>
                </div>

                <div className="price-row">
                    <span>Total Price</span>
                    <span>₹ {total}</span>
                </div>

                <button
                    className="checkout-btn"
                    onClick={handleCheckout}
                    disabled={loading}
                >
                    {loading ? "Processing..." : "Checkout "}
                </button>
            </div>

        </div>
    );
}

export default Cart;