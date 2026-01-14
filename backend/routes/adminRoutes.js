import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import {
  getAllUsers,
  toggleUserStatus,
  getAllProjects,
  adminDeleteProject,
  getAllReviews,
  adminDeleteReview,
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, authorizeRoles("admin"));

// Users
router.get("/users", getAllUsers);
router.put("/users/:userId/block", toggleUserStatus);

// Projects
router.get("/projects", getAllProjects);
router.delete("/projects/:projectId", adminDeleteProject);

// Reviews
router.get("/reviews", getAllReviews);
router.delete("/reviews/:reviewId", adminDeleteReview);

export default router;
