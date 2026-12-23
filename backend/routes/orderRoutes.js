import express from "express";
import {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { submitLimiter } from "../middleware/rateLimiters.js";

const router = express.Router();

// Public
router.post("/", submitLimiter, createOrder);

// Admin (protected)
router.get("/", authMiddleware, getOrders);
router.patch("/:id", authMiddleware, updateOrder);
router.delete("/:id", authMiddleware, deleteOrder);

export default router;