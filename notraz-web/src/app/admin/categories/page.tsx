"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import type { Category } from "@/lib/api";

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(() => adminFetch<Category[]>("/categories").then(setItems), []);
  useEffect(() => { load(); }, [load]);

  async function save(c: Category, patch: Partial<Category>) {
    await adminFetch<Category>(`/categories/${c.id}`, {
      method: "PUT",
      body: JSON.stringify({ name: c.name, description: c.description, is_active: c.is_active, ...patch }),
    });
    load();
  }

  async function add(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await adminFetch<Category>("/categories", { method: "POST", body: JSON.stringify({ name, is_active: true }) });
      setName("");
      load();
    } catch (err) { setError((err as Error).message); }
  }

  async function remove(id: number) {
    if (confirm("Hapus kategori? Produk di dalamnya menjadi tanpa kategori.")) {
      await adminFetch<void>(`/categories/${id}`, { method: "DELETE" });
      load();
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold uppercase">Categories</h1>
      <form onSubmit={add} className="mb-6 flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Nama kategori baru"
          aria-label="Nama kategori" className="flex-1 border border-steel/30 px-3 py-2 text-sm" />
        <button className="bg-ink px-4 text-sm font-bold uppercase text-paper">Tambah</button>
      </form>
      {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}
      <ul className="divide-y bg-white shadow-sm">
        {items.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-4 p-3 text-sm">
            <span><b>{c.name}</b> <span className="text-steel/60">({c.products_count} produk)</span></span>
            <span className="space-x-3">
              <button onClick={() => { const n = prompt("Nama baru:", c.name); if (n) save(c, { name: n }); }} className="underline">Rename</button>
              <button onClick={() => save(c, { is_active: !c.is_active })}>{c.is_active ? "Nonaktifkan" : "Aktifkan"}</button>
              <button onClick={() => remove(c.id)} className="text-red-600">Hapus</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}