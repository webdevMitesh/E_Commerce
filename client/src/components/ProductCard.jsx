import { useDispatch } from "react-redux";
import { useState } from "react";
import API from "../services/api";
import { setCart } from "../redux/slices/cartSlice";
import "../assets/css/ProductCard.css";

function ProductCard({ product }) {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const handleAddToCart = async (e) => {
        e.stopPropagation();

        try {
            setLoading(true);

            const res = await API.post("/cart/add", {
                productId: product._id,
                quantity: 1,
            });

            const items = res?.data?.items;

            if (Array.isArray(items)) {
                dispatch(setCart(items));
            }

        } catch (err) {
            console.error("Cart error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-card">

            {/*IMAGE WRAPPER (IMPORTANT) */}
            <div className="product-image">
                <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    alt={product.name}
                />
            </div>

            {/*INFO WRAPPER (IMPORTANT) */}
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-price">₹ {product.price}</p>

                <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                    disabled={loading}
                >
                    {loading ? "Adding..." : "Add to Cart"}
                </button>
            </div>

        </div>
    );
}

export default ProductCard;