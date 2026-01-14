import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", authMiddleware, (req, res) => {
    res.json({ message: "Profile data accessed", user: req.user });
});

router.get("/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "Admin panel accessed", user: req.user });
});

export default router;
