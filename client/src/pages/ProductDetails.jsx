import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import API from "../services/api";
import { setCart } from "../redux/slices/cartSlice";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);

    const fetchProduct = useCallback(async () => {
        try {
            const res = await API.get(`/products/${id}`);

            setProduct(res.data);

        } catch (err) {
            console.log("Error:", err);
        }
    }, [id]);

    useEffect(() => {
        fetchProduct();
    }, [fetchProduct]);

    const addToCart = async () => {
        try {
            const res = await API.post("/cart/add", {
                productId: product._id,
            });

            const items = res?.data?.items;

            if (Array.isArray(items)) {
                dispatch(setCart(items));
            }

            alert("Added to cart ✅");

        } catch (err) {
            console.log("Cart error:", err.response?.data || err.message);

            if (err.response?.status === 401) {
                alert("Please login first 🔐");
            }
        }
    };

    if (!product) return <p>Loading...</p>;

    return (
        <div style={{ padding: "20px", color: "white" }}>
            <h2>{product.name}</h2>

            <img
                src={`http://localhost:5000/uploads/${item.product.image}`}
                alt={item.product.name}
            />

            <p>Price: ₹ {product.price}</p>
            <p>{product.description}</p>
            <p>Category: {product.category}</p>
            <p>Stock: {product.stock}</p>

            <button onClick={addToCart}>
                Add to Cart
            </button>
        </div>
    );
}

export default ProductDetails;