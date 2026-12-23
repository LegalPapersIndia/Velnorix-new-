import express from "express";
import {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry,
} from "../controllers/enquiryController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { submitLimiter } from "../middleware/rateLimiters.js";

const router = express.Router();

// Public
router.post("/", submitLimiter, createEnquiry);

// Admin (protected)
router.get("/", authMiddleware, getEnquiries);
router.patch("/:id", authMiddleware, updateEnquiry);
router.delete("/:id", authMiddleware, deleteEnquiry);

export default router;