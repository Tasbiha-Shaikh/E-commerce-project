"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();

  if (cart.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "4rem 0" }}>
        <h2>Your cart is empty</h2>
        <Link href="/products" className="btn primary" style={{ marginTop: "1rem" }}>
          Browse Products
        </Link>
      </div>
    );

  return (
    <>
      <h1 style={{ marginBottom: "1.5rem" }}>Shopping Cart</h1>
      {cart.map((item) => (
        <div className="cart-row" key={item._id}>
          <img src={item.image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3C/svg%3E"} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p style={{ color: "#2563eb" }}>${item.price.toFixed(2)}</p>
          </div>
          <input
            type="number"
            min="1"
            value={item.qty}
            onChange={(e) => updateQty(item._id, +e.target.value)}
            style={{ width: 60, padding: "0.4rem", borderRadius: 6, border: "1px solid #cbd5e1" }}
          />
          <button className="btn danger" onClick={() => removeFromCart(item._id)}>
            Remove
          </button>
        </div>
      ))}
      <div className="cart-total">
        <h2>Total: ${total.toFixed(2)}</h2>
        <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
          <button className="btn danger" onClick={clearCart}>Clear</button>
          <Link href="/checkout" className="btn primary">Checkout</Link>
        </div>
      </div>
    </>
  );
}