"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <Link href={`/product/${product.slug}`}>
        <img
          src={product.image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='22'%3ENo Image%3C/text%3E%3C/svg%3E"}
          alt={product.name}
        />
      </Link>
      <div className="body">
        <h3>{product.name}</h3>
        <div className="price">${product.price.toFixed(2)}</div>
        <button
          className="btn primary block"
          style={{ marginTop: "auto" }}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}