import express from "express";
import {
  applyToProject,
  getApplicationsForProject,
  acceptApplication,
  rejectApplication,
} from "../controllers/applicationController.js";

import { protect } from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// Freelancer applies
router.post(
  "/:projectId/apply",
  protect,
  authorizeRoles("freelancer"),
  applyToProject
);

// Client views applications
router.get(
  "/project/:projectId",
  protect,
  authorizeRoles("client"),
  getApplicationsForProject
);

// Client accepts application
router.put(
  "/accept/:applicationId",
  protect,
  authorizeRoles("client"),
  acceptApplication
);

// Client rejects application
router.put(
  "/reject/:applicationId",
  protect,
  authorizeRoles("client"),
  rejectApplication
);

export default router;
