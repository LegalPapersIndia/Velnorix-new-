import express from "express";
import {
  createApplication,
  getApplications,
  updateApplication,
  downloadCv,
  deleteApplication,
} from "../controllers/applicationController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadCv } from "../middleware/upload.js";
import { submitLimiter } from "../middleware/rateLimiters.js";

const router = express.Router();

// Public
router.post("/", submitLimiter, uploadCv, createApplication);

// Admin (protected)
router.get("/", authMiddleware, getApplications);
router.get("/:id/cv", authMiddleware, downloadCv);
router.patch("/:id", authMiddleware, updateApplication);
router.delete("/:id", authMiddleware, deleteApplication);

export default router;