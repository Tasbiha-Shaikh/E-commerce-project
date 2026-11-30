import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";

const router = express.Router();

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role || "customer", name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role || "customer",
  phone: user.phone || "",
  savedAddress: user.savedAddress || {},
  wishlist: user.wishlist || [],
});

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const exists = isDbConnected()
      ? await User.findOne({ email: normalizedEmail })
      : memoryStore.users.findByEmail(normalizedEmail);
    if (exists) return res.status(400).json({ message: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const user = isDbConnected()
      ? await User.create({ name: name.trim(), email: normalizedEmail, password: hash })
      : memoryStore.users.create({ name: name.trim(), email: normalizedEmail, password: hash });

    res.status(201).json({
      token: signToken(user),
      user: sanitizeUser(user),
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = isDbConnected()
      ? await User.findOne({ email: normalizedEmail })
      : memoryStore.users.findByEmail(normalizedEmail);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      token: signToken(user),
      user: sanitizeUser(user),
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/me", protect, async (req, res) => {
  try {
    const user = isDbConnected()
      ? await User.findById(req.user.id).select("-password")
      : memoryStore.users.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: sanitizeUser(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.put("/profile", protect, async (req, res) => {
  try {
    const { name, phone, savedAddress } = req.body;
    const patch = {};
    if (name) patch.name = name.trim();
    if (phone !== undefined) patch.phone = phone;
    if (savedAddress) patch.savedAddress = savedAddress;

    const user = isDbConnected()
      ? await User.findByIdAndUpdate(req.user.id, patch, { new: true }).select("-password")
      : memoryStore.users.updateById(req.user.id, patch);

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: sanitizeUser(user) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
