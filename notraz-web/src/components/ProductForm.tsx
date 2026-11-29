"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import type { Category, Product } from "@/lib/api";

type VariantForm = { id?: number; color: string; size: string; stock: number };
const empty = { name: "", category_id: "", price: 0, description: "", care_info: "", shopee_url: "", stock: 0, is_featured: false, is_active: true };
const input = "w-full border border-steel/30 bg-white px-3 py-2 text-sm";

export default function ProductForm({ id }: { id?: string }) {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [variants, setVariants] = useState<VariantForm[]>([]);
  const [images, setImages] = useState<Product["images"]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [files, setFiles] = useState<FileList | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (k: keyof typeof empty, v: string | number | boolean) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    adminFetch<Category[]>("/categories").then(setCategories);
    if (!id) return;
    adminFetch<{ data: Product }>(`/products/${id}`).then(({ data: p }) => {
      setForm({
        name: p.name, category_id: String(p.category?.id ?? ""), price: p.price,
        description: p.description ?? "", care_info: p.care_info ?? "", shopee_url: p.shopee_url ?? "",
        stock: p.stock, is_featured: p.is_featured, is_active: p.is_active,
      });
      setVariants(p.variants.map((v) => ({ id: v.id, color: v.color ?? "", size: v.size ?? "", stock: v.stock })));
      setImages(p.images);
    });
  }, [id]);

  async function removeImage(imageId: number) {
    await adminFetch<void>(`/images/${imageId}`, { method: "DELETE" });
    setImages((list) => list.filter((i) => i.id !== imageId));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        category_id: form.category_id || null,
        shopee_url: form.shopee_url || null,
        price: Number(form.price),
        stock: Number(form.stock),
        variants: variants.map((v) => ({ ...v, color: v.color || null, size: v.size || null, stock: Number(v.stock) })),
      };
      const saved = await adminFetch<{ data: Product }>(id ? `/products/${id}` : "/products", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      if (files?.length) {
        const fd = new FormData();
        Array.from(files).forEach((f) => fd.append("images[]", f));
        await adminFetch<unknown>(`/products/${saved.data.id}/images`, { method: "POST", body: fd });
      }
      router.push("/admin/products");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold uppercase">{id ? "Edit Produk" : "Produk Baru"}</h1>
      <input className={input} placeholder="Nama produk" required value={form.name} onChange={(e) => set("name", e.target.value)} />
      <div className="grid grid-cols-2 gap-4">
        <select className={input} value={form.category_id} onChange={(e) => set("category_id", e.target.value)} aria-label="Kategori">
          <option value="">Tanpa kategori</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input className={input} type="number" min={0} placeholder="Harga (Rp)" required value={form.price} onChange={(e) => set("price", e.target.value)} />
      </div>
      <textarea className={input} rows={4} placeholder="Deskripsi" value={form.description} onChange={(e) => set("description", e.target.value)} />
      <textarea className={input} rows={3} placeholder="Perawatan / spesifikasi bahan" value={form.care_info} onChange={(e) => set("care_info", e.target.value)} />
      <input className={input} type="url" placeholder="Link produk di Shopee" value={form.shopee_url} onChange={(e) => set("shopee_url", e.target.value)} />

      {variants.length === 0 && (
        <input className={input} type="number" min={0} placeholder="Stok (produk tanpa varian)" value={form.stock} onChange={(e) => set("stock", e.target.value)} />
      )}

      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-bold uppercase">Varian</legend>
        {variants.map((v, i) => (
          <div key={i} className="flex gap-2">
            {(["color", "size"] as const).map((k) => (
              <input key={k} className={input} placeholder={k === "color" ? "Warna" : "Ukuran"} value={v[k]}
                onChange={(e) => setVariants((vs) => vs.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />
            ))}
            <input className={input} type="number" min={0} placeholder="Stok" value={v.stock}
              onChange={(e) => setVariants((vs) => vs.map((x, j) => (j === i ? { ...x, stock: Number(e.target.value) } : x)))} />
            <button type="button" onClick={() => setVariants((vs) => vs.filter((_, j) => j !== i))} aria-label="Hapus varian">✕</button>
          </div>
        ))}
        <button type="button" className="text-sm underline" onClick={() => setVariants((vs) => [...vs, { color: "", size: "", stock: 0 }])}>
          + Tambah varian
        </button>
      </fieldset>

      <div>
        <p className="mb-2 text-sm font-bold uppercase">Gambar</p>
        <div className="mb-2 flex flex-wrap gap-2">
          {images.map((img) => (
            <div key={img.id} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="h-24 w-20 object-cover" />
              <button type="button" onClick={() => removeImage(img.id)} className="absolute right-0 top-0 bg-ink px-1 text-xs text-paper" aria-label="Hapus gambar">✕</button>
            </div>
          ))}
        </div>
        <input type="file" accept="image/*" multiple onChange={(e) => setFiles(e.target.files)} />
      </div>

      <div className="flex gap-6 text-sm">
        <label><input type="checkbox" checked={form.is_featured} onChange={(e) => set("is_featured", e.target.checked)} /> Featured</label>
        <label><input type="checkbox" checked={form.is_active} onChange={(e) => set("is_active", e.target.checked)} /> Aktif</label>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button disabled={saving} className="bg-ink px-6 py-2.5 text-sm font-bold uppercase text-paper disabled:opacity-50">
        {saving ? "Menyimpan…" : "Simpan"}
      </button>
    </form>
  );
}