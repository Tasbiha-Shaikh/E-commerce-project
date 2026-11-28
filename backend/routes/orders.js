import express from "express";
import Order from "../models/Order.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, total, address } = req.body;
    if (!items?.length || !address)
      return res.status(400).json({ message: "Missing fields" });

    const order = await Order.create({
      user: req.user.id,
      items,
      total,
      address,
    });
    res.status(201).json(order);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/my", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({
    createdAt: -1,
  });
  res.json(orders);
});

export default router;