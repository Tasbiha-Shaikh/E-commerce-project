import express from "express";
import Product from "../models/Product.js";
import { protect } from "../middleware/auth.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const products = isDbConnected()
      ? await Product.find().sort({ createdAt: -1 })
      : memoryStore.products.findAllSorted();
    res.json(products);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const product = isDbConnected()
      ? await Product.findOne({ slug: req.params.slug })
      : memoryStore.products.findBySlug(req.params.slug);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Seed a demo product (protected — for dev only)
router.post("/", protect, async (req, res) => {
  try {
    const product = isDbConnected()
      ? await Product.create(req.body)
      : memoryStore.products.create(req.body);
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

export default router;