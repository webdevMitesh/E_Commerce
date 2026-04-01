import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check header exists
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        // Format: "Bearer token"
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded; // { userId, role }
        next();

    } catch (err) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};

export default authMiddleware;