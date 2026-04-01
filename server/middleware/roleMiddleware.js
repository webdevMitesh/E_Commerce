const roleMiddleware = (...roles) => {
    return (req, res, next) => {
        try {
            // Check user exists
            if (!req.user || !req.user.role) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            // Check role
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({ message: "Access Denied" });
            }

            next();

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };
};

export default roleMiddleware;