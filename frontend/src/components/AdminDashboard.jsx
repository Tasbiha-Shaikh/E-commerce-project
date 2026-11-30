"use client";
import { useEffect, useState } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { fmt } from "../data/constants";

export default function AdminDashboard() {
  const {
    vendors,
    orders,
    coupons,
    commissionRate,
    toggleVendorStatus,
    saveCommissionRate,
    showToast,
  } = useMarketplace();

  const [rateInput, setRateInput] = useState(commissionRate);

  useEffect(() => {
    setRateInput(commissionRate);
  }, [commissionRate]);

  const totalGmv = orders.reduce((s, o) => s + Number(o.grandTotal || 0), 0);
  const totalComm = orders.reduce(
    (s, o) =>
      s + (o.subOrders || []).reduce((acc, sub) => acc + Number(sub.commission || 0), 0),
    0
  );

  const exportOrdersCSV = () => {
    const rows = [
      ["MasterOrderID", "Customer", "Payment", "GrandTotal", "Date"],
      ...orders.map((o) => [
        o.masterId,
        o.customer,
        o.payment,
        o.grandTotal,
        new Date(o.createdAt || Date.now()).toLocaleDateString(),
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "marketpro-orders-report.csv";
    a.click();
    showToast("CSV Report Downloaded!");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-700 text-xs font-black">
            PLATFORM SUPER ADMIN
          </span>
          <h1 className="text-2xl font-black mt-1">
            Marketplace Governance, Commissions &amp; Vendors
          </h1>
          <p className="text-xs text-slate-500">
            Approve/suspend vendors, adjust platform commission rate, manage coupons, and export
            CSV reports.
          </p>
        </div>

        <button
          type="button"
          onClick={exportOrdersCSV}
          className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold uppercase tracking-wider self-start sm:self-auto"
        >
          ⬇ Export Orders CSV
        </button>
      </div>

      {/* Platform Analytics KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Total Platform GMV</p>
          <p className="text-2xl font-black text-brand-500 mt-1">{fmt(totalGmv)}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">
            Platform Commission Earned
          </p>
          <p className="text-2xl font-black text-emerald-600 mt-1">{fmt(totalComm)}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Registered Vendors</p>
          <p className="text-2xl font-black mt-1">{vendors.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-400">Total Master Orders</p>
          <p className="text-2xl font-black mt-1">{orders.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vendor Approval & Suspension Table */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-black">
              Vendor Management &amp; Approval Workflow
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 uppercase text-slate-400">
                <tr>
                  <th className="py-3 px-4">Store Name</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4">Wallet</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Governance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {vendors.map((v) => {
                  const vid = v.id || v.vendorId;
                  return (
                    <tr key={vid}>
                      <td className="py-3 px-4 font-extrabold">{v.name}</td>
                      <td className="py-3 px-4 text-amber-500 font-bold">★ {v.rating}</td>
                      <td className="py-3 px-4 font-mono">{fmt(v.wallet)}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            v.status === "approved"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {v.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleVendorStatus(vid)}
                          className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold hover:bg-brand-500 hover:text-white transition-colors"
                        >
                          {v.status === "approved" ? "Suspend" : "Approve"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Commission & Coupon Settings */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-black mb-3">Commission Rate Settings</h2>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={rateInput}
                onChange={(e) => setRateInput(Number(e.target.value))}
                min="1"
                max="50"
                className="w-24 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-black"
              />
              <span className="text-sm font-bold">% per sale</span>
              <button
                type="button"
                onClick={() => saveCommissionRate(rateInput)}
                className="ml-auto px-4 py-2 rounded-xl bg-brand-500 text-white text-xs font-bold"
              >
                Save
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-black mb-3">Active Promo Coupons</h2>
            <div className="space-y-2 text-xs">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 font-bold"
                >
                  <span className="text-brand-500">{c.code}</span>
                  <span>
                    {c.type === "percentage" ? `${c.value}% OFF` : `$${c.value} OFF`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
