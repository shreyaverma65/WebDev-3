
import User from "../models/User.js";

const authorizeRoles = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            const user = await User.findById(req.user.id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const role = user.role || "user";

            if (!allowedRoles.includes(role)) {
                return res.status(403).json({
                    message: "Access denied. You do not have permission."
                });
            }

            next();

        } catch (error) {
            res.status(500).json({
                message: "Server error",
                error: error.message
            });
        }
    };
};

export default authorizeRoles;
