import Link from "next/link";

export const metadata = {
  title: "About Us — Aura",
};

export default function AboutPage() {
  return (
    <div style={{ background: "#fff", padding: "4rem 2rem", borderRadius: "16px", border: "1px solid var(--border-color)", maxWidth: "800px", margin: "2rem auto" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1.5rem", textAlign: "center", letterSpacing: "-0.5px" }}>
        Our Story
      </h1>
      <p style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "var(--text-muted)", marginBottom: "1.5rem", textAlign: "center" }}>
        Founded in 2024, Aura was born from a simple idea: shopping for premium products should be effortless, beautiful, and transparent.
      </p>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginTop: "3rem" }}>
        <div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Curated Quality</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.6" }}>
            We don't just sell products; we curate experiences. Every item in our catalog is hand-picked by our team to ensure it meets our strict standards of quality and design.
          </p>
        </div>
        <div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Customer First</h2>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.6" }}>
            Your satisfaction is our top priority. From seamless checkout to lightning-fast shipping and hassle-free returns, we are here for you every step of the way.
          </p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <Link href="/products" className="btn primary" style={{ padding: "1rem 2.5rem", fontSize: "1.05rem" }}>
          Explore Our Collection
        </Link>
      </div>
    </div>
  );
}