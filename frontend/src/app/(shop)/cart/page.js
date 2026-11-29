"use client";
import Link from "next/link";
import { useCart } from "../../../context/CartContext";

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
          <img src={item.image || "https://via.placeholder.com/80"} alt={item.name} />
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