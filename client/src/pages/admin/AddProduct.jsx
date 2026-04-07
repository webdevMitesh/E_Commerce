import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../assets/css/AddProduct.css";

function AddProduct() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
        category: "",
        stock: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle input
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Image
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    // Validation
    const validate = () => {
        if (!form.name.trim()) return "Product name required";
        if (!form.price || form.price <= 0) return "Valid price required";
        if (!form.category.trim()) return "Category required";
        if (form.stock < 0) return "Stock cannot be negative";
        return null;
    };

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = validate();
        if (validationError) {
            return setError(validationError);
        }

        try {
            setLoading(true);
            setError("");

            const formData = new FormData();

            Object.keys(form).forEach(key => {
                formData.append(key, form[key]);
            });

            if (image) {
                formData.append("image", image);
            }

            await API.post("/products", formData);

            alert("Product added successfully ✅");

            // Reset form
            setForm({
                name: "",
                price: "",
                description: "",
                category: "",
                stock: "",
            });
            setImage(null);
            setPreview(null);

            navigate("/admin/products");

        } catch (err) {
            console.error(err);
            setError(err?.response?.data?.message || "Error adding product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product">

            <h2>Add Product</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={handleChange}
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                />

                {/* IMAGE */}
                <input type="file" accept="image/*" onChange={handleImageChange} />

                {preview && (
                    <img
                        src={preview}
                        alt="Preview"
                        style={{ width: "120px", marginTop: "10px" }}
                    />
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Product"}
                </button>

            </form>
        </div>
    );
}

export default AddProduct;