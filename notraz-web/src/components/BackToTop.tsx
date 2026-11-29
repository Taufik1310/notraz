"use client";
import { useLenis } from "lenis/react";

export default function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="uppercase tracking-[0.2em] transition hover:text-paper"
    >
      Kembali ke atas ↑
    </button>
  );
}