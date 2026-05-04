import { createClient } from "redis";

let client = null;

export const getRedis = () => client;

export const connectRedis = async () => {
  try {
    if (!process.env.REDIS_URL) {
      throw new Error("REDIS_URL is missing in environment variables.");
    }

    client = createClient({ url: process.env.REDIS_URL });
    client.on("error", (err) => {
      console.error("Redis client error:", err.message);
    });

    await client.connect();
    await client.ping();
    console.log("Redis connected successfully.");
  } catch (error) {
    console.error("Redis connection failed:", error.message);
    process.exit(1);
  }
};
