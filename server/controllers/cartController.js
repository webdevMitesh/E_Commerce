import Cart from "../models/cart.js";
import Product from "../models/product.js";

// ADD TO CART 
export const addToCart = async (req, res) => {
    try {
        if (!req.user?.userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { productId, quantity = 1 } = req.body;

        let cart = await Cart.findOne({ user: req.user.userId });

        if (!cart) {
            cart = await Cart.create({
                user: req.user.userId,
                items: [],
            });
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product: productId,
                quantity,
            });
        }

        await cart.save();

        const updatedCart = await Cart.findById(cart._id)
            .populate("items.product");

        res.json({
            success: true,
            items: updatedCart.items,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//  GET CART 
export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.userId })
            .populate("items.product");

        res.json({
            success: true,
            items: cart?.items || [],
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//  REMOVE FROM CART 
export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;

        const cart = await Cart.findOne({ user: req.user.userId });

        if (!cart) {
            return res.json({ success: true, items: [] });
        }

        cart.items = cart.items.filter(
            (item) => item.product.toString() !== productId
        );

        await cart.save();

        const updatedCart = await Cart.findById(cart._id)
            .populate("items.product");

        res.json({
            success: true,
            items: updatedCart.items,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET CART TOTAL 
export const getCartTotal = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.userId })
            .populate("items.product");

        const total = cart?.items?.reduce((acc, item) => {
            return acc + (item.product?.price || 0) * item.quantity;
        }, 0) || 0;

        res.json({
            success: true,
            total,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//  UPDATE QUANTITY 
export const updateCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const cart = await Cart.findOne({ user: req.user.userId });

        const item = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (item) {
            item.quantity = quantity;
        }

        await cart.save();

        const updatedCart = await Cart.findById(cart._id)
            .populate("items.product");

        res.json({
            success: true,
            items: updatedCart.items,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};