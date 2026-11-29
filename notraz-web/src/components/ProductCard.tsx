import Image from "next/image";
import Link from "next/link";
import { rupiah, type Product } from "@/lib/api";

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const rank = (s: string) => { const i = SIZE_ORDER.indexOf(s.toUpperCase()); return i < 0 ? 99 : i; };
const isNew = (iso: string) => Date.now() - new Date(iso).getTime() < 14 * 86_400_000;

function sizeList(p: Product): [string, boolean][] {
  const map = new Map<string, boolean>();
  for (const v of p.variants) {
    if (!v.size) continue;
    map.set(v.size, (map.get(v.size) ?? false) || v.stock > 0);
  }
  return [...map].sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b));
}

const badge = "px-2 py-1 text-[10px] font-bold uppercase tracking-wider";

export default function ProductCard({ p }: { p: Product }) {
  const [img, img2] = [p.images[0]?.url, p.images[1]?.url];
  const sizes = sizeList(p);
  const colorCount = new Set(p.variants.map((v) => v.color).filter(Boolean)).size;
  const soldOut = p.stock_status === "sold_out";
  const sizesAttr = "(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw";

  return (
    <Link href={`/shop/${p.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-steel">
        {img && (
          <Image src={img} alt={p.name} fill sizes={sizesAttr}
            className={`object-cover transition duration-700 group-hover:scale-105 ${soldOut ? "opacity-60 grayscale" : ""}`} />
        )}
        {img2 && !soldOut && (
          <Image src={img2} alt="" fill sizes={sizesAttr}
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}

        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {soldOut ? (
            <span className={`${badge} bg-ink text-paper`}>Sold Out</span>
          ) : (
            <>
              {isNew(p.created_at) && <span className={`${badge} bg-paper text-ink`}>New</span>}
              {p.stock_status === "low_stock" && (
                <span className={`${badge} bg-[#ff5a36] text-ink`}>Sisa {p.total_stock}</span>
              )}
            </>
          )}
        </div>

        <span aria-hidden className="absolute right-2 top-2 flex h-8 w-8 -translate-y-1 items-center justify-center bg-paper text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </span>

        {sizes.length > 0 && !soldOut && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-paper/95 px-3 py-2.5 transition-transform duration-300 group-hover:translate-y-0">
            <p className="text-[9px] uppercase tracking-[0.25em] text-steel/50">Ukuran</p>
            <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs font-bold">
              {sizes.map(([s, ok]) => (
                <span key={s} className={ok ? "" : "text-steel/30 line-through"}>{s}</span>
              ))}
            </p>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {p.category && <p className="text-[10px] uppercase tracking-[0.25em] text-steel/50">{p.category.name}</p>}
          <h3 className="truncate text-sm font-semibold uppercase tracking-wide">{p.name}</h3>
        </div>
        <p className={`shrink-0 text-sm font-bold ${soldOut ? "text-steel/40" : ""}`}>{rupiah(p.price)}</p>
      </div>
      {colorCount > 1 && <p className="mt-0.5 text-xs text-steel/50">{colorCount} warna</p>}
    </Link>
  );
}