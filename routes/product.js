import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Routes
router.get("/health", (req, res) => res.json({ ok: true }));
router.post("/", createProduct);         // Create product
router.get("/", getProducts);            // Get all products
router.get("/:id", getProductById);      // Get single product
router.put("/:id", updateProduct);       // Update product
router.delete("/:id", deleteProduct);    // Delete product

export default router;
