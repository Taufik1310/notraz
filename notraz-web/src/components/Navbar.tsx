"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { FaInstagram, FaTiktok } from "react-icons/fa6";
import { nav, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

function MenuIcon({ open }: { open: boolean }) {
  const base = "absolute left-0 h-[3px] bg-current transition-all duration-300";
  const skew = "-skew-x-[20deg]";
  return (
    <span className="relative block h-5.25 w-8" aria-hidden="true">
      <span className={`${base} ${open ? "top-2.25 w-8 rotate-45" : `${skew} top-0 w-8 group-hover:w-5`}`} />
      <span className={`${base} ${open ? "top-2.25 w-0 opacity-0" : `${skew} top-2.25 w-5 group-hover:w-8`}`} />
      <span className={`${base} ${open ? "top-2.25 w-8 -rotate-45" : `${skew} top-4.5 w-6 group-hover:w-8`}`} />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
    </svg>
  );
}

const Logo = ({ className }: { className: string }) => (
  <Image src={site.logo} alt="Notraz" width={160} height={48} priority className={className} />
);

export default function Navbar() {
  const router = useRouter();
  const lenis = useLenis();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  // kunci scroll saat menu / search terbuka
  useEffect(() => {
    const locked = menu || search;
    document.body.style.overflow = locked ? "hidden" : "";
    if (locked) lenis?.stop(); else lenis?.start();
    return () => { document.body.style.overflow = ""; lenis?.start(); };
  }, [menu, search, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenu(false); setSearch(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const term = q.trim();
    setSearch(false);
    router.push(term ? `/shop?search=${encodeURIComponent(term)}` : "/shop");
  }

  const drawerLinks = [{ href: "/", label: "Home" }, ...nav];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-paper">
        <nav aria-label="Navigasi utama" className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-4">
          <button onClick={() => setMenu(true)} aria-label="Buka menu" aria-expanded={menu}
            className="group -ml-2 justify-self-start p-2">
            <MenuIcon open={false} />
          </button>

          <Link href="/" aria-label="Notraz, ke beranda" className="justify-self-center">
            <Logo className="h-9 w-auto" />
          </Link>

          <button onClick={() => setSearch(true)} aria-label="Cari produk" className="-mr-2 justify-self-end p-2">
            <SearchIcon />
          </button>
        </nav>
      </header>

      {/* Drawer menu */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div key="backdrop" className="fixed inset-0 z-60 bg-black/60"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenu(false)} />
            <motion.aside key="drawer" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent
              className="fixed inset-y-0 left-0 z-70 flex w-full max-w-md flex-col overflow-y-auto bg-ink text-paper"
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease }}>
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <Logo className="h-10 w-auto" />
                <button onClick={() => setMenu(false)} aria-label="Tutup menu" className="group -mr-2 p-2">
                  <MenuIcon open />
                </button>
              </div>

              <ul className="flex-1 space-y-3 px-6 py-10">
                {drawerLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, ease }}>
                    <Link href={l.href} onClick={() => setMenu(false)}
                      className="group flex items-baseline gap-4 font-heading text-5xl font-bold uppercase leading-tight">
                      <span className="text-xs font-normal text-paper/40">0{i + 1}</span>
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="border-t border-white/10 px-6 py-6">
                <p className="text-xs uppercase tracking-[0.3em] text-paper/40">Street 4 Life</p>
                <div className="mt-4 flex gap-5 text-2xl">
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Notraz"><FaInstagram /></a>
                  <a href={site.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok Notraz"><FaTiktok /></a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {search && (
          <motion.div role="dialog" aria-modal="true" aria-label="Cari produk"
            className="fixed inset-0 z-80 bg-ink/95 text-paper backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button onClick={() => setSearch(false)} aria-label="Tutup pencarian" className="group absolute right-4 top-5 p-2">
              <MenuIcon open />
            </button>
            <form onSubmit={onSearch} className="mx-auto flex h-full max-w-3xl flex-col justify-center px-6">
              <label htmlFor="site-search" className="text-xs uppercase tracking-[0.4em] text-paper/50">Cari produk</label>
              <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Hoodie, tee, jacket…"
                className="mt-4 border-b-2 border-paper bg-transparent pb-3 font-heading text-3xl font-bold uppercase outline-none placeholder:text-paper/25 md:text-6xl" />
              <p className="mt-4 text-xs text-paper/40">Enter untuk mencari · Esc untuk menutup</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}