"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import { rupiah, type Product } from "@/lib/api";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const load = useCallback(
    () => adminFetch<{ data: Product[] }>(`/products?search=${encodeURIComponent(search)}`).then((r) => setItems(r.data)),
    [search]
  );
  useEffect(() => { load(); }, [load]);

  async function remove(id: number) {
    if (!confirm("Hapus produk ini?")) return;
    await adminFetch<void>(`/products/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold uppercase">Products</h1>
        <Link href="/admin/products/new" className="bg-ink px-4 py-2 text-sm font-bold uppercase text-paper">+ Produk</Link>
      </div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari…"
        aria-label="Cari produk" className="mb-4 w-full max-w-sm border border-steel/30 px-3 py-2 text-sm" />
      <div className="overflow-x-auto bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b text-xs uppercase text-steel/60">
            <tr><th className="p-3">Nama</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-3 font-semibold">{p.name}</td>
                <td>{p.category?.name ?? "-"}</td>
                <td>{rupiah(p.price)}</td>
                <td>{p.total_stock}</td>
                <td>{p.is_active ? "Aktif" : "Nonaktif"}</td>
                <td className="space-x-3 pr-3 text-right">
                  <Link href={`/admin/products/${p.id}`} className="underline">Edit</Link>
                  <button onClick={() => remove(p.id)} className="text-red-600">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}