"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { cart } = useCart();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const syncUser = () => {
      try {
        const u = localStorage.getItem("user");
        setUser(u ? JSON.parse(u) : null);
      } catch {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener("auth-change", syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("auth-change", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, [pathname]);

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