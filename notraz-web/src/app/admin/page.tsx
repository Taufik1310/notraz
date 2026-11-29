"use client";
import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";

type Dash = {
  active_products: number; categories: number; total_stock: number; clicks_30d: number;
  clicks_per_day: { day: string; total: number }[];
  top_products: { name: string; total: number }[];
  needs_attention: { id: number; name: string; stock: number; status: string }[];
};

export default function Overview() {
  const [d, setD] = useState<Dash | null>(null);
  useEffect(() => { adminFetch<Dash>("/dashboard").then(setD); }, []);
  if (!d) return <p>Memuat…</p>;

  const max = Math.max(1, ...d.clicks_per_day.map((c) => Number(c.total)));
  const stats: [string, number][] = [
    ["Produk aktif", d.active_products], ["Kategori", d.categories],
    ["Total stok", d.total_stock], ["Klik Buy Now (30 hari)", d.clicks_30d],
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold uppercase">Overview</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="bg-white p-4 shadow-sm">
            <p className="text-xs uppercase text-steel/60">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <section className="bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-sm font-bold uppercase">Klik per hari</h2>
        <div className="flex h-32 items-end gap-1">
          {d.clicks_per_day.map((c) => (
            <div key={c.day} title={`${c.day}: ${c.total}`} className="flex-1 bg-ink"
              style={{ height: `${(Number(c.total) / max) * 100}%` }} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold uppercase">Produk terlaris (klik)</h2>
          <ol className="space-y-1 text-sm">
            {d.top_products.map((t) => <li key={t.name} className="flex justify-between"><span>{t.name}</span><b>{t.total}</b></li>)}
          </ol>
        </section>
        <section className="bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold uppercase">Perlu tindakan (stok)</h2>
          <ul className="space-y-1 text-sm">
            {d.needs_attention.map((p) => (
              <li key={p.id} className="flex justify-between">
                <span>{p.name}</span>
                <b className={p.status === "sold_out" ? "text-red-600" : "text-amber-600"}>{p.stock}</b>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}