"use client";
import Noise from "@/components/bits/Noise";

export default function GrainOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-60 hidden opacity-[0.07] md:block motion-reduce:hidden">
      <Noise opacity={25} fps={3} />
    </div>
  );
}