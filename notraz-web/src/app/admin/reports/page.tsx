
"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import { rupiah } from "@/lib/api";

type Report = {
  from: string;
  to: string;
  total_clicks: number;
  products: {
    name: string | null;
    price: number | null;
    clicks: number;
  }[];
};

const today = () => new Date().toISOString().slice(0, 10);

const daysAgo = (n: number) =>
  new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);

export default function ReportsPage() {
  const [from, setFrom] = useState(daysAgo(29));
  const [to, setTo] = useState(today());

  const [data, setData] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [loadedRange, setLoadedRange] = useState("");

  const currentRange = `${from}_${to}`;
  const loading = loadedRange !== currentRange;

  useEffect(() => {
    let active = true;
    const range = `${from}_${to}`;

    adminFetch<Report>(`/reports?from=${from}&to=${to}`)
      .then((result) => {
        if (!active) return;

        setData(result);
        setError("");
        setLoadedRange(range);
      })
      .catch((err) => {
        if (!active) return;

        setData(null);
        setError((err as Error).message);
        setLoadedRange(range);
      });

    return () => {
      active = false;
    };
  }, [from, to]);

  function exportCsv() {
    if (!data) return;

    const rows = data.products.map(
      (p) =>
        `"${(p.name ?? "").replace(/"/g, '""')}",${p.price ?? 0},${p.clicks}`
    );

    const csv = [
      "Produk,Harga,Klik Buy Now",
      ...rows,
    ].join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-notraz-${data.from}_${data.to}.csv`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold uppercase">
        Reports
      </h1>

      {/* Filter Periode */}
      <div className="flex flex-wrap items-end gap-3 text-xs">
        <label>
          Dari
          <input
            type="date"
            value={from}
            max={to}
            onChange={(e) => setFrom(e.target.value)}
            className="mt-1 block border border-steel/30 bg-white px-3 py-2 text-sm"
          />
        </label>

        <label>
          Sampai
          <input
            type="date"
            value={to}
            min={from}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 block border border-steel/30 bg-white px-3 py-2 text-sm"
          />
        </label>

        <button
          onClick={exportCsv}
          disabled={!data?.products.length || loading}
          className="bg-ink px-4 py-2 text-sm font-bold uppercase text-paper disabled:opacity-40"
        >
          Export CSV
        </button>
      </div>

      {/* Error */}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Loading */}
      {loading ? (
        <div className="space-y-4">
          <div className="h-24 animate-pulse bg-white" />
          <div className="h-48 animate-pulse bg-white" />

          <p className="text-center text-sm text-steel">
            Memuat laporan...
          </p>
        </div>
      ) : data ? (
        <>
          {/* Total Klik */}
          <div className="bg-white p-4 shadow-sm">
            <p className="text-xs uppercase text-steel/60">
              Total klik Buy Now
            </p>

            <p className="text-3xl font-bold">
              {data.total_clicks}
            </p>
          </div>

          {/* Tabel Laporan */}
          <div className="overflow-x-auto bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-xs uppercase text-steel/60">
                <tr>
                  <th className="p-3">Produk</th>
                  <th>Harga</th>
                  <th className="pr-3 text-right">
                    Klik
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.products.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="p-4 text-steel/60"
                    >
                      Belum ada klik pada periode ini.
                    </td>
                  </tr>
                )}

                {data.products.map((p, i) => (
                  <tr
                    key={i}
                    className="border-b last:border-0"
                  >
                    <td className="p-3 font-semibold">
                      {p.name ?? "(produk dihapus)"}
                    </td>

                    <td>
                      {p.price ? rupiah(p.price) : "-"}
                    </td>

                    <td className="pr-3 text-right font-bold">
                      {p.clicks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : !error ? (
        <p className="py-12 text-center text-sm text-steel">
          Tidak ada data laporan.
        </p>
      ) : null}
    </div>
  );
}
