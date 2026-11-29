"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useReducedMotion } from "motion/react";

type Photo = { src: string; alt: string };

export default function PhotoCarousel({ images }: { images: Photo[] }) {
  const reduce = useReducedMotion();
  const plugins = useMemo(
    () => (reduce ? [] : [Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })]),
    [reduce]
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, plugins);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => { emblaApi.off("select", onSelect).off("reInit", onSelect); };
  }, [emblaApi]);

  if (!images.length) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  const arrow = "flex h-12 w-12 items-center justify-center border border-paper/40 text-xl transition hover:bg-paper hover:text-ink";

  return (
    <section className="mt-20 bg-ink py-16 text-paper" aria-roledescription="carousel" aria-label="Galeri photoshoot Notraz">
      <div className="mx-auto mb-8 flex max-w-7xl items-end justify-between px-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-paper/50">Lookbook</p>
          <h2 className="mt-1 text-3xl font-bold uppercase tracking-tight md:text-5xl">Photoshoot</h2>
        </div>
        <p className="font-heading text-lg font-bold tabular-nums">
          {pad(selected + 1)} <span className="text-paper/40">/ {pad(images.length)}</span>
        </p>
      </div>

      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img, i) => (
            <div key={img.src} className="min-w-0 flex-[0_0_88%] px-2 md:flex-[0_0_72%] lg:flex-[0_0_62%]"
              aria-roledescription="slide" aria-label={`${i + 1} dari ${images.length}`}>
              <div className={`relative aspect-4/5 overflow-hidden bg-steel transition duration-500 md:aspect-video ${
                i === selected ? "scale-100 opacity-100" : "scale-[0.96] opacity-50"}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 62vw, 88vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl justify-end gap-3 px-4">
        <button onClick={() => emblaApi?.scrollPrev()} aria-label="Foto sebelumnya" className={arrow}>←</button>
        <button onClick={() => emblaApi?.scrollNext()} aria-label="Foto berikutnya" className={arrow}>→</button>
      </div>
    </section>
  );
}