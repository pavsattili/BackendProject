import { Router } from "express";
import {
  createAddress,
  deleteAddress,
  getMyAddresses,
  updateAddress,
} from "../controllers/addressController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware);
router.post("/", createAddress);
router.get("/", getMyAddresses);
router.put("/:addressId", updateAddress);
router.delete("/:addressId", deleteAddress);

export default router;
