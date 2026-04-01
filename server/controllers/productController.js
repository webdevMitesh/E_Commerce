import Product from "../models/product.js";


// GET ALL PRODUCTS (Search + Filter)
export const getProducts = async (req, res) => {
    try {
        const { search, category } = req.query;

        let query = {};

        // Search by name
        if (search) {
            query.name = { $regex: search, $options: "i" };
        }

        // Filter by category
        if (category) {
            query.category = category;
        }

        const products = await Product.find(query).sort({ createdAt: -1 });

        res.json(products);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



// CREATE PRODUCT (ADMIN + IMAGE SUPPORT)
export const createProduct = async (req, res) => {
    try {
        const { name, price, category } = req.body;

        // Validation
        if (!name || !price) {
            return res.status(400).json({ message: "Name and price are required" });
        }

        // Image handling (Multer)
        const image = req.file ? `/uploads/${req.file.filename}` : "";

        const product = await Product.create({
            name,
            price,
            category,
            image,
        });

        res.status(201).json(product);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



// UPDATE PRODUCT (ADMIN + IMAGE UPDATE)
export const updateProduct = async (req, res) => {
    try {
        const { name, price, category } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        //  Update fields
        product.name = name || product.name;
        product.price = price || product.price;
        product.category = category || product.category;

        //  Update image if new file uploaded
        if (req.file) {
            product.image = `/uploads/${req.file.filename}`;
        }

        await product.save();

        res.json(product);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



// DELETE PRODUCT (ADMIN)
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        await product.deleteOne();

        res.json({ message: "Product deleted successfully" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};