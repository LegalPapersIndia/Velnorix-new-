import express from "express";
import {
  getProducts,
  getProductBySlug,
  getAllProductsAdmin,
  createProduct,
  updateProduct,
  updateProductStatus,
  deleteProduct,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadProductImages } from "../middleware/upload.js";

const router = express.Router();

// Admin (protected)
router.get("/admin/all", authMiddleware, getAllProductsAdmin);
router.post("/", authMiddleware, uploadProductImages, createProduct);
router.put("/:id", authMiddleware, uploadProductImages, updateProduct);
router.patch("/:id/status", authMiddleware, updateProductStatus);
router.delete("/:id", authMiddleware, deleteProduct);

// Public
router.get("/", getProducts);
router.get("/:slug", getProductBySlug);

export default router;