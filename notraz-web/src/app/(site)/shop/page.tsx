import Link from "next/link";
import Filters from "@/components/Filters";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { getCategories, getProducts } from "@/lib/api";

export const metadata = { title: "Shop", description: "Semua koleksi Notraz: streetwear dari Bandung." };

const PER_PAGE = 12;

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;

  const base = new URLSearchParams();
  for (const k of ["search", "category", "sort"]) if (sp[k]) base.set(k, sp[k]!);

  const api = new URLSearchParams(base);
  api.set("per_page", String(PER_PAGE));
  if (sp.page) api.set("page", sp.page);

  const [res, categories] = await Promise.all([getProducts(`?${api}`), getCategories()]);
  const { current_page, last_page, total } = res.meta;

  const category = categories.find((c) => c.slug === sp.category);
  const hasFilter = Boolean(sp.search || sp.category || sp.sort);
  const from = total ? (current_page - 1) * PER_PAGE + 1 : 0;
  const to = from + res.data.length - 1;

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <p className="text-xs uppercase tracking-[0.4em] text-paper/50">
            {sp.search ? "Hasil pencarian" : category ? "Kategori" : "Koleksi"}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold uppercase leading-none md:text-7xl">
            {sp.search ? `“${sp.search}”` : category?.name ?? "All Products"}
          </h1>
          <p className="mt-4 text-sm text-paper/60">{total} produk</p>
          {category?.description && <p className="mt-2 max-w-xl text-sm text-paper/50">{category.description}</p>}
        </div>
      </section>

      <Filters key={sp.search ?? ""} categories={categories} />

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-wider text-steel/60">
          <p>{total ? `Menampilkan ${from}–${to} dari ${total}` : "0 produk"}</p>
          {hasFilter && <Link href="/shop" className="underline underline-offset-4 hover:text-ink">Reset filter</Link>}
        </div>

        {res.data.length === 0 ? (
          <div className="border border-dashed border-steel/30 py-24 text-center">
            <p className="font-heading text-3xl font-bold uppercase">{hasFilter ? "Tidak ada hasil" : "Segera hadir"}</p>
            <p className="mt-2 text-sm text-steel/60">
              {hasFilter ? "Coba kata kunci lain atau pilih kategori berbeda." : "Koleksi terbaru sedang disiapkan."}
            </p>
            {hasFilter && (
              <Link href="/shop" className="mt-6 inline-block bg-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-paper">
                Lihat semua produk
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4">
            {res.data.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}><ProductCard p={p} /></Reveal>
            ))}
          </div>
        )}

        <Pagination current={current_page} last={last_page} params={base} />
      </div>
    </>
  );
}