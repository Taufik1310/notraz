"use client";
import { useEffect, useState } from "react";
import { API } from "@/lib/api";
import { heroImage, photoshoot, site } from "@/lib/site";

type Row = [label: string, ok: boolean, detail?: string];

export default function DebugPanel() {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      await new Promise((r) => setTimeout(r, 1500)); // beri waktu komponen client tampil
      const out: Row[] = [["JavaScript / hydrasi", true]];

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      out.push(["Animasi OS aktif", !reduced, reduced ? "reduced-motion AKTIF" : "normal"]);

      const probe = document.createElement("div");
      probe.className = "bg-ink";
      document.body.appendChild(probe);
      const bg = getComputedStyle(probe).backgroundColor;
      probe.remove();
      out.push(["Token warna (bg-ink)", bg !== "rgba(0, 0, 0, 0)", bg]);

      out.push(["Tape (svg TextLoop)", !!document.querySelector('[aria-label="Pengumuman Notraz"] svg')]);
      out.push(["Tombol Chat With Us", !!document.querySelector('a[aria-label^="Chat With Us"]')]);

      const endpoints: [string, string][] = [
        ["produk", "/products?per_page=8"],
        ["kategori", "/categories"],
        ["promo", "/promotions"],
      ];
      for (const [name, path] of endpoints) {
        try {
          const res = await fetch(`${API}${path}`);
          const json = await res.json();
          const n = Array.isArray(json) ? json.length : json.data?.length ?? 0;
          out.push([`API ${name}`, res.ok && n > 0, `${n} item`]);
        } catch {
          out.push([`API ${name}`, false, "gagal (Laravel mati / CORS)"]);
        }
      }

      const missing: string[] = [];
      for (const src of [site.logo, heroImage.src, ...photoshoot.map((p) => p.src)]) {
        const res = await fetch(src, { method: "HEAD" }).catch(() => null);
        if (!res?.ok) missing.push(src.split("/").pop() ?? src);
      }
      out.push(["Aset di /public", missing.length === 0, missing.join(", ") || "lengkap"]);

      setRows(out);
    })();
  }, []);

  return (
    <div className="fixed bottom-20 left-3 z-100 max-w-xs bg-black/90 p-3 font-mono text-[11px] leading-snug text-white">
      <p className="mb-1 font-bold">DEBUG (hapus setelah selesai)</p>
      {rows.length === 0 ? <p>memeriksa…</p> : rows.map(([l, ok, d]) => (
        <p key={l}>{ok ? "✅" : "❌"} {l}{d ? `: ${d}` : ""}</p>
      ))}
    </div>
  );
}