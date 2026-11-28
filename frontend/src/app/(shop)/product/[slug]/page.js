import { api } from "@/lib/api";
import AddToCartButton from "./AddToCartButton";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProductDetail({ params }) {
  let product;
  try {
    product = await api.getProduct(params.slug);
  } catch {
    notFound();
  }
  if (!product) notFound();

  return (
    <div className="detail">
      <img
        src={product.image || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='28'%3ENo Image%3C/text%3E%3C/svg%3E"}
        alt={product.name}
      />
      <div>
        <h1>{product.name}</h1>
        <p style={{ color: "#64748b" }}>{product.category}</p>
        <div className="price">${product.price.toFixed(2)}</div>
        <p style={{ lineHeight: 1.6, marginBottom: "1.5rem" }}>
          {product.description || "No description."}
        </p>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}