import { useEffect, useState } from "react";
import "../assets/css/Trending.css";
import API from "../services/api.js";
import ProductCard from "../components/ProductCard.jsx";

function Trending() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setLoading(true);

                const res = await API.get("/products?limit=8", {
                    signal: controller.signal,
                });

                setProducts(res.data);
            } catch (err) {
                if (err.name !== "CanceledError") {
                    console.log("Error fetching products:", err);
                    setError("Failed to load products");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

        // Cleanup (prevent memory leak)
        return () => controller.abort();
    }, []);

    return (
        <section className="trending">
            <h2>Trending Now</h2>

            {/* Loading */}
            {loading && (
                <div className="loading">Loading products...</div>
            )}

            {/* Error */}
            {error && (
                <div className="error">{error}</div>
            )}

            {/* Empty */}
            {!loading && products.length === 0 && (
                <div className="empty">No products found</div>
            )}

            {/* Products */}
            <div className="product-grid">
                {!loading &&
                    !error &&
                    products.map((item) => (
                        <ProductCard key={item._id} product={item} />
                    ))}
            </div>
        </section>
    );
}

export default Trending;