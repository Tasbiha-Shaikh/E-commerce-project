import crypto from "crypto";

const now = Date.now();

const state = {
  users: [],
  products: [
    {
      _id: "prod_1",
      name: "Wireless Noise-Canceling Headphones",
      slug: "wireless-headphones",
      description: "Over-ear Bluetooth headphones with 30-hour battery life and rich studio sound.",
      price: 129.99,
      image: "",
      category: "Electronics",
      stock: 18,
      createdAt: new Date(now - 1000).toISOString(),
    },
    {
      _id: "prod_2",
      name: "Minimalist Mechanical Keyboard",
      slug: "mechanical-keyboard",
      description: "Compact 75% hot-swappable mechanical keyboard with tactile switches and aluminum frame.",
      price: 89.5,
      image: "",
      category: "Accessories",
      stock: 25,
      createdAt: new Date(now - 2000).toISOString(),
    },
    {
      _id: "prod_3",
      name: "Everyday Leather Backpack",
      slug: "leather-backpack",
      description: "Water-resistant full-grain leather backpack with padded 16-inch laptop sleeve.",
      price: 149.0,
      image: "",
      category: "Bags",
      stock: 12,
      createdAt: new Date(now - 3000).toISOString(),
    },
    {
      _id: "prod_4",
      name: "Insulated Stainless Tumbler",
      slug: "stainless-tumbler",
      description: "Double-wall vacuum insulated 20oz tumbler that keeps drinks hot or cold for hours.",
      price: 28.0,
      image: "",
      category: "Lifestyle",
      stock: 40,
      createdAt: new Date(now - 4000).toISOString(),
    },
  ],
  orders: [],
};

const newId = () => crypto.randomBytes(12).toString("hex");

/** In-memory fallback store used only when MongoDB is unreachable in dev. */
export const memoryStore = {
  users: {
    findByEmail: (email) =>
      state.users.find((u) => u.email === String(email).toLowerCase()) || null,
    create: ({ name, email, password }) => {
      const user = {
        _id: newId(),
        name,
        email: String(email).toLowerCase(),
        password,
        createdAt: new Date().toISOString(),
      };
      state.users.push(user);
      return user;
    },
  },
  products: {
    findAllSorted: () =>
      [...state.products].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      ),
    findBySlug: (slug) =>
      state.products.find((p) => p.slug === slug) || null,
    create: (data) => {
      if (!data.name || !data.slug || data.price == null) {
        throw new Error("name, slug, and price are required");
      }
      if (state.products.some((p) => p.slug === data.slug)) {
        throw new Error("Product slug already exists");
      }
      const product = {
        _id: newId(),
        description: "",
        image: "",
        category: "general",
        stock: 0,
        ...data,
        createdAt: new Date().toISOString(),
      };
      state.products.push(product);
      return product;
    },
  },
  orders: {
    create: ({ user, items, total, address }) => {
      const order = {
        _id: newId(),
        user,
        items,
        total,
        status: "pending",
        address,
        createdAt: new Date().toISOString(),
      };
      state.orders.push(order);
      return order;
    },
    findByUserSorted: (userId) =>
      state.orders
        .filter((o) => o.user === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  },
};
