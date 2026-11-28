import express from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/auth.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, total, address } = req.body;
    if (!items?.length || !address || total == null)
      return res.status(400).json({ message: "Missing fields" });

    const payload = {
      user: req.user.id,
      items,
      total,
      address,
    };
    const order = isDbConnected()
      ? await Order.create(payload)
      : memoryStore.orders.create(payload);
    res.status(201).json(order);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/my", protect, async (req, res) => {
  try {
    const orders = isDbConnected()
      ? await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
      : memoryStore.orders.findByUserSorted(req.user.id);
    res.json(orders);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;