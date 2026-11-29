import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";

const products = [
  {
    name: "Wireless Headphones",
    slug: "wireless-headphones",
    description: "Premium noise-cancelling over-ear headphones with 30h battery.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    category: "electronics",
    stock: 25,
  },
  {
    name: "Smart Watch",
    slug: "smart-watch",
    description: "Fitness tracker with heart rate, GPS, and 7-day battery.",
    price: 149.5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    category: "electronics",
    stock: 40,
  },
  {
    name: "Running Shoes",
    slug: "running-shoes",
    description: "Lightweight breathable sneakers for daily runs.",
    price: 89.0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    category: "fashion",
    stock: 60,
  },
  {
    name: "Leather Backpack",
    slug: "leather-backpack",
    description: "Handcrafted full-grain leather backpack with laptop sleeve.",
    price: 129.0,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    category: "fashion",
    stock: 15,
  },
  {
    name: "Coffee Maker",
    slug: "coffee-maker",
    description: "Programmable drip coffee maker with thermal carafe.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    category: "home",
    stock: 30,
  },
  {
    name: "Bluetooth Speaker",
    slug: "bluetooth-speaker",
    description: "Portable waterproof speaker with 360° sound.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    category: "electronics",
    stock: 50,
  },
  {
    name: "Sunglasses",
    slug: "sunglasses",
    description: "Polarized UV400 sunglasses with metal frame.",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    category: "fashion",
    stock: 80,
  },
  {
    name: "Desk Lamp",
    slug: "desk-lamp",
    description: "LED desk lamp with adjustable brightness and USB charging.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    category: "home",
    stock: 45,
  },
  {
    name: "Mechanical Keyboard",
    slug: "mechanical-keyboard",
    description: "RGB mechanical keyboard with hot-swappable switches.",
    price: 119.0,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    category: "electronics",
    stock: 20,
  },
  {
    name: "Water Bottle",
    slug: "water-bottle",
    description: "Insulated stainless steel bottle, keeps cold 24h.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    category: "home",
    stock: 100,
  },
  {
    name: "Yoga Mat",
    slug: "yoga-mat",
    description: "Non-slip eco-friendly yoga mat with carrying strap.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600",
    category: "sports",
    stock: 35,
  },
  {
    name: "Denim Jacket",
    slug: "denim-jacket",
    description: "Classic fit denim jacket with button front.",
    price: 79.0,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600",
    category: "fashion",
    stock: 25,
  },
];

const run = async () => {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log(`✅ Seeded ${products.length} products`);
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});