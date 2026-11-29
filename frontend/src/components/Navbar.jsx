"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [user, setUser] = useState(null);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="inner">
        {/* Brand Logo */}
        <Link href="/" className="logo">✦ Aura</Link>

        {/* Main Navigation Links */}
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        {/* User Actions & Cart */}
        <div className="nav-actions">
          <Link href="/cart" className="cart-link">
            Cart {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "0.9rem", fontWeight: "500", color: "var(--text-main)" }}>
                Hi, {user.name}
              </span>
              <button className="btn" onClick={logout} style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Link href="/login" style={{ fontWeight: "500", fontSize: "0.95rem", color: "var(--text-main)", textDecoration: "none" }}>
                Log in
              </Link>
              <Link href="/register" className="btn primary" style={{ padding: "0.5rem 1.2rem" }}>
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}