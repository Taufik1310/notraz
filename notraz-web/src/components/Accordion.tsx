export default function Accordion({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-steel/15 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold uppercase tracking-wider [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 max-w-3xl text-sm leading-relaxed text-steel">{children}</div>
    </details>
  );
}