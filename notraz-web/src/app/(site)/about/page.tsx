import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { photoshoot } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description: "Notraz adalah local hype streetwear dari Bandung. Street 4 Life.",
};

const values = [
  { t: "Bold", d: "Desain berani dengan identitas visual yang langsung dikenali, tanpa basa-basi." },
  { t: "Rebellious", d: "Lahir dari budaya jalanan. Kami membuat pakaian untuk mereka yang berani tampil beda." },
  { t: "Local to Global", d: "Berakar di Bandung, terbuka untuk kolaborasi lintas batas dan komunitas." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Street 4 Life">Local hype streetwear dari Bandung.</PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 className="font-heading text-3xl font-bold uppercase leading-tight md:text-4xl">THIS A NEW BRAND IN THE WORLD<br />
          &quot;NOTRAZ 351 WORLD&quot;</h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-steel md:col-span-7">
          <p>NOTRAZ weren&apos;t born in high-rises. NOTRAZ came straight up from the block, where the walls talk, the pavement knows what&apos;s up, and dusty speakers are always bumping heavy beats.<br />
          Street culture was our playground.<br />
          This brand is straight-up street culture translated. It&apos;s about keeping it 100%, and that non-stop hustle that never sleeps.</p>
          <p>Notraz adalah brand streetwear lokal dari Bandung. Kami lahir dari budaya jalanan Indonesia dan membawanya ke dalam setiap koleksi.</p>
          <p>“Street 4 Life” bukan sekadar tagline. Itu sikap kami: streetwear adalah gaya hidup</p>
          <p>Kami percaya brand lokal bisa berdiri sejajar di panggung global, dan kami terbuka berkolaborasi dengan siapa pun yang punya semangat yang sama.</p>
        </Reveal>
      </section>

      {photoshoot[1] && (
        <div className="relative h-[60vh] min-h-90 w-full overflow-hidden bg-ink">
          <Image src={photoshoot[1].src} alt={photoshoot[1].alt} fill sizes="100vw" className="object-cover" />
        </div>
      )}

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-px px-4 py-20 md:grid-cols-3 md:gap-10">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08} className="border-t border-paper/20 pt-6">
              <p className="text-xs font-bold tracking-[0.3em] text-paper/40">0{i + 1}</p>
              <h3 className="mt-3 font-heading text-2xl font-bold uppercase">{v.t}</h3>
              <p className="mt-3 text-paper/60">{v.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h2 className="font-heading text-3xl font-bold uppercase md:text-5xl">Gabung bareng Notraz</h2>
        <p className="mt-4 text-steel">Lihat koleksi terbaru atau ajak kami berkolaborasi.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/shop" className="bg-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-paper transition hover:bg-steel">Lihat Koleksi</Link>
          <Link href="/contact?topic=Kolaborasi" className="border-2 border-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] transition hover:bg-ink hover:text-paper">Ajak Kolaborasi</Link>
        </div>
      </Reveal>
    </>
  );
}