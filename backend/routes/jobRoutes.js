import express from "express";
import {
  getJobs,
  getJobBySlug,
  getAllJobsAdmin,
  createJob,
  updateJob,
  updateJobStatus,
  deleteJob,
} from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadJobPoster } from "../middleware/upload.js";

const router = express.Router();

// Admin (protected)
router.get("/admin/all", authMiddleware, getAllJobsAdmin);
router.post("/", authMiddleware, uploadJobPoster, createJob);
router.put("/:id", authMiddleware, uploadJobPoster, updateJob);
router.patch("/:id/status", authMiddleware, updateJobStatus);
router.delete("/:id", authMiddleware, deleteJob);

// Public
router.get("/", getJobs);
router.get("/:slug", getJobBySlug);

export default router;