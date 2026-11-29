"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";

type Promo = {
  id: number; title: string; description: string | null; image_url: string | null;
  link_url: string | null; starts_at: string | null; ends_at: string | null; is_active: boolean;
};

const blank = { title: "", description: "", image_url: "", link_url: "", starts_at: "", ends_at: "", is_active: true };
const input = "w-full border border-steel/30 bg-white px-3 py-2 text-sm";

export default function PromotionsPage() {
  const [items, setItems] = useState<Promo[]>([]);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => adminFetch<Promo[]>("/promotions").then(setItems), []);
  useEffect(() => { load(); }, [load]);

  const set = (k: keyof typeof blank, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  function edit(p: Promo) {
    setEditId(p.id);
    setForm({
      title: p.title, description: p.description ?? "", image_url: p.image_url ?? "",
      link_url: p.link_url ?? "", starts_at: p.starts_at?.slice(0, 10) ?? "",
      ends_at: p.ends_at?.slice(0, 10) ?? "", is_active: p.is_active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() { setEditId(null); setForm(blank); setError(""); }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        title: form.title,
        description: form.description || null,
        image_url: form.image_url || null,
        link_url: form.link_url || null,
        starts_at: form.starts_at || null,
        ends_at: form.ends_at ? `${form.ends_at} 23:59:59` : null, // berlaku sampai akhir hari
        is_active: form.is_active,
      };
      await adminFetch<Promo>(editId ? `/promotions/${editId}` : "/promotions", {
        method: editId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      reset();
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function toggle(p: Promo) {
    await adminFetch<Promo>(`/promotions/${p.id}`, {
      method: "PUT",
      body: JSON.stringify({ title: p.title, is_active: !p.is_active }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm("Hapus promo ini?")) return;
    await adminFetch<void>(`/promotions/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="max-w-3xl space-y-8">
      <h1 className="text-2xl font-bold uppercase">Promotions</h1>

      <form onSubmit={onSubmit} className="space-y-3 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold uppercase">{editId ? "Edit promo" : "Promo baru"}</h2>
        <input className={input} required placeholder="Judul promo" value={form.title} onChange={(e) => set("title", e.target.value)} />
        <textarea className={input} rows={2} placeholder="Deskripsi singkat" value={form.description} onChange={(e) => set("description", e.target.value)} />
        <input className={input} type="url" placeholder="URL gambar banner (opsional)" value={form.image_url} onChange={(e) => set("image_url", e.target.value)} />
        <input className={input} type="url" placeholder="Link tujuan (mis. halaman Shopee / koleksi)" value={form.link_url} onChange={(e) => set("link_url", e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs">Mulai
            <input className={input} type="date" value={form.starts_at} onChange={(e) => set("starts_at", e.target.value)} />
          </label>
          <label className="text-xs">Berakhir
            <input className={input} type="date" value={form.ends_at} onChange={(e) => set("ends_at", e.target.value)} />
          </label>
        </div>
        <label className="block text-sm">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Aktif
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-3">
          <button className="bg-ink px-5 py-2 text-sm font-bold uppercase text-paper">{editId ? "Update" : "Simpan"}</button>
          {editId && <button type="button" onClick={reset} className="text-sm underline">Batal</button>}
        </div>
      </form>

      <ul className="divide-y bg-white shadow-sm">
        {items.length === 0 && <li className="p-4 text-sm text-steel/60">Belum ada promo.</li>}
        {items.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-4 p-3 text-sm">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-xs text-steel/60">
                {p.starts_at?.slice(0, 10) ?? "…"} → {p.ends_at?.slice(0, 10) ?? "…"} · {p.is_active ? "Aktif" : "Nonaktif"}
              </p>
            </div>
            <span className="space-x-3">
              <button onClick={() => edit(p)} className="underline">Edit</button>
              <button onClick={() => toggle(p)}>{p.is_active ? "Nonaktifkan" : "Aktifkan"}</button>
              <button onClick={() => remove(p.id)} className="text-red-600">Hapus</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}