import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/api";

export default function CategoryTile({ category: c, index }: { category: Category; index: number }) {
  const [a, b] = c.covers ?? [];
  const sizes = "(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw";

  return (
    <Link href={`/shop?category=${c.slug}`} className="group relative block h-32 overflow-hidden bg-steel md:h-80 lg:h-104">
      {a ? (
        <Image src={a} alt="" fill sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center font-heading text-8xl font-bold text-paper/10">
          {c.name.charAt(0)}
        </span>
      )}
      {b && (
        <Image src={b} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />

      <span className="absolute left-3 top-3 text-[10px] font-bold tracking-[0.3em] text-paper/70">{String(index + 1).padStart(2, "0")}</span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-paper">
        <div>
          <h3 className="font-heading text-xl font-bold uppercase leading-tight">{c.name}</h3>
          {typeof c.products_count === "number" && <p className="mt-0.5 text-xs text-paper/60">{c.products_count} produk</p>}
        </div>
        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center border border-paper/50 transition group-hover:bg-paper group-hover:text-ink">↗</span>
      </div>
    </Link>
  );
}