"use client";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");
    if (!localStorage.getItem("token")) {
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      await api.placeOrder({
        items: cart.map((i) => ({
          product: i._id,
          name: i.name,
          price: i.price,
          qty: i.qty,
        })),
        total,
        address,
      });
      clearCart();
      alert("Order placed successfully!");
      router.push("/products");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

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
    <form className="form" onSubmit={placeOrder}>
      <h2>Checkout</h2>
      <p style={{ marginBottom: "1rem" }}>Total: <strong>${total.toFixed(2)}</strong></p>
      <div className="field">
        <label>Shipping Address</label>
        <textarea
          rows="3"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>
      {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}
      <button className="btn primary block" disabled={loading}>
        {loading ? "Processing..." : "Place Order"}
      </button>
    </form>
  );
}