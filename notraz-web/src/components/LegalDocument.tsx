export type LegalSection = { title: string; paragraphs?: string[]; list?: string[] };

export default function LegalDocument({ updated, intro, sections }: { updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <p className="text-xs uppercase tracking-wider text-steel/60">Terakhir diperbarui: {updated}</p>
      <p className="mt-4 text-lg leading-relaxed text-steel">{intro}</p>
      <div className="mt-12 space-y-10">
        {sections.map((s, i) => (
          <section key={s.title}>
            <h2 className="font-heading text-xl font-bold uppercase">
              <span className="mr-3 text-steel/30">{String(i + 1).padStart(2, "0")}</span>{s.title}
            </h2>
            {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed text-steel">{p}</p>)}
            {s.list && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-steel">
                {s.list.map((li) => <li key={li}>{li}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}