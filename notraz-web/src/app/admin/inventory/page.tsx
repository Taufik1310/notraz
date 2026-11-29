"use client";
import { useCallback, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";

type Row = { product_id: number; variant_id: number | null; name: string; label: string | null; stock: number; low: boolean };

export default function InventoryPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [amount, setAmount] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const load = useCallback(() => adminFetch<Row[]>("/inventory").then(setRows), []);
  useEffect(() => { load(); }, [load]);

  async function adjust(r: Row, key: string, sign: 1 | -1) {
    const n = parseInt(amount[key] ?? "", 10);
    if (!n || n < 1) return;
    setError("");
    try {
      await adminFetch<{ stock: number }>("/inventory/adjust", {
        method: "POST",
        body: JSON.stringify({ product_id: r.product_id, variant_id: r.variant_id, change: sign * n, note: "Penyesuaian manual" }),
      });
      setAmount((a) => ({ ...a, [key]: "" }));
      load();
    } catch (err) { setError((err as Error).message); }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold uppercase">Inventory</h1>
      {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b text-xs uppercase text-steel/60">
            <tr><th className="p-3">Produk</th><th>Varian</th><th>Stok</th><th>Ubah stok</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const key = `${r.product_id}-${r.variant_id ?? 0}`;
              return (
                <tr key={key} className="border-b last:border-0">
                  <td className="p-3 font-semibold">{r.name}</td>
                  <td>{r.label || "-"}</td>
                  <td className={r.low ? "font-bold text-red-600" : ""}>{r.stock}{r.low && " ⚠"}</td>
                  <td className="flex gap-2 py-2">
                    <input type="number" min={1} aria-label="Jumlah" value={amount[key] ?? ""}
                      onChange={(e) => setAmount((a) => ({ ...a, [key]: e.target.value }))}
                      className="w-20 border border-steel/30 px-2 py-1" />
                    <button onClick={() => adjust(r, key, 1)} className="bg-ink px-3 text-paper">+</button>
                    <button onClick={() => adjust(r, key, -1)} className="border border-ink px-3">−</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}