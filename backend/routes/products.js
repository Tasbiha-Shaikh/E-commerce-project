import express from "express";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

router.get("/:slug", async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

// Seed a demo product (protected — for dev only)
router.post("/", protect, async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

export default router;