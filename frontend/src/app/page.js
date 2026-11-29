import Link from "next/link";
import { api } from "../lib/api";
import ProductCard from "../components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products = [];
  try {
    products = await api.getProducts();
  } catch {}

  return (
    <>
      <section className="hero">
        <h1>Elevate Your Everyday</h1>
        <p>Discover our curated collection of premium products.</p>
        <Link href="/products" className="btn primary" style={{ background: "#fff", color: "#1e1b4b", padding: "0.8rem 2rem" }}>Shop Now</Link>
      </section>
      <h2 style={{ margin: "0 0 1.5rem", fontSize: "1.8rem", fontWeight: "700" }}>Featured Products</h2>
      <div className="grid">
        {products.slice(0, 8).map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
        {products.length === 0 && (
          <p>No products yet. Run <code>npm run seed</code> in the backend.</p>
        )}
      </div>
    </>
  );
}