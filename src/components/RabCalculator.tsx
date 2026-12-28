"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, Info, Layers, ShieldAlert } from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import {
  DEFAULT_RAB_CONFIG,
  type CalcCategory,
  type QualityTier,
  type RabConfig,
} from "@/lib/rab-config";

export function RabCalculator() {
  const [config, setConfig] = useState<RabConfig>(DEFAULT_RAB_CONFIG);
  const [category, setCategory] = useState<CalcCategory>("gedung");
  const [tier, setTier] = useState<QualityTier>("standar");
  const [region, setRegion] = useState("jateng_diy");
  const [area, setArea] = useState(500);
  const [areaInput, setAreaInput] = useState("500");
  const [floors, setFloors] = useState(2);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/rab-settings", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && data.baseRates && data.tiers && data.regions) {
          setConfig(data as RabConfig);
        }
      })
      .catch(() => {
        // Keep DEFAULT_RAB_CONFIG on network failure
      });
    return () => {
      active = false;
    };
  }, []);

  const result = useMemo(() => {
    const base = config.baseRates[category];
    const tFactor = config.tiers[tier].factor;
    const rFactor =
      config.regions.find((r) => r.id === region)?.factor ?? 1.0;
    const floorMultiplier =
      category === "gedung"
        ? 1 + (floors - 1) * (config.floorIncrementPct / 100)
        : 1;

    const effectiveArea = category === "gedung" ? area * floors : area;
    const unitPrice = Math.round(
      base.rate * tFactor * rFactor * floorMultiplier
    );
    const subtotal = unitPrice * effectiveArea;

    const material = Math.round(subtotal * (config.breakdown.materialPct / 100));
    const labor = Math.round(subtotal * (config.breakdown.laborPct / 100));
    const equipment = Math.round(subtotal * (config.breakdown.equipmentPct / 100));
    const overheadK3 = Math.round(
      subtotal * (config.breakdown.overheadK3Pct / 100)
    );
    const ppn = Math.round(subtotal * (config.ppnPct / 100));
    const grandTotal = subtotal + ppn;

    return {
      effectiveArea,
      unitPrice,
      subtotal,
      material,
      labor,
      equipment,
      overheadK3,
      ppn,
      grandTotal,
    };
  }, [config, category, tier, region, area, floors]);

  const rfqLink = `/rfq?kategori=${
    category === "jalan" ? "jalan_jembatan" : category === "gudang" ? "gedung" : category
  }&estimasi=${result.grandTotal}`;

  return (
    <div className="dark-glass rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-xl">
              Kalkulator Estimasi Biaya (RAB Kasar)
            </h3>
            <p className="text-xs text-slate-400">
              Simulasi awal berbasis referensi AHSP 2026 — bukan penawaran mengikat.
            </p>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            1. Jenis Pekerjaan Konstruksi
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(Object.keys(config.baseRates) as CalcCategory[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  category === key
                    ? "bg-amber-500 border-amber-400 text-navy-950 shadow-md shadow-amber-500/20"
                    : "bg-navy-950/70 border-slate-700 text-slate-200 hover:border-amber-400/70"
                }`}
              >
                <p className="text-sm font-bold">{config.baseRates[key].label}</p>
                <p
                  className={`text-[11px] mt-0.5 ${
                    category === key ? "text-navy-900 font-semibold" : "text-slate-400"
                  }`}
                >
                  Mulai {formatRupiah(config.baseRates[key].rate)} / m²
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Area & Floors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                2. Luas {category === "gedung" ? "per Lantai" : "Area"} (m²)
              </label>
              <span className="text-sm font-extrabold text-amber-400">
                {area.toLocaleString("id-ID")} m²
              </span>
            </div>
            <input
              type="range"
              min={config.baseRates[category].minArea}
              max={config.baseRates[category].maxArea}
              step={50}
              value={Math.min(
                config.baseRates[category].maxArea,
                Math.max(config.baseRates[category].minArea, area)
              )}
              onChange={(e) => {
                const next = Number(e.target.value);
                setArea(next);
                setAreaInput(String(next));
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <input
              type="number"
              min={1}
              value={areaInput}
              onChange={(e) => {
                const raw = e.target.value;
                setAreaInput(raw);
                const parsed = Number(raw);
                if (raw !== "" && Number.isFinite(parsed) && parsed > 0) {
                  setArea(parsed);
                }
              }}
              onBlur={() => {
                const parsed = Number(areaInput);
                if (areaInput.trim() === "" || !Number.isFinite(parsed) || parsed < 1) {
                  const fallback = config.baseRates[category].minArea;
                  setArea(fallback);
                  setAreaInput(String(fallback));
                } else {
                  setArea(parsed);
                  setAreaInput(String(parsed));
                }
              }}
              placeholder="Masukkan luas (m²)"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-navy-950 px-3 py-2 text-sm font-semibold text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {category === "gedung" ? (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Jumlah Lantai
              </label>
              <div className="flex items-center gap-2 mt-2">
                {[1, 2, 3, 4, 6, 8].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setFloors(n)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-bold border transition-all cursor-pointer ${
                      floors === n
                        ? "bg-amber-500 border-amber-400 text-navy-950"
                        : "bg-navy-950/70 border-slate-700 text-slate-300 hover:border-amber-400"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-amber-400" /> Total luas konstruksi:{" "}
                <strong className="text-white">{result.effectiveArea.toLocaleString("id-ID")} m²</strong>
              </p>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Lokasi Proyek (Indeks IKK)
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full mt-2 rounded-lg border border-slate-700 bg-navy-950 px-3 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {config.regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label} (×{r.factor.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Region when Gedung */}
        {category === "gedung" && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              3. Zona Lokasi Proyek (Indeks Kemahalan Konstruksi)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {config.regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    region === r.id
                      ? "bg-amber-500 text-navy-950 border-amber-400"
                      : "bg-navy-950/70 text-slate-300 border-slate-700 hover:border-amber-400"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quality Tier */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            {category === "gedung" ? "4." : "3."} Spesifikasi Mutu Bangunan
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(Object.keys(config.tiers) as QualityTier[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  tier === t
                    ? "bg-amber-500/15 border-amber-400 ring-1 ring-amber-400"
                    : "bg-navy-950/60 border-slate-700 hover:border-slate-500"
                }`}
              >
                <p className="text-xs font-bold text-white">
                  {config.tiers[t].label}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  {config.tiers[t].desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-5 bg-navy-950 blueprint-grid-dark text-white p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-700/70">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
              Estimasi Total (+ PPN {config.ppnPct}%)
            </p>
            <p className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              {formatRupiah(result.grandTotal)}
            </p>
            <p className="text-xs text-slate-400 mt-1.5">
              Harga satuan rata-rata:{" "}
              <span className="text-slate-200 font-semibold">
                {formatRupiah(result.unitPrice)} / m²
              </span>
            </p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-700/80 text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Rincian Proporsi Biaya
            </p>
            {[
              {
                label: `Material SNI (${config.breakdown.materialPct}%)`,
                value: result.material,
                pct: config.breakdown.materialPct,
                color: "bg-amber-400",
              },
              {
                label: `Upah Tenaga Kerja (${config.breakdown.laborPct}%)`,
                value: result.labor,
                pct: config.breakdown.laborPct,
                color: "bg-sky-400",
              },
              {
                label: `Peralatan & Mobilisasi (${config.breakdown.equipmentPct}%)`,
                value: result.equipment,
                pct: config.breakdown.equipmentPct,
                color: "bg-emerald-400",
              },
              {
                label: `Overhead, K3 & Profit (${config.breakdown.overheadK3Pct}%)`,
                value: result.overheadK3,
                pct: config.breakdown.overheadK3Pct,
                color: "bg-indigo-400",
              },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{row.label}</span>
                  <span className="font-semibold text-white">
                    {formatRupiah(row.value)}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full ${row.color}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex justify-between text-xs pt-2 border-t border-slate-800 text-slate-400">
              <span>PPN {config.ppnPct}% (Faktur Pajak PKP)</span>
              <span className="text-slate-200 font-semibold">
                {formatRupiah(result.ppn)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700 text-[11px] text-slate-300 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              Untuk penawaran tender resmi (BQ &amp; AHSP terikat), kirim gambar
              DED atau jadwal survey lokasi gratis melalui formulir RFQ.
            </span>
          </div>
          <Link
            href={rfqLink}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/20"
          >
            Ajukan RAB Resmi &amp; Survey Gratis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
            <Info className="w-3 h-3" /> Respon tim estimator ≤ 1×24 jam kerja
          </p>
        </div>
      </div>
    </div>
  );
}
