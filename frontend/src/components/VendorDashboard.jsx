"use client";
import { useMemo, useState } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { fmt, getProductId } from "../data/constants";

export default function VendorDashboard() {
  const {
    categories,
    vendors,
    products,
    orders,
    addVendorProduct,
    removeVendorProduct,
    updateSubOrderStatus,
    requestVendorPayout,
    showToast,
  } = useMarketplace();

  const [activeVendorId, setActiveVendorId] = useState("v1");
  const [form, setForm] = useState({
    name: "",
    category: categories[0]?.name || "Electronics",
    brand: "",
    price: "",
    comparePrice: "",
    stock: "",
    variants: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const activeVendor = useMemo(
    () =>
      vendors.find((v) => (v.id || v.vendorId) === activeVendorId) ||
      vendors[0] || { id: "v1", name: "NovaTech Official", wallet: 0 },
    [vendors, activeVendorId]
  );

  const vProducts = useMemo(
    () => products.filter((p) => p.vendorId === activeVendorId),
    [products, activeVendorId]
  );

  const vOrders = useMemo(() => {
    const subs = [];
    orders.forEach((o) => {
      (o.subOrders || []).forEach((s) => {
        if (s.vendorId === activeVendorId) subs.push(s);
      });
    });
    return subs;
  }, [orders, activeVendorId]);

  const lowStockCount = vProducts.filter((p) => Number(p.stock) <= 5).length;

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addVendorProduct({
        name: form.name,
        category: form.category,
        brand: form.brand,
        vendorId: activeVendorId,
        price: parseFloat(form.price),
        comparePrice: parseFloat(form.comparePrice) || 0,
        stock: parseInt(form.stock, 10) || 10,
        variants: form.variants.trim()
          ? form.variants.split(",").map((s) => s.trim())
          : ["Standard"],
      });
      setForm({
        name: "",
        category: categories[0]?.name || "Electronics",
        brand: "",
        price: "",
        comparePrice: "",
        stock: "",
        variants: "",
      });
    } catch (err) {
      showToast(err.message || "Failed to publish product", "warn");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-brand-100 text-brand-600 text-xs font-black">
              VENDOR SELLER CENTER
            </span>
            <select
              value={activeVendorId}
              onChange={(e) => setActiveVendorId(e.target.value)}
              className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold outline-none"
            >
              {vendors.map((v) => {
                const vid = v.id || v.vendorId;
                return (
                  <option key={vid} value={vid}>
                    {v.name}
                  </option>
                );
              })}
            </select>
          </div>
          <h1 className="text-2xl font-black mt-1">
            Store Analytics, Products &amp; Split Orders
          </h1>
          <p className="text-xs text-slate-500">
            Manage inventory, fulfill vendor-split sub-orders, and request wallet payouts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => requestVendorPayout(activeVendorId)}
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider shadow-md self-start sm:self-auto"
        >
          Request Payout
        </button>
      </div>

      {/* Vendor KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Net Wallet Balance</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">
            {fmt(activeVendor.wallet)}
          </p>
          <span className="text-[11px] text-slate-500">After 10% platform commission</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Vendor Sub-Orders</p>
          <p className="text-2xl font-black mt-1">{vOrders.length}</p>
          <span className="text-[11px] text-brand-500 font-semibold">
            Auto-split at checkout
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Active Store SKUs</p>
          <p className="text-2xl font-black mt-1">{vProducts.length}</p>
          <span className="text-[11px] text-slate-500">Live on marketplace</span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Low Stock Alerts</p>
          <p className="text-2xl font-black text-amber-500 mt-1">{lowStockCount}</p>
          <span className="text-[11px] text-slate-500">Items with &le; 5 units</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Add New Product to Store */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 self-start">
          <h2 className="text-base font-black mb-4">+ Add New Product Listing</h2>
          <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-500 uppercase mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Pro Studio Condenser Mic"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Brand</label>
                <input
                  type="text"
                  required
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Sony / Nike"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">
                  Price ($)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="129.99"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">
                  Compare ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.comparePrice}
                  onChange={(e) => setForm({ ...form, comparePrice: e.target.value })}
                  placeholder="169.99"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Stock</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="25"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-500 uppercase mb-1">
                Variants (Comma-separated)
              </label>
              <input
                type="text"
                value={form.variants}
                onChange={(e) => setForm({ ...form, variants: e.target.value })}
                placeholder="Black, Silver, Midnight Blue"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-extrabold uppercase tracking-wider"
            >
              {submitting ? "Publishing..." : "Publish Product"}
            </button>
          </form>
        </div>

        {/* Vendor Sub-Orders & Store Catalog */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-black">Incoming Vendor Sub-Orders</h2>
            </div>
            <div className="p-6 space-y-3">
              {vOrders.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No incoming sub-orders for {activeVendor.name} yet. Place a customer order to
                  see live order splitting!
                </p>
              ) : (
                vOrders.map((s) => (
                  <div
                    key={s.subId}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs"
                  >
                    <div>
                      <span className="font-black text-brand-500">{s.subId}</span> &bull;{" "}
                      <strong>{s.customer}</strong>
                      <p className="text-slate-500 mt-0.5">
                        {(s.itemSummaries || []).join(", ")}
                      </p>
                      <p className="text-[11px] text-emerald-600 font-bold mt-0.5">
                        Net Earning: {fmt(s.netEarning)} (Commission: {fmt(s.commission)})
                      </p>
                    </div>
                    <select
                      value={s.status}
                      onChange={(e) => updateSubOrderStatus(s.subId, e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold"
                    >
                      {["Confirmed", "Processing", "Shipped", "Delivered"].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-black">Store Inventory</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 uppercase text-slate-400">
                  <tr>
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {vProducts.map((p) => {
                    const pid = getProductId(p);
                    return (
                      <tr key={pid}>
                        <td className="py-3 px-4 font-bold">{p.name}</td>
                        <td className="py-3 px-4 font-black text-brand-500">{fmt(p.price)}</td>
                        <td className="py-3 px-4 font-mono">{p.stock}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => removeVendorProduct(pid)}
                            className="text-rose-500 font-bold hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
