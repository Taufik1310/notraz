"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { API, rupiah, type Product } from "@/lib/api";
import { site } from "@/lib/site";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const rank = (s: string) => { const i = SIZE_ORDER.indexOf(s.toUpperCase()); return i < 0 ? 99 : i; };

export default function BuyPanel({ product }: { product: Product }) {
  const { variants } = product;
  const hasVariants = variants.length > 0;

  const colors = useMemo(
    () => [...new Set(variants.map((v) => v.color).filter(Boolean))] as string[],
    [variants]
  );
  const [color, setColor] = useState<string | null>(
    () => colors.find((c) => variants.some((v) => v.color === c && v.stock > 0)) ?? colors[0] ?? null
  );
  const [size, setSize] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const sizesRef = useRef<HTMLDivElement>(null);

  const options = useMemo(
    () => variants.filter((v) => v.color === color).sort((a, b) => rank(a.size ?? "") - rank(b.size ?? "")),
    [variants, color]
  );
  const needsSize = options.some((v) => v.size);
  const selected = needsSize ? options.find((v) => v.size === size) : options[0];

  const soldOut = product.total_stock <= 0;
  const missing = hasVariants && !selected && !soldOut;
  const outOfStock = !!selected && selected.stock <= 0;
  const disabled = soldOut || outOfStock || !product.shopee_url;
  const label = soldOut ? "Sold Out" : missing ? "Pilih ukuran dulu" : outOfStock ? "Stok habis" : "Beli di Shopee";

  // bar beli di HP: tampil saat tombol utama keluar dari layar
  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // geser tombol WhatsApp melayang saat bar beli tampil
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    document.body.toggleAttribute("data-sticky-buy", showBar);
    return () => document.body.removeAttribute("data-sticky-buy");
  }, [showBar]);

  function track() {
    fetch(`${API}/products/${product.id}/click`, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ variant: `${color ?? ""} ${size ?? ""}`.trim() }),
    });
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: product.name, url }); } catch { /* dibatalkan */ }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const pick = () => sizesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  const waText = `Halo Notraz, saya mau tanya tentang ${product.name}${color ? ` warna ${color}` : ""}${size ? ` ukuran ${size}` : ""}.`;
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`;

  const cta = (compact: boolean) => {
    const cls = `flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-[0.2em] transition ${
      compact ? "px-5 py-3" : "w-full py-4"}`;
    if (missing) return <button onClick={pick} className={`${cls} bg-ink text-paper hover:bg-steel`}>{label}</button>;
    if (disabled) return <button disabled className={`${cls} cursor-not-allowed bg-steel/20 text-steel/50`}>{label}</button>;
    return (
      <a href={product.shopee_url!} target="_blank" rel="noopener noreferrer" onClick={track}
        className={`${cls} bg-ink text-paper hover:bg-steel`}>
        {label} <span aria-hidden>↗</span>
      </a>
    );
  };

  return (
    <div className="mt-6 space-y-6">
      {colors.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider">
            Warna <span className="font-normal text-steel/60">: {color}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => {
              const out = !variants.some((v) => v.color === c && v.stock > 0);
              return (
                <button key={c} aria-pressed={c === color} onClick={() => { setColor(c); setSize(null); }}
                  className={`border px-4 py-2 text-sm transition ${
                    c === color ? "border-ink bg-ink text-paper" : "border-steel/30 hover:border-ink"} ${out ? "opacity-40" : ""}`}>
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {needsSize && (
        <div ref={sizesRef}>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider">Ukuran</p>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {options.map((v) => (
              <button key={v.id} disabled={v.stock <= 0} aria-pressed={v.size === size} onClick={() => setSize(v.size)}
                className={`border py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:border-steel/10 disabled:text-steel/25 disabled:line-through ${
                  v.size === size ? "border-ink bg-ink text-paper" : "border-steel/30 hover:border-ink"}`}>
                {v.size}
              </button>
            ))}
          </div>
          {selected && selected.stock > 0 && (
            <p className={`mt-2 text-xs ${selected.stock <= 5 ? "font-bold text-[#c2410c]" : "text-steel/60"}`}>
              {selected.stock <= 5 ? `Sisa ${selected.stock} pcs` : "Stok tersedia"}
            </p>
          )}
        </div>
      )}

      <div ref={anchor} className="space-y-3">
        {cta(false)}
        <div className="grid grid-cols-2 gap-3 text-xs font-bold uppercase tracking-[0.15em]">
          <a href={waHref} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-steel/30 py-3 transition hover:border-ink">
            <FaWhatsapp className="text-base" /> Tanya Admin
          </a>
          <button onClick={share} className="border border-steel/30 py-3 transition hover:border-ink">
            {copied ? "Link disalin ✓" : "Bagikan"}
          </button>
        </div>
        <p className="text-xs text-steel/60">Kamu akan diarahkan ke Shopee. Pilih varian yang sama di sana.</p>
      </div>

      <div inert={!showBar} aria-hidden={!showBar}
        className={`fixed inset-x-0 bottom-0 z-[57] border-t border-steel/15 bg-paper/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"}`}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs uppercase tracking-wide text-steel/60">{product.name}</p>
            <p className="font-bold">{rupiah(product.price)}</p>
          </div>
          {cta(true)}
        </div>
      </div>
    </div>
  );
}