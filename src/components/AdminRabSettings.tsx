"use client";

import { useEffect, useState } from "react";
import { Calculator, Loader2, RotateCcw, Save, AlertTriangle } from "lucide-react";
import {
  DEFAULT_RAB_CONFIG,
  type CalcCategory,
  type QualityTier,
  type RabConfig,
} from "@/lib/rab-config";
import { formatRupiah } from "@/lib/utils";

interface AdminRabSettingsProps {
  onNotify: (type: "success" | "error", message: string) => void;
}

const INPUT_CLS =
  "w-full rounded-lg border border-slate-700 bg-navy-950 text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500";

export function AdminRabSettings({ onNotify }: AdminRabSettingsProps) {
  const [config, setConfig] = useState<RabConfig>(DEFAULT_RAB_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/rab-settings", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.baseRates && data.tiers && data.regions) {
          setConfig(data as RabConfig);
        }
      })
      .catch(() => {
        onNotify("error", "Gagal memuat pengaturan RAB saat ini.");
      })
      .finally(() => setLoading(false));
  }, [onNotify]);

  const breakdownTotal =
    config.breakdown.materialPct +
    config.breakdown.laborPct +
    config.breakdown.equipmentPct +
    config.breakdown.overheadK3Pct;
  const breakdownValid = Math.abs(breakdownTotal - 100) < 0.01;

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!breakdownValid) {
      onNotify("error", "Total proporsi biaya harus tepat 100%.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/rab-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify("error", json.error || "Gagal menyimpan pengaturan RAB.");
        return;
      }
      setConfig(json.config as RabConfig);
      onNotify(
        "success",
        "Pengaturan Kalkulator RAB berhasil disimpan dan langsung aktif."
      );
    } catch {
      onNotify("error", "Terjadi gangguan koneksi saat menyimpan.");
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setConfig(DEFAULT_RAB_CONFIG);
    onNotify("success", "Form dikembalikan ke nilai default (belum disimpan).");
  }

  if (loading) {
    return (
      <div className="dark-glass rounded-2xl p-10 flex items-center justify-center gap-2 text-slate-300 text-sm">
        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
        Memuat pengaturan Kalkulator RAB...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header banner */}
      <div className="dark-glass rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-white text-base">
              Pengaturan Nilai Kalkulator RAB
            </h2>
            <p className="text-xs text-slate-400">
              Perubahan disimpan ke{" "}
              <code className="font-mono bg-navy-950 px-1.5 py-0.5 rounded text-slate-300">
                data/rab-config.json
              </code>{" "}
              dan langsung dipakai pada halaman <strong>/</strong> &amp;{" "}
              <strong>/kalkulator</strong>.
              {config.updatedAt && (
                <span className="ml-1 text-emerald-400">
                  (Terakhir diubah:{" "}
                  {new Date(config.updatedAt).toLocaleString("id-ID")})
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-amber-400 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Default
          </button>
          <button
            type="submit"
            disabled={saving || !breakdownValid}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-navy-950 text-xs font-bold cursor-pointer shadow-lg shadow-amber-500/20"
          >
            {saving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                Simpan Pengaturan
              </>
            )}
          </button>
        </div>
      </div>

      {/* 1. Harga Dasar per m2 */}
      <div className="dark-glass rounded-2xl p-6 space-y-4">
        <h3 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider">
          1. Harga Satuan Dasar per m²
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(Object.keys(config.baseRates) as CalcCategory[]).map((key) => {
            const item = config.baseRates[key];
            return (
              <div
                key={key}
                className="p-4 rounded-xl bg-navy-950/60 border border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-amber-400 font-mono">
                    {key}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {formatRupiah(item.rate)} / {item.unit}
                  </span>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Label Kategori
                  </label>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        baseRates: {
                          ...config.baseRates,
                          [key]: { ...item, label: e.target.value },
                        },
                      })
                    }
                    className={INPUT_CLS}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-3 sm:col-span-1">
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Tarif (Rp / m²)
                    </label>
                    <input
                      type="number"
                      min={1000}
                      step={50000}
                      value={item.rate}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          baseRates: {
                            ...config.baseRates,
                            [key]: {
                              ...item,
                              rate: Math.max(0, Number(e.target.value) || 0),
                            },
                          },
                        })
                      }
                      className={INPUT_CLS}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Luas Min (m²)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={item.minArea}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          baseRates: {
                            ...config.baseRates,
                            [key]: {
                              ...item,
                              minArea: Math.max(1, Number(e.target.value) || 1),
                            },
                          },
                        })
                      }
                      className={INPUT_CLS}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Luas Maks (m²)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={item.maxArea}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          baseRates: {
                            ...config.baseRates,
                            [key]: {
                              ...item,
                              maxArea: Math.max(1, Number(e.target.value) || 1),
                            },
                          },
                        })
                      }
                      className={INPUT_CLS}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Faktor Mutu & Wilayah */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dark-glass rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider">
            2. Pengali Spesifikasi Mutu
          </h3>
          <div className="space-y-3">
            {(Object.keys(config.tiers) as QualityTier[]).map((t) => {
              const tier = config.tiers[t];
              return (
                <div
                  key={t}
                  className="p-3.5 rounded-xl bg-navy-950/60 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center"
                >
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Label ({t})
                    </label>
                    <input
                      type="text"
                      value={tier.label}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          tiers: {
                            ...config.tiers,
                            [t]: { ...tier, label: e.target.value },
                          },
                        })
                      }
                      className={INPUT_CLS}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Faktor (×)
                    </label>
                    <input
                      type="number"
                      step={0.01}
                      min={0.1}
                      max={10}
                      value={tier.factor}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          tiers: {
                            ...config.tiers,
                            [t]: {
                              ...tier,
                              factor: Number(e.target.value) || 1,
                            },
                          },
                        })
                      }
                      className={INPUT_CLS}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dark-glass rounded-2xl p-6 space-y-4">
          <h3 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider">
            3. Indeks Wilayah (IKK)
          </h3>
          <div className="space-y-3">
            {config.regions.map((r, idx) => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl bg-navy-950/60 border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center"
              >
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Nama Zona
                  </label>
                  <input
                    type="text"
                    value={r.label}
                    onChange={(e) => {
                      const next = [...config.regions];
                      next[idx] = { ...r, label: e.target.value };
                      setConfig({ ...config, regions: next });
                    }}
                    className={INPUT_CLS}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Faktor (×)
                  </label>
                  <input
                    type="number"
                    step={0.01}
                    min={0.1}
                    max={10}
                    value={r.factor}
                    onChange={(e) => {
                      const next = [...config.regions];
                      next[idx] = {
                        ...r,
                        factor: Number(e.target.value) || 1,
                      };
                      setConfig({ ...config, regions: next });
                    }}
                    className={INPUT_CLS}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Proporsi Biaya, Kenaikan Lantai & PPN */}
      <div className="dark-glass rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider">
            4. Proporsi Biaya, Kenaikan Lantai &amp; PPN
          </h3>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              breakdownValid
                ? "bg-emerald-500/15 border border-emerald-400/30 text-emerald-300"
                : "bg-rose-500/15 border border-rose-400/30 text-rose-300"
            }`}
          >
            Total Proporsi: {breakdownTotal.toFixed(1).replace(/\.0$/, "")}%
          </span>
        </div>

        {!breakdownValid && (
          <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Jumlah Material + Upah + Peralatan + Overhead &amp; K3 harus tepat{" "}
            <strong>100%</strong> agar bisa disimpan.
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Material (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={config.breakdown.materialPct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  breakdown: {
                    ...config.breakdown,
                    materialPct: Number(e.target.value) || 0,
                  },
                })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Upah Kerja (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={config.breakdown.laborPct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  breakdown: {
                    ...config.breakdown,
                    laborPct: Number(e.target.value) || 0,
                  },
                })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Peralatan (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={config.breakdown.equipmentPct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  breakdown: {
                    ...config.breakdown,
                    equipmentPct: Number(e.target.value) || 0,
                  },
                })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Overhead &amp; K3 (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={config.breakdown.overheadK3Pct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  breakdown: {
                    ...config.breakdown,
                    overheadK3Pct: Number(e.target.value) || 0,
                  },
                })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              Kenaikan / Lantai (%)
            </label>
            <input
              type="number"
              min={0}
              max={50}
              step={0.5}
              value={config.floorIncrementPct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  floorIncrementPct: Number(e.target.value) || 0,
                })
              }
              className={INPUT_CLS}
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">
              PPN (%)
            </label>
            <input
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={config.ppnPct}
              onChange={(e) =>
                setConfig({
                  ...config,
                  ppnPct: Number(e.target.value) || 0,
                })
              }
              className={INPUT_CLS}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
