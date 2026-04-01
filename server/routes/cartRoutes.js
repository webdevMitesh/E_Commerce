import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    getCartTotal
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);
router.put("/update", authMiddleware, updateCart);
router.delete("/remove", authMiddleware, removeFromCart);
router.get("/total", authMiddleware, getCartTotal);

export default router;