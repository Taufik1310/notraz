import { FaBagShopping, FaEnvelope, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = { title: "Contact", description: "Hubungi Notraz lewat WhatsApp, Instagram, TikTok, atau Shopee." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;

  const channels = [
    { label: "WhatsApp", value: "Chat dengan admin", href: `https://wa.me/${site.whatsapp}`, icon: <FaWhatsapp /> },
    { label: "Instagram", value: "Update drop & lookbook", href: site.instagram, icon: <FaInstagram /> },
    { label: "TikTok", value: "Konten & behind the scenes", href: site.tiktok, icon: <FaTiktok /> },
    { label: "Shopee", value: "Toko resmi Notraz", href: site.shopee, icon: <FaBagShopping /> },
    ...(site.email ? [{ label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <FaEnvelope /> }] : []),
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Hubungi Kami">Ada pertanyaan soal produk, pesanan, atau ide kolaborasi? Kami siap membantu.</PageHero>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-12 md:py-20">
        <div className="space-y-3 md:col-span-5">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.05}>
              <a href={c.href} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-steel/20 p-4 transition hover:border-ink hover:bg-ink hover:text-paper">
                <span className="text-2xl">{c.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold uppercase tracking-wider">{c.label}</span>
                  <span className="block truncate text-sm text-steel/60 group-hover:text-paper/60">{c.value}</span>
                </span>
                <span aria-hidden>↗</span>
              </a>
            </Reveal>
          ))}

          <div className="border border-steel/20 p-4 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider">Lokasi</p>
            <p className="mt-1 text-steel">{site.address}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider">Jam layanan admin</p>
            <p className="mt-1 text-steel">{site.hours}</p>
          </div>
        </div>

        <Reveal className="md:col-span-7">
          <div className="border border-steel/20 bg-white p-6 md:p-8">
            <h2 className="mb-6 font-heading text-2xl font-bold uppercase">Kirim Pesan</h2>
            <ContactForm defaultTopic={topic} />
          </div>
        </Reveal>
      </div>
    </>
  );
}