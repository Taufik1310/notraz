import TextLoop from "@/components/bits/TextLoop";

// Bar 36px. Lebar dalam 2400px → 1 satuan viewBox = 2px.
// Ukuran piksel = nilai prop × 2 (ribbonWidth 18 → 36px, fontSize 8.5 → 17px).
export default function TopTape() {
  return (
    <div className="relative h-9 overflow-hidden bg-white" role="region" aria-label="Pengumuman Notraz">
      <div className="absolute left-1/2 top-1/2 w-[2400px] -translate-x-1/2 -translate-y-1/2">
        <TextLoop
          text="NOTRAZ WORLD 351"
          separator="✦"
          shape="line"
          speed={60}
          draggable
          pauseOnHover
          ribbon
          ribbonColor="#fffff"
          ribbonWidth={18}
          color="#120f17"
          fontSize={8.5}
          fontWeight={800}
          letterSpacing={0.6}
        />
      </div>
    </div>
  );
}