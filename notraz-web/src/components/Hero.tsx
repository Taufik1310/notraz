import Image from "next/image";
import Link from "next/link";
import { heroImage } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative h-[calc(100svh-4rem-2.25rem)] min-h-130 overflow-hidden bg-ink">
      <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" className="hero-zoom object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/20" />
      <h1 className="sr-only">Notraz — Street 4 Life</h1>
      <div className="absolute inset-x-0 bottom-12 flex justify-center">
        <Link href="/shop"
          className="bg-paper px-10 py-4 text-sm font-bold uppercase tracking-[0.25em] text-ink transition-all duration-300 hover:bg-white hover:tracking-[0.35em]">
          Shop Now
        </Link>
      </div>
    </section>
  );
}