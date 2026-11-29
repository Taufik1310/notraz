import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import BackToTop from "@/components/BackToTop";
import { getCategories } from "@/lib/api";
import { site } from "@/lib/site";
import CurrentYear from "./CurrentYear";

const info = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const heading = "text-xs font-bold uppercase tracking-[0.3em] text-paper/40";
const link = "inline-block text-sm text-paper/80 transition hover:translate-x-1 hover:text-white";

export default async function Footer() {
  const categories = await getCategories().catch(() => []);
  const wa = `https://wa.me/${site.whatsapp}`;

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image src={site.logo} alt="Notraz" width={160} height={48} className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-paper/60">
              THIS A NEW BRAND IN THE WORLD<br />
              &quot;NOTRAZ 351 WORLD&quot;
            </p>
            <a href={site.shopee} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-paper/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] transition hover:bg-paper hover:text-ink">
              Belanja di Shopee ↗
            </a>
          </div>

          <div className="md:col-span-2">
            <h3 className={heading}>Shop</h3>
            <ul className="mt-5 space-y-3">
              <li><Link href="/shop" className={link}>All Products</Link></li>
              {categories.map((c) => (
                <li key={c.id}><Link href={`/shop?category=${c.slug}`} className={link}>{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className={heading}>Info</h3>
            <ul className="mt-5 space-y-3">
              {info.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className={heading}>Connect</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { href: site.instagram, icon: <FaInstagram />, label: "Instagram" },
                { href: site.tiktok, icon: <FaTiktok />, label: "TikTok" },
                { href: wa, icon: <FaWhatsapp />, label: "WhatsApp" },
              ].map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-paper/80 transition hover:text-white">
                    <span className="text-lg">{s.icon}</span> {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-paper/40">Bandung, Jawa Barat</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 py-6 text-xs text-paper/40">
          <p>© <CurrentYear /> Notraz. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>

      <p aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-heading font-bold leading-[0.8] tracking-tighter text-transparent"
        style={{ fontSize: "clamp(5rem, 24vw, 26rem)", WebkitTextStroke: "1px rgba(245,245,245,0.22)" }}>
        NOTRAZ
      </p>
    </footer>
  );
}