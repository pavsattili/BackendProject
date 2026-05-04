import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";
import imageMiddleware from "../middleware/imageMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = Router();

router.get("/", getProducts);
router.get("/:productId", getProductById);
router.post("/", authMiddleware, upload.single("image"), imageMiddleware, createProduct);
router.put("/:productId", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:productId", authMiddleware, adminMiddleware, deleteProduct);

export default router;
