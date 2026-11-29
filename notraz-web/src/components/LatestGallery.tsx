import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { rupiah, type Product } from "@/lib/api";

export default function LatestGallery({ products }: { products: Product[] }) {
  const items = products.slice(0, 8);
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-2 pt-16 md:px-4">
      <Reveal className="mb-6 flex items-end justify-between px-2 md:px-0">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-steel/60">Fresh from the studio</p>
          <h2 className="mt-1 text-3xl font-bold uppercase tracking-tight md:text-5xl">Latest Drops</h2>
        </div>
        <Link href="/shop" className="text-sm underline underline-offset-4">Lihat semua</Link>
      </Reveal>

      <div className="grid auto-rows-50 grid-cols-2 gap-2 sm:auto-rows-65 lg:auto-rows-75 lg:grid-cols-4">
        {items.map((p, i) => {
          const big = i === 0;
          const wide = i === 7 && items.length === 8;
          const span = big ? "col-span-2 row-span-2" : wide ? "col-span-2" : "";
          const sizes = big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw";
          return (
            <Reveal key={p.id} delay={(i % 4) * 0.06} className={`${span} h-full`}>
              <Link href={`/shop/${p.slug}`} className="group relative block h-full w-full overflow-hidden bg-steel">
                {p.images[0] && (
                  <Image src={p.images[0].url} alt={p.name} fill sizes={sizes}
                    className="object-cover transition duration-700 group-hover:scale-105" />
                )}
                {p.images[1] && (
                  <Image src={p.images[1].url} alt="" fill sizes={sizes}
                    className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                {i < 3 && (
                  <span className="absolute left-2 top-2 bg-paper px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">New</span>
                )}
                {p.stock_status === "sold_out" && (
                  <span className="absolute right-2 top-2 bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-paper">Sold Out</span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-3 text-paper md:p-4">
                  <h3 className={`font-semibold uppercase ${big ? "text-lg md:text-2xl" : "text-xs md:text-sm"}`}>{p.name}</h3>
                  <p className="text-xs text-paper/80 md:text-sm">{rupiah(p.price)}</p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}