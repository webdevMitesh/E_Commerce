import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
    createProduct,
    updateProduct,
    deleteProduct,
} from "../controllers/productController.js";

import {
    updateOrderStatus,
    getAllOrders,
} from "../controllers/orderController.js";

const router = express.Router();


// Admin Dashboard
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.json({ message: "Welcome Admin" });
    }
);


//  PRODUCT MANAGEMENT 

// Add Product
router.post(
    "/product",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    createProduct
);

// Update Product
router.put(
    "/product/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    updateProduct
);

// Delete Product
router.delete(
    "/product/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteProduct
);


//  ORDER MANAGEMENT 

// GET ALL ORDERS (FIXED)
router.get(
    "/orders",
    authMiddleware,
    roleMiddleware("admin"),
    getAllOrders
);

// Update Order Status
router.put(
    "/order/:id/status",
    authMiddleware,
    roleMiddleware("admin"),
    updateOrderStatus
);

export default router;