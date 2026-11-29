import Link from "next/link";
import Accordion from "@/components/Accordion";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata = { title: "FAQ", description: "Pertanyaan yang sering diajukan seputar belanja di Notraz." };

const groups = [
  {
    title: "Pemesanan & Pembayaran",
    items: [
      ["Bagaimana cara membeli produk Notraz?", "Pilih produk, warna, dan ukuran di halaman detail, lalu klik “Beli di Shopee”. Kamu akan diarahkan ke toko resmi kami di Shopee untuk menyelesaikan pembayaran."],
      ["Kenapa tidak bisa checkout langsung di website?", "Saat ini website berfungsi sebagai katalog. Transaksi dilakukan lewat Shopee, jadi pembayaran dan pengiriman memakai sistem Shopee."],
      ["Metode pembayaran apa saja yang tersedia?", "Metode pembayaran mengikuti yang tersedia di Shopee saat kamu checkout."],
    ],
  },
  {
    title: "Produk & Ukuran",
    items: [
      ["Apakah stok di website selalu sama dengan di Shopee?", "Stok di website diperbarui oleh admin secara manual, sehingga bisa berbeda sesaat. Ketersediaan final mengikuti halaman produk di Shopee."],
      ["Bagaimana memilih ukuran yang pas?", "Lihat deskripsi dan spesifikasi di halaman produk. Kalau masih ragu, tanya admin lewat tombol “Tanya Admin” di halaman produk atau lewat WhatsApp."],
      ["Produk yang sold out akan restock?", "Ikuti Instagram dan TikTok Notraz untuk info drop dan restock terbaru."],
    ],
  },
  {
    title: "Pengiriman & Pengembalian",
    items: [
      ["Berapa lama pengiriman?", "Opsi kurir dan estimasi tiba ditampilkan saat checkout di Shopee."],
      ["Bagaimana kalau ada masalah dengan pesanan atau ingin menukar/mengembalikan?", "Ketentuan pengembalian mengikuti kebijakan Shopee. Untuk bantuan, hubungi admin kami dengan menyertakan nomor pesanan."],
    ],
  },
  {
    title: "Kolaborasi",
    items: [
      ["Apakah Notraz terbuka untuk kolaborasi?", "Ya. Kami terbuka untuk kolaborasi lintas batas dengan seniman, brand, dan komunitas. Kirim idemu lewat halaman Kontak dengan topik “Kolaborasi”."],
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
  ),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow="FAQ" title="Pertanyaan Umum">Jawaban cepat seputar belanja di Notraz.</PageHero>

      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        {groups.map((g) => (
          <Reveal key={g.title} className="mb-12">
            <h2 className="mb-2 font-heading text-xl font-bold uppercase">{g.title}</h2>
            <div className="border-t border-steel/15">
              {g.items.map(([q, a]) => <Accordion key={q} title={q}><p>{a}</p></Accordion>)}
            </div>
          </Reveal>
        ))}

        <Reveal className="border border-steel/20 p-6 text-center">
          <p className="font-heading text-xl font-bold uppercase">Masih ada pertanyaan?</p>
          <Link href="/contact" className="mt-4 inline-block bg-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-paper transition hover:bg-steel">Hubungi Kami</Link>
        </Reveal>
      </div>
    </>
  );
}