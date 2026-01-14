import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import {
  createReview,
  getFreelancerReviews,
} from "../controllers/reviewController.js";

const router = express.Router();

// Client gives review
router.post(
  "/:projectId",
  protect,
  authorizeRoles("client"),
  createReview
);

// View freelancer reviews (public / protected)
router.get(
  "/freelancer/:freelancerId",
  protect,
  getFreelancerReviews
);

export default router;
