
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Protected route - accessible to logged-in users
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Welcome! You accessed a protected route.",
        user: req.user
    });
});

// Admin-only route
router.get(
    "/admin",
    authMiddleware,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! You have access to this route."
        });
    }
);

export default router;
