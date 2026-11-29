"use client";
import { FormEvent, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/lib/site";

const topics = ["Tanya produk", "Pesanan di Shopee", "Kolaborasi", "Lainnya"];
const field = "w-full border border-steel/30 bg-white px-3 py-3 text-sm outline-none focus:border-ink";

export default function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(defaultTopic && topics.includes(defaultTopic) ? defaultTopic : topics[0]);
  const [message, setMessage] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const text = `Halo Notraz, saya ${name.trim()}.\nTopik: ${topic}\n\n${message.trim()}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Nama</label>
        <input id="c-name" required value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="c-topic" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Topik</label>
        <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Pesan</label>
        <textarea id="c-msg" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
      </div>
      <button className="flex w-full items-center justify-center gap-2 bg-ink py-4 text-sm font-bold uppercase tracking-[0.2em] text-paper transition hover:bg-steel">
        <FaWhatsapp className="text-lg" /> Kirim lewat WhatsApp
      </button>
      <p className="text-xs text-steel/60">Pesan dikirim melalui WhatsApp ke admin Notraz.</p>
    </form>
  );
}