"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-slate-700 bg-navy-950 select-none">
      {/* After Image (base) */}
      <img
        src={afterSrc}
        alt={`${alt} - Sesudah`}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-emerald-600/90 text-white text-[11px] font-bold uppercase tracking-wider shadow">
        Sesudah
      </span>

      {/* Before Image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${alt} - Sebelum`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-navy-950/90 border border-slate-600 text-amber-400 text-[11px] font-bold uppercase tracking-wider shadow">
          Sebelum
        </span>
      </div>

      {/* Divider line & handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-500 text-navy-950 flex items-center justify-center shadow-lg border-2 border-white">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      {/* Range control */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Geser untuk membandingkan foto sebelum dan sesudah renovasi"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </div>
  );
}
