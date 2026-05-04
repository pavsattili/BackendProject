import { Router } from "express";
import { createPayment, getMyPayments } from "../controllers/paymentController.js";
import { verifyPayment } from "../controllers/verifyPaymentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware);
router.post("/", createPayment);
router.get("/", getMyPayments);
router.post("/verify", verifyPayment);

export default router;
