import { FaInstagram, FaTiktok } from "react-icons/fa6";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function SocialCTA() {
  const btn = "flex items-center justify-center gap-3 border-2 border-ink px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] transition";
  return (
    <section className="mt-24 border-y-2 border-ink">
      <Reveal className="mx-auto max-w-5xl px-4 py-16 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-steel/60">Join the community</p>
        <h2 className="mt-3 font-heading text-4xl font-bold uppercase leading-tight md:text-6xl">
          Follow Notraz,<br />don&apos;t miss the drop
        </h2>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer"
            className={`${btn} bg-ink text-paper hover:bg-paper hover:text-ink`}>
            <FaInstagram className="text-xl" /> Instagram
          </a>
          <a href={site.tiktok} target="_blank" rel="noopener noreferrer"
            className={`${btn} hover:bg-ink hover:text-paper`}>
            <FaTiktok className="text-xl" /> TikTok
          </a>
        </div>
      </Reveal>
    </section>
  );
}