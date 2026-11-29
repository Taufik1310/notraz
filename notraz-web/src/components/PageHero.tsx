export default function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.4em] text-paper/50">{eyebrow}</p>
        <h1 className="mt-3 font-heading text-4xl font-bold uppercase leading-none md:text-7xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-paper/60">{children}</p>}
      </div>
    </section>
  );
}