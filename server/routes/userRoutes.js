import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/user.js";

const router = express.Router();

//  Register
router.post("/register", registerUser);

//  Login
router.post("/login", loginUser);

// Get Profile
router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;