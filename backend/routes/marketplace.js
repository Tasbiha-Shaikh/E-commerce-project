import express from "express";
import Product from "../models/Product.js";
import Vendor from "../models/Vendor.js";
import Order from "../models/Order.js";
import Settings from "../models/Settings.js";
import Newsletter from "../models/Newsletter.js";
import ContactMessage from "../models/ContactMessage.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";
import { CATEGORIES, DEFAULT_COMMISSION_RATE, SEED_COUPONS } from "../data/seedData.js";

const router = express.Router();

router.get("/bootstrap", async (_req, res) => {
  try {
    if (isDbConnected()) {
      const [products, vendors, orders, settings] = await Promise.all([
        Product.find().lean(),
        Vendor.find().lean(),
        Order.find().sort({ createdAt: -1 }).lean(),
        Settings.findOne({ key: "marketplace" }).lean(),
      ]);
      return res.json({
        categories: CATEGORIES,
        vendors: vendors.map((v) => ({ ...v, id: v.vendorId || v.id })),
        products,
        orders,
        commissionRate: settings?.commissionRate ?? DEFAULT_COMMISSION_RATE,
        coupons: settings?.coupons?.length ? settings.coupons : SEED_COUPONS,
      });
    }

    const settings = memoryStore.settings.get();
    res.json({
      categories: settings.categories,
      vendors: memoryStore.vendors.findAll(),
      products: memoryStore.products.findAll(),
      orders: memoryStore.orders.findAll(),
      commissionRate: settings.commissionRate,
      coupons: settings.coupons,
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.put("/commission", async (req, res) => {
  try {
    const rate = Math.min(50, Math.max(1, Number(req.body.commissionRate) || 10));
    if (isDbConnected()) {
      await Settings.findOneAndUpdate(
        { key: "marketplace" },
        { commissionRate: rate },
        { upsert: true }
      );
      return res.json({ commissionRate: rate });
    }
    const updated = memoryStore.settings.setCommissionRate(rate);
    res.json({ commissionRate: updated });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/newsletter", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return res.status(400).json({ message: "Valid email is required" });
    }

    if (isDbConnected()) {
      await Newsletter.findOneAndUpdate({ email }, { email }, { upsert: true });
      return res.status(201).json({ email, subscribed: true });
    }

    res.status(201).json(memoryStore.newsletter.subscribe(email));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }

    const msg = isDbConnected()
      ? await ContactMessage.create({ name, email, subject, message })
      : memoryStore.contact.create({ name, email, subject, message });

    res.status(201).json(msg);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/contact", async (_req, res) => {
  try {
    const messages = isDbConnected()
      ? await ContactMessage.find().sort({ createdAt: -1 }).lean()
      : memoryStore.contact.findAll();
    res.json(messages);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
