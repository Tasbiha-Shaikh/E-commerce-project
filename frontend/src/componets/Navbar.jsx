"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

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
        <Link href="/" className="logo">🛍️ Shoply</Link>
        <div>
          <Link href="/products">Products</Link>
          <Link href="/cart">
            Cart {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          {user ? (
            <>
              <span style={{ marginRight: "1rem" }}>Hi, {user.name}</span>
              <button className="btn danger" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}