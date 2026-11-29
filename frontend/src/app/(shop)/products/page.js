import { api } from "../../../lib/api";
import ProductCard from "../../../components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await api.getProducts().catch(() => []);

  return (
    <>
      <h1 style={{ marginBottom: "1.5rem" }}>All Products</h1>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
        {products.length === 0 && <p>No products found.</p>}
      </div>
    </>
  );
}