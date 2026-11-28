import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const normalizedEmail = email.toLowerCase();
    const exists = isDbConnected()
      ? await User.findOne({ email: normalizedEmail })
      : memoryStore.users.findByEmail(normalizedEmail);
    if (exists) return res.status(400).json({ message: "Email exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = isDbConnected()
      ? await User.create({ name, email: normalizedEmail, password: hash })
      : memoryStore.users.create({ name, email: normalizedEmail, password: hash });

    res.json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const normalizedEmail = email.toLowerCase();
    const user = isDbConnected()
      ? await User.findOne({ email: normalizedEmail })
      : memoryStore.users.findByEmail(normalizedEmail);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;