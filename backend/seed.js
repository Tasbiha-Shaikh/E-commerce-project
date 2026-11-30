import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Product from "./models/Product.js";
import Vendor from "./models/Vendor.js";
import User from "./models/User.js";
import Settings from "./models/Settings.js";
import {
  DEFAULT_COMMISSION_RATE,
  SEED_COUPONS,
  SEED_PRODUCTS,
  SEED_VENDORS,
} from "./data/seedData.js";

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected for Seeding");

    await Vendor.deleteMany({});
    await Vendor.insertMany(
      SEED_VENDORS.map((v) => ({
        vendorId: v.id,
        name: v.name,
        slug: v.slug,
        rating: v.rating,
        sales: v.sales,
        wallet: v.wallet,
        status: v.status,
        badge: v.badge,
      }))
    );

    await Product.deleteMany({});
    await Product.insertMany(SEED_PRODUCTS);

    await Settings.findOneAndUpdate(
      { key: "marketplace" },
      {
        key: "marketplace",
        commissionRate: DEFAULT_COMMISSION_RATE,
        coupons: SEED_COUPONS,
      },
      { upsert: true, new: true }
    );

    const existingCustomer = await User.findOne({ email: "alex@marketpro.com" });
    if (!existingCustomer) {
      await User.create({
        name: "Alex Morgan",
        email: "alex@marketpro.com",
        password: await bcrypt.hash("password123", 10),
        role: "customer",
        phone: "+1 (555) 234-8910",
        savedAddress: {
          fullName: "Alex Morgan",
          phone: "+1 (555) 234-8910",
          street: "742 Evergreen Terrace, Suite 4B",
          city: "San Francisco",
          state: "CA",
          postalCode: "94107",
          country: "United States",
        },
      });
    }

    const existingAdmin = await User.findOne({ email: "admin@marketpro.com" });
    if (!existingAdmin) {
      await User.create({
        name: "Super Admin",
        email: "admin@marketpro.com",
        password: await bcrypt.hash("admin123", 10),
        role: "admin",
        phone: "+1 (555) 900-1111",
      });
    }

    console.log(
      `✅ Seeded ${SEED_VENDORS.length} vendors, ${SEED_PRODUCTS.length} products, settings, and demo accounts!`
    );
    await mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDB();
