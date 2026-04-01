import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    placeOrder,
    getMyOrders,
    getOrderById,
} from "../controllers/orderController.js";

const router = express.Router();


// Place Order
router.post("/", authMiddleware, placeOrder);

// Get My Orders
router.get("/my-orders", authMiddleware, getMyOrders);

// Get Single Order
router.get("/:id", authMiddleware, getOrderById);


export default router;