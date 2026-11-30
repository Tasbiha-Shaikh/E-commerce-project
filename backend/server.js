import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, isDbConnected } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import vendorRoutes from "./routes/vendors.js";
import marketplaceRoutes from "./routes/marketplace.js";

dotenv.config();
await connectDB();

const app = express();
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:3000",
  "http://127.0.0.1:3000",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/marketplace", marketplaceRoutes);

app.get("/api/health", (_, res) =>
  res.json({ ok: true, dbConnected: isDbConnected(), mode: isDbConnected() ? "mongodb" : "memory" })
);

app.get("/", (_, res) => res.json({ ok: true, service: "MarketPro API" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 MarketPro Server running on port ${PORT}`)
);
