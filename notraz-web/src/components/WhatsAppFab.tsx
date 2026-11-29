"use client";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/lib/site";

export default function WhatsAppFab() {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}`;
  return (
    <motion.a
      href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat With Us via WhatsApp"
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
      className="wa-fab fixed bottom-5 right-4 z-58 flex items-center gap-2 bg-ink px-4 py-3 text-xs font-bold uppercase tracking-[0.15em] text-paper shadow-xl shadow-black/30 ring-1 ring-paper/30 md:right-6"
    >
      <FaWhatsapp className="text-lg" /> Chat With Us
    </motion.a>
  );
}