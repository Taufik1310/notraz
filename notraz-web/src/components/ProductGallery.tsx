
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";

type Img = {
  id: number;
  url: string;
};

const arrow =
  "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink/70 text-paper backdrop-blur transition hover:bg-ink";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProductGallery({
  images,
  name,
}: {
  images: Img[];
  name: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 1,
  });

  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);

  const lenis = useLenis();

  // Sinkronisasi slide aktif
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelected(emblaApi.selectedScrollSnap());
    };

    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  // Mengatur zoom dan keyboard navigation
  useEffect(() => {
    if (!zoom) return;

    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoom(false);
      }

      if (e.key === "ArrowRight") {
        emblaApi?.scrollNext();
      }

      if (e.key === "ArrowLeft") {
        emblaApi?.scrollPrev();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom, lenis, emblaApi]);

  if (!images.length) {
    return <div className="aspect-4/5 bg-steel" />;
  }

  const many = images.length > 1;

  return (
    <div className="flex flex-col gap-3 md:flex-row-reverse">
      {/* Main Gallery */}
      <div className="relative min-w-0 flex-1">
        <div ref={emblaRef} className="overflow-hidden bg-steel">
          <div className="flex">
            {images.map((img, i) => (
              <div
                key={img.id}
                className="relative aspect-4/5 min-w-0 flex-[0_0_100%] cursor-zoom-in"
                onClick={() => setZoom(true)}
              >
                <Image
                  src={img.url}
                  alt={`${name}, foto ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(min-width:768px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows & Counter */}
        {many && (
          <>
            <button
              aria-label="Foto sebelumnya"
              onClick={() => emblaApi?.scrollPrev()}
              className={`${arrow} left-3`}
            >
              ←
            </button>

            <button
              aria-label="Foto berikutnya"
              onClick={() => emblaApi?.scrollNext()}
              className={`${arrow} right-3`}
            >
              →
            </button>

            <span className="absolute bottom-3 left-3 bg-ink/70 px-2 py-1 font-heading text-xs font-bold tabular-nums text-paper backdrop-blur">
              {pad(selected + 1)} / {pad(images.length)}
            </span>
          </>
        )}

        {/* Zoom Button */}
        <button
          aria-label="Perbesar foto"
          onClick={() => setZoom(true)}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-ink/70 text-paper backdrop-blur transition hover:bg-ink"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </button>
      </div>

      {/* Thumbnail Gallery */}
      {many && (
        <div className="flex gap-2 overflow-x-auto md:w-20 md:flex-col md:overflow-visible">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Lihat foto ${i + 1}`}
              className={`relative aspect-4/5 w-16 shrink-0 bg-steel transition md:w-full ${
                i === selected
                  ? "ring-2 ring-ink"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              <Image
                src={img.url}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoom && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ${name}`}
            className="fixed inset-0 z-90 bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
          >
            <div className="absolute inset-4 md:inset-12">
              <Image
                src={images[selected].url}
                alt={`${name}, foto ${selected + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Close Button */}
            <button
              aria-label="Tutup"
              onClick={() => setZoom(false)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-paper/40 text-paper hover:bg-paper hover:text-ink"
            >
              ✕
            </button>

            {/* Zoom Navigation */}
            {many && (
              <>
                <button
                  aria-label="Foto sebelumnya"
                  onClick={(e) => {
                    e.stopPropagation();
                    emblaApi?.scrollPrev();
                  }}
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/40 text-paper hover:bg-paper hover:text-ink"
                >
                  ←
                </button>

                <button
                  aria-label="Foto berikutnya"
                  onClick={(e) => {
                    e.stopPropagation();
                    emblaApi?.scrollNext();
                  }}
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/40 text-paper hover:bg-paper hover:text-ink"
                >
                  →
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
