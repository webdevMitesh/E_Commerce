import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";
import "../../assets/css/AddProduct.css";

function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
        category: "",
        stock: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // FETCH PRODUCT (NO TOKEN NEEDED)
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await API.get(`/products/${id}`);
                setForm(res.data);
            } catch (err) {
                console.log(err.response?.data || err.message);
                setError("Failed to load product");
            }
        };

        fetchProduct();
    }, [id]);

    // Handle input
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    //Update product
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            await API.put(`/products/${id}`, form);

            navigate("/admin/products");
        } catch (err) {
            console.log(err.response?.data || err.message);
            setError("Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product">

            <h2>Edit Product</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Product Name"
                />

                <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Price"
                />

                <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Category"
                />

                <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="Stock"
                />

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Description"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Product"}
                </button>

            </form>
        </div>
    );
}

export default EditProduct;