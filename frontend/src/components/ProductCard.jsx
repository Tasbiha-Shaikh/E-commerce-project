"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <Link href={`/product/${product.slug}`}>
        <img
          src={product.image || "https://via.placeholder.com/400"}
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