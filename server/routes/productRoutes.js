import express from "express";
import multer from "multer";
import Product from "../models/product.js";

const router = express.Router();

/* MULTER  */
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

/*  GET ALL PRODUCTS  */
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Error fetching products" });
    }
});

/* GET PRODUCT BY ID */
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ message: "Error fetching product" });
    }
});

/*  CREATE PRODUCT  */
router.post("/", upload.single("image"), async (req, res) => {
    try {
        const newProduct = new Product({
            ...req.body,
            image: req.file?.filename,
        });

        await newProduct.save();

        res.json(newProduct);
    } catch (err) {
        res.status(500).json({ message: "Error creating product" });
    }
});

/*  UPDATE PRODUCT  */
router.put("/:id", async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updatedProduct);
    } catch (err) {
        res.status(500).json({ message: "Error updating product" });
    }
});

/*  DELETE PRODUCT */
router.delete("/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting product" });
    }
});

export default router;