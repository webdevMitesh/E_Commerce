import Order from "../models/order.js";
import Cart from "../models/cart.js";

//  PLACE ORDER 
export const placeOrder = async (req, res) => {
    try {
        if (!req.user?.userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const cart = await Cart.findOne({ user: req.user.userId })
            .populate("items.product");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        const totalAmount = cart.items.reduce((acc, item) => {
            return acc + (item.product?.price || 0) * item.quantity;
        }, 0);

        const newOrder = await Order.create({
            user: req.user.userId,
            products: cart.items.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
            })),
            totalAmount,
            orderStatus: "Pending",
        });

        // clear cart after order
        cart.items = [];
        await cart.save();

        const populatedOrder = await Order.findById(newOrder._id)
            .populate("products.product");

        res.status(201).json({
            success: true,
            order: populatedOrder,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//  GET MY ORDERS 
export const getMyOrders = async (req, res) => {
    try {
        if (!req.user?.userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const orders = await Order.find({ user: req.user.userId })
            .populate("products.product")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            orders,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE ORDER STATUS (ADMIN) 
export const updateOrderStatus = async (req, res) => {
    try {
        if (!req.user?.userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        order.orderStatus = status || order.orderStatus;

        await order.save();

        const updatedOrder = await Order.findById(order._id)
            .populate("products.product");

        res.json({
            success: true,
            order: updatedOrder,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET ALL ORDERS (ADMIN)
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("products.product")
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            orders,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//  GET SINGLE ORDER 
export const getOrderById = async (req, res) => {
    try {
        if (!req.user?.userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const order = await Order.findById(req.params.id)
            .populate("products.product");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        res.json({
            success: true,
            order,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};