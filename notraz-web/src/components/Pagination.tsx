import Link from "next/link";

function pageList(current: number, last: number): (number | "…")[] {
  const set = new Set([1, last, current - 1, current, current + 1]);
  const list = [...set].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  list.forEach((p, i) => {
    if (i && p - list[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

export default function Pagination({ current, last, params }: { current: number; last: number; params: URLSearchParams }) {
  if (last <= 1) return null;

  const href = (p: number) => {
    const n = new URLSearchParams(params);
    if (p > 1) n.set("page", String(p)); else n.delete("page");
    const qs = n.toString();
    return qs ? `/shop?${qs}` : "/shop";
  };

  const cell = "flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-bold transition";
  const idle = "border-steel/30 hover:border-ink";
  const off = "border-steel/10 text-steel/30";

  return (
    <nav aria-label="Halaman" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {current > 1
        ? <Link href={href(current - 1)} aria-label="Halaman sebelumnya" className={`${cell} ${idle}`}>←</Link>
        : <span className={`${cell} ${off}`}>←</span>}

      {pageList(current, last).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-steel/40">…</span>
        ) : (
          <Link key={p} href={href(p)} aria-current={p === current ? "page" : undefined}
            className={`${cell} ${p === current ? "border-ink bg-ink text-paper" : idle}`}>{p}</Link>
        )
      )}

      {current < last
        ? <Link href={href(current + 1)} aria-label="Halaman berikutnya" className={`${cell} ${idle}`}>→</Link>
        : <span className={`${cell} ${off}`}>→</span>}
    </nav>
  );
}