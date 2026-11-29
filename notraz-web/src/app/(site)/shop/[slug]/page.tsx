import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuyPanel from "@/components/BuyPanel";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import { getProduct, getProducts, rupiah } from "@/lib/api";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Produk tidak ditemukan" };
  return {
    title: p.name,
    description: p.description?.slice(0, 155),
    openGraph: { images: p.images[0] ? [p.images[0].url] : [] },
  };
}

function Accordion({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-steel/15 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold uppercase tracking-wider [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-steel">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const related = await getProducts(`?${p.category ? `category=${p.category.slug}&` : ""}per_page=5`)
    .then((r) => r.data.filter((x) => x.id !== p.id).slice(0, 4))
    .catch(() => []);

  const status = {
    in_stock: ["Ready Stock", "bg-ink text-paper"],
    low_stock: [`Sisa ${p.total_stock} pcs`, "bg-[#ff5a36] text-ink"],
    sold_out: ["Sold Out", "bg-steel/15 text-steel"],
  }[p.stock_status];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: p.images.map((i) => i.url),
    description: p.description ?? undefined,
    brand: { "@type": "Brand", name: "Notraz" },
    offers: {
      "@type": "Offer",
      priceCurrency: "IDR",
      price: p.price,
      availability: p.stock_status === "sold_out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: `${siteUrl}/shop/${p.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-6 md:pb-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-wider text-steel/60">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/shop" className="hover:text-ink">Shop</Link></li>
            {p.category && (
              <>
                <li aria-hidden>/</li>
                <li><Link href={`/shop?category=${p.category.slug}`} className="hover:text-ink">{p.category.name}</Link></li>
              </>
            )}
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{p.name}</li>
          </ol>
        </nav>

        <div className="grid gap-8 md:grid-cols-12 lg:gap-14">
          <div className="md:col-span-7">
            <ProductGallery images={p.images} name={p.name} />
          </div>

          <div className="md:col-span-5 md:sticky md:top-24 md:self-start">
            {p.category && <p className="text-xs uppercase tracking-[0.3em] text-steel/50">{p.category.name}</p>}
            <h1 className="mt-2 font-heading text-3xl font-bold uppercase leading-tight md:text-4xl">{p.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <p className="text-2xl font-bold">{rupiah(p.price)}</p>
              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${status[1]}`}>{status[0]}</span>
            </div>

            <BuyPanel product={p} />

            <ul className="mt-6 grid grid-cols-3 border border-steel/15 text-center text-[10px] font-bold uppercase leading-snug tracking-wider text-steel/70">
              <li className="p-3">Brand lokal<br />Bandung</li>
              <li className="border-x border-steel/15 p-3">Checkout<br />via Shopee</li>
              <li className="p-3">Chat admin<br />via WhatsApp</li>
            </ul>

            <div className="mt-6 border-t border-steel/15">
              {p.description && (
                <Accordion title="Deskripsi" open><p className="whitespace-pre-line">{p.description}</p></Accordion>
              )}
              {p.care_info && (
                <Accordion title="Perawatan & Spesifikasi"><p className="whitespace-pre-line">{p.care_info}</p></Accordion>
              )}
              <Accordion title="Cara Membeli">
                <ol className="list-decimal space-y-1 pl-5">
                  <li>Pilih warna dan ukuran di atas.</li>
                  <li>Klik tombol <b>Beli di Shopee</b>.</li>
                  <li>Pilih varian yang sama di halaman Shopee, lalu selesaikan pembayaran.</li>
                </ol>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-10 pt-6">
          <Reveal className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-bold uppercase tracking-tight md:text-3xl">Kamu Mungkin Suka</h2>
            <Link href="/shop" className="text-sm underline underline-offset-4">Lihat semua</Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-4">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.06}><ProductCard p={r} /></Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}