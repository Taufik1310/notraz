import LegalDocument, { type LegalSection } from "@/components/LegalDocument";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy Policy", description: "Kebijakan privasi website Notraz." };

const contact = `Hubungi kami lewat halaman Kontak atau WhatsApp admin${site.email ? `, atau kirim email ke ${site.email}` : ""}.`;

const sections: LegalSection[] = [
  {
    title: "Data yang kami kumpulkan",
    paragraphs: ["Website ini tidak memiliki akun pelanggan. Data yang mungkin kami terima terbatas pada:"],
    list: [
      "Data teknis kunjungan, seperti jenis perangkat, browser, dan halaman yang dibuka, yang tercatat pada log server atau penyedia hosting.",
      "Catatan klik tombol “Beli di Shopee”: produk dan varian yang dipilih serta waktu klik. Catatan ini tidak memuat nama, kontak, atau identitas pribadi kamu.",
      "Informasi yang kamu kirim sendiri lewat formulir kontak atau WhatsApp, seperti nama dan isi pesan.",
    ],
  },
  {
    title: "Cookie dan penyimpanan lokal",
    paragraphs: [
      "Saat dokumen ini diperbarui, halaman publik website ini tidak memakai cookie pelacak iklan. Penyimpanan lokal browser hanya digunakan pada panel admin untuk menjaga sesi login pengelola.",
    ],
  },
  {
    title: "Tujuan penggunaan data",
    list: [
      "Memahami produk yang diminati agar katalog dan stok lebih tepat.",
      "Menanggapi pertanyaan, permintaan bantuan, dan ajakan kolaborasi.",
      "Menjaga keamanan serta kelancaran website.",
    ],
  },
  {
    title: "Layanan pihak ketiga",
    paragraphs: [
      "Website ini menautkan ke Shopee, WhatsApp, Instagram, dan TikTok. Saat kamu membuka layanan tersebut, data kamu diproses menurut kebijakan privasi masing-masing penyedia, dan kami tidak mengendalikan praktik mereka. Kami juga memakai penyedia hosting dan penyimpanan gambar untuk menjalankan website.",
    ],
  },
  {
    title: "Penyimpanan dan keamanan",
    paragraphs: [
      "Data klik disimpan di server kami dan hanya dapat diakses oleh pengelola yang berwenang. Kami menerapkan langkah pengamanan yang wajar, namun tidak ada sistem yang sepenuhnya bebas risiko.",
    ],
  },
  {
    title: "Hak kamu",
    paragraphs: [
      "Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu dapat meminta akses, perbaikan, atau penghapusan data pribadi yang kamu kirimkan kepada kami. " + contact,
    ],
  },
  { title: "Perubahan kebijakan", paragraphs: ["Kami dapat memperbarui kebijakan ini sewaktu-waktu. Versi terbaru selalu ditampilkan di halaman ini beserta tanggal pembaruannya."] },
  { title: "Kontak", paragraphs: [contact] },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <LegalDocument
        updated="29 November 2026"
        intro="Notraz menghargai privasi pengunjung. Kebijakan ini menjelaskan data apa yang kami kumpulkan saat kamu memakai website ini dan bagaimana data tersebut digunakan."
        sections={sections}
      />
    </>
  );
}