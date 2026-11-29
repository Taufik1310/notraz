import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Terms & Conditions", description: "Syarat dan ketentuan penggunaan website Notraz." };

const sections: LegalSection[] = [
  { title: "Penerimaan ketentuan", paragraphs: ["Dengan mengakses dan menggunakan website ini, kamu menyetujui syarat dan ketentuan berikut. Jika tidak setuju, mohon berhenti menggunakan website ini."] },
  { title: "Tentang layanan", paragraphs: ["Website ini adalah katalog produk Notraz. Pembelian dilakukan melalui toko resmi kami di Shopee, bukan langsung di website ini."] },
  {
    title: "Informasi produk, harga, dan stok",
    paragraphs: [
      "Kami berupaya menampilkan informasi yang akurat. Warna produk dapat tampak berbeda pada layar yang berbeda. Harga dan ketersediaan stok yang berlaku adalah yang tertera pada halaman produk di Shopee, dan kami dapat mengubah informasi di website ini sewaktu-waktu.",
    ],
  },
  { title: "Pembelian, pembayaran, pengiriman, dan pengembalian", paragraphs: ["Seluruh proses tersebut tunduk pada syarat dan kebijakan Shopee. Untuk bantuan, hubungi admin kami dengan menyertakan nomor pesanan."] },
  { title: "Hak kekayaan intelektual", paragraphs: ["Logo, nama, foto, desain, dan konten di website ini adalah milik Notraz. Dilarang menyalin, mendistribusikan, atau menggunakannya untuk kepentingan komersial tanpa izin tertulis dari kami."] },
  {
    title: "Penggunaan yang dilarang",
    list: [
      "Mengambil data website secara massal atau otomatis dengan cara yang membebani layanan.",
      "Mencoba mengakses area yang bukan untuk umum, termasuk panel admin, tanpa izin.",
      "Mengganggu, merusak, atau menyalahgunakan website dan layanan terkait.",
    ],
  },
  { title: "Tautan pihak ketiga", paragraphs: ["Website ini memuat tautan ke layanan pihak ketiga. Kami tidak bertanggung jawab atas isi maupun kebijakan layanan tersebut."] },
  { title: "Batasan tanggung jawab", paragraphs: ["Website disediakan sebagaimana adanya. Sejauh diizinkan hukum, Notraz tidak bertanggung jawab atas kerugian yang timbul akibat penggunaan website atau ketidaktersediaan layanan."] },
  { title: "Perubahan ketentuan", paragraphs: ["Kami dapat memperbarui ketentuan ini sewaktu-waktu. Penggunaan website setelah pembaruan berarti kamu menyetujui versi terbaru."] },
  { title: "Hukum yang berlaku", paragraphs: ["Ketentuan ini diatur oleh hukum Republik Indonesia."] },
  { title: "Kontak", paragraphs: [`Pertanyaan terkait ketentuan ini dapat disampaikan lewat halaman Kontak${site.email ? ` atau email ${site.email}` : ""}.`] },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <LegalDocument
        updated="29 November 2026"
        intro="Syarat dan ketentuan ini mengatur penggunaan website Notraz. Mohon dibaca sebelum menggunakan website."
        sections={sections}
      />
    </>
  );
}