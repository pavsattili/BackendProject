import { Router } from "express";
import { getUserById, getUsers } from "../controllers/userController.js";
import adminMiddleware from "../middleware/adminMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware, adminMiddleware);
router.get("/", getUsers);
router.get("/:userId", getUserById);

export default router;
