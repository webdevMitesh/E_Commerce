import { useEffect, useState } from "react";
import API from "../services/api";

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        API.get("/products")
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div>
            <h2>All Products</h2>

            {products.map((p) => (
                <div key={p._id}>
                    <h3>{p.name}</h3>
                    <p>₹{p.price}</p>
                </div>
            ))}
        </div>
    );
}

export default Products;