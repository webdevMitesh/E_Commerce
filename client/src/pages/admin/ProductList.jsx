import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../assets/css/Orders.css";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    //Fetch products
    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await API.get("/products");
            setProducts(res.data || []);
        } catch (err) {
            console.error(err);
            setError("Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Delete product
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        try {
            setDeletingId(id);

            // Optimistic UI
            setProducts((prev) => prev.filter((p) => p._id !== id));

            await API.delete(`/products/${id}`);
        } catch (err) {
            console.error(err);
            fetchProducts(); // rollback
        } finally {
            setDeletingId(null);
        }
    };

    // Filter
    const filteredProducts = products.filter((p) =>
        p?.name?.toLowerCase().includes(search.toLowerCase())
    );

    // UI states
    if (loading) return <p className="orders-page">Loading products...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="orders-page">

            <h2>Products</h2>

            {/* HEADER */}
            <div className="table-header">

                <input
                    type="text"
                    placeholder="Search product..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={() => navigate("/admin/products/add")}>
                    ➕ Add Product
                </button>

            </div>

            {filteredProducts.length === 0 ? (
                <p>No products found</p>
            ) : (
                <div className="table-container">

                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((product) => (
                                <tr key={product._id}>

                                    {/*IMAGE FIX */}
                                    <td>
                                        <img
                                            src={
                                                product.image
                                                    ? `http://localhost:5000/uploads/${product.image}`
                                                    : "https://via.placeholder.com/50"
                                            }
                                            alt={product.name}
                                        />
                                    </td>

                                    <td>{product.name}</td>
                                    <td>₹ {product.price}</td>
                                    <td>{product.stock}</td>

                                    {/*ACTION BUTTONS FIX */}
                                    <td>
                                        <div className="action-buttons">

                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    navigate(`/admin/products/edit/${product._id}`)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                disabled={deletingId === product._id}
                                                onClick={() => handleDelete(product._id)}
                                            >
                                                {deletingId === product._id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>
            )}
        </div>
    );
}

export default ProductList;