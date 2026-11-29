"use client";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }}>{children}</ReactLenis>;
}