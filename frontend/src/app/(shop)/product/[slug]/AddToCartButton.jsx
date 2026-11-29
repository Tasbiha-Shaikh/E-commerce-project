"use client";
import { useState } from "react";
import { useCart } from "../../../../context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handle = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button className="btn primary" onClick={handle}>
      {added ? "✓ Added!" : "Add to Cart"}
    </button>
  );
}