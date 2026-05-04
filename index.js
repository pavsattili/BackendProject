import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import connectDB from "./database/db.js";
import { connectRedis } from "./database/redisClient.js";
import rateLimiter from "./middleware/rateLimiter.js";
import addressRoutes from "./routes/addressRoutes.js";
import authRouter from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";

dotenv.config({ override: true });

const app = express();

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running.",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/addresses", addressRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/products", productRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.use((err, _req, res, _next) => {
  console.error("Unhandled application error:", err);

  const statusCode =
    typeof err?.statusCode === "number"
      ? err.statusCode
      : typeof err?.status === "number"
        ? err.status
        : 500;

  const message =
    err?.type === "entity.parse.failed"
      ? "Invalid JSON in request body."
      : err?.message || "Something went wrong.";

  res.status(statusCode).json({
    success: false,
    message,
  });
});

const startServer = async () => {
  await connectDB();
  await connectRedis();

  const port = Number(process.env.PORT) || 5000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
  });
};

startServer();
