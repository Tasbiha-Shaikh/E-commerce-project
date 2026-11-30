import express from "express";
import Product from "../models/Product.js";
import Vendor from "../models/Vendor.js";
import { optionalAuth } from "../middleware/auth.js";
import { isDbConnected } from "../config/db.js";
import { memoryStore } from "../config/memoryStore.js";

const router = express.Router();

const slugify = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const filterAndSortProducts = (list, query) => {
  const {
    category,
    subCategory,
    vendor,
    maxPrice,
    minRating,
    inStock,
    flash,
    q,
    sort,
  } = query;

  let result = list.filter((p) => {
    if (category && category !== "All" && p.category !== category) return false;
    if (subCategory && subCategory !== "All" && p.subCategory !== subCategory) return false;
    if (vendor && vendor !== "All" && p.vendorId !== vendor) return false;
    if (maxPrice != null && Number(p.price) > Number(maxPrice)) return false;
    if (minRating != null && Number(p.rating) < Number(minRating)) return false;
    if (inStock === "true" && Number(p.stock) <= 0) return false;
    if (flash === "true" && !p.isFlash) return false;
    if (q) {
      const term = String(q).toLowerCase().trim();
      const hay = `${p.name} ${p.brand} ${p.category} ${p.subCategory}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });

  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  else if (sort === "bestselling") result.sort((a, b) => (b.sold || 0) - (a.sold || 0));

  return result;
};

router.get("/", async (req, res) => {
  try {
    const rawProducts = isDbConnected()
      ? await Product.find().lean()
      : memoryStore.products.findAll();

    const filtered = filterAndSortProducts(rawProducts, req.query);
    res.json(filtered);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const param = req.params.slug;
    let product = null;
    if (isDbConnected()) {
      const orQuery = [{ slug: param }];
      if (/^[0-9a-fA-F]{24}$/.test(param)) orQuery.push({ _id: param });
      if (!Number.isNaN(Number(param))) orQuery.push({ legacyId: Number(param) });
      product = await Product.findOne({ $or: orQuery }).lean();
    } else {
      product = memoryStore.products.findByIdentifier(param);
    }

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/", optionalAuth, async (req, res) => {
  try {
    const { name, category, subCategory, brand, vendorId, price, comparePrice, stock, variants, image, desc } = req.body;
    if (!name || price == null) {
      return res.status(400).json({ message: "Product name and price are required" });
    }

    const legacyId = Date.now();
    const slug = req.body.slug || `${slugify(name)}-${legacyId}`;
    const parsedVariants = Array.isArray(variants)
      ? variants
      : String(variants || "Standard")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    if (isDbConnected()) {
      const vendor = await Vendor.findOne({ vendorId: vendorId || "v1" });
      const descriptionText =
        desc ||
        `Brand new ${name} by ${brand || "MarketPro"}, fulfilled directly by ${vendor?.name || "Verified Vendor"}.`;
      const product = await Product.create({
        legacyId,
        name,
        slug,
        category: category || "Electronics",
        subCategory: subCategory || "General",
        brand: brand || "MarketPro",
        vendorId: vendorId || "v1",
        price: Number(price),
        comparePrice: Number(comparePrice || 0),
        compareAtPrice: comparePrice ? Number(comparePrice) : null,
        stock: Number(stock ?? 10),
        rating: 5.0,
        reviewsCount: 1,
        numReviews: 1,
        sold: 0,
        isFlash: false,
        variants: parsedVariants.length ? parsedVariants : ["Standard"],
        image:
          image ||
          `https://placehold.co/600x450/f85606/ffffff?text=${encodeURIComponent(name)}`,
        desc: descriptionText,
        description: descriptionText,
      });
      return res.status(201).json(product);
    }

    const product = memoryStore.products.create({
      ...req.body,
      variants: parsedVariants.length ? parsedVariants : ["Standard"],
    });
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.delete("/:id", optionalAuth, async (req, res) => {
  try {
    const id = req.params.id;
    if (isDbConnected()) {
      const orQuery = [{ slug: id }];
      if (/^[0-9a-fA-F]{24}$/.test(id)) orQuery.push({ _id: id });
      if (!Number.isNaN(Number(id))) orQuery.push({ legacyId: Number(id) });
      const removed = await Product.findOneAndDelete({ $or: orQuery });
      if (!removed) return res.status(404).json({ message: "Product not found" });
      return res.json({ deleted: true, product: removed });
    }

    const removed = memoryStore.products.deleteById(id);
    if (!removed) return res.status(404).json({ message: "Product not found" });
    res.json({ deleted: true, product: removed });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/:slug/reviews", optionalAuth, async (req, res) => {
  try {
    const { rating, comment, userName } = req.body;
    if (!comment?.trim()) {
      return res.status(400).json({ message: "Review comment is required" });
    }

    const reviewAuthor = userName || req.user?.name || "Verified Buyer";
    const numRating = Math.min(5, Math.max(1, Number(rating) || 5));

    if (isDbConnected()) {
      const param = req.params.slug;
      const orQuery = [{ slug: param }];
      if (/^[0-9a-fA-F]{24}$/.test(param)) orQuery.push({ _id: param });
      if (!Number.isNaN(Number(param))) orQuery.push({ legacyId: Number(param) });
      const product = await Product.findOne({ $or: orQuery });
      if (!product) return res.status(404).json({ message: "Product not found" });

      product.reviews.unshift({
        user: req.user?.id || null,
        userName: reviewAuthor,
        rating: numRating,
        comment: comment.trim(),
      });
      const count = (product.reviewsCount || 0) + 1;
      const avg =
        product.reviewsCount > 0
          ? (product.rating * product.reviewsCount + numRating) / count
          : numRating;
      product.reviewsCount = count;
      product.numReviews = count;
      product.rating = Number(avg.toFixed(1));
      await product.save();
      return res.status(201).json(product);
    }

    const product = memoryStore.products.addReview(req.params.slug, {
      user: req.user?.id || null,
      userName: reviewAuthor,
      rating: numRating,
      comment: comment.trim(),
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(201).json(product);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
