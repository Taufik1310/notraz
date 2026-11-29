"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import type { Category } from "@/lib/api";

const sorts = [
  { value: "", label: "Terbaru" },
  { value: "price_asc", label: "Harga terendah" },
  { value: "price_desc", label: "Harga tertinggi" },
];

const chip = (on: boolean) =>
  `shrink-0 border px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition ${
    on ? "border-ink bg-ink text-paper" : "border-steel/30 hover:border-ink"
  }`;

export default function Filters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState(sp.get("search") ?? "");
  const active = sp.get("category") ?? "";

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v); else next.delete(k);
    }
    next.delete("page");
    const qs = next.toString();
    startTransition(() => router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false }));
  }

  function onSearch(e: FormEvent) {
    e.preventDefault();
    update({ search: q.trim() });
  }

  return (
    <div className="sticky top-16 z-30 border-b border-steel/10 bg-paper/90 backdrop-blur">
      <div className={`h-0.5 bg-ink transition-all duration-500 ${pending ? "w-full opacity-100" : "w-0 opacity-0"}`} />
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form onSubmit={onSearch} className="relative flex-1">
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel/50"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" />
            </svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari produk…" aria-label="Cari produk"
              className="w-full border border-steel/30 bg-white py-2.5 pl-10 pr-9 text-sm outline-none focus:border-ink" />
            {q && (
              <button type="button" aria-label="Hapus pencarian"
                onClick={() => { setQ(""); update({ search: "" }); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-steel/50 hover:text-ink">✕</button>
            )}
          </form>

          <label className="flex items-center gap-2 text-xs uppercase tracking-wider">
            <span className="text-steel/60">Urutkan</span>
            <select value={sp.get("sort") ?? ""} onChange={(e) => update({ sort: e.target.value })}
              className="border border-steel/30 bg-white px-3 py-2.5 text-sm normal-case tracking-normal outline-none focus:border-ink">
              {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
        </div>

        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none">
          <button onClick={() => update({ category: "" })} className={chip(!active)}>Semua</button>
          {categories.map((c) => (
            <button key={c.id} onClick={() => update({ category: c.slug })} className={chip(active === c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}