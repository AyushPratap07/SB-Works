import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import { submitWork, completeProject } from "../controllers/workController.js";

const router = express.Router();

// Freelancer submits work
router.post(
  "/submit/:projectId",
  protect,
  authorizeRoles("freelancer"),
  submitWork
);

// Client completes project
router.put(
  "/complete/:projectId",
  protect,
  authorizeRoles("client"),
  completeProject
);

export default router;
