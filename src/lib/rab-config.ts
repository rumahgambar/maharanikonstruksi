import { z } from "zod";

export type CalcCategory = "gedung" | "gudang" | "jalan" | "renovasi";
export type QualityTier = "ekonomis" | "standar" | "premium";

export interface RabBaseRate {
  label: string;
  unit: string;
  minArea: number;
  maxArea: number;
  rate: number;
}

export interface RabTierConfig {
  label: string;
  desc: string;
  factor: number;
}

export interface RabRegionConfig {
  id: string;
  label: string;
  factor: number;
}

export interface RabConfig {
  baseRates: Record<CalcCategory, RabBaseRate>;
  tiers: Record<QualityTier, RabTierConfig>;
  regions: RabRegionConfig[];
  floorIncrementPct: number;
  breakdown: {
    materialPct: number;
    laborPct: number;
    equipmentPct: number;
    overheadK3Pct: number;
  };
  ppnPct: number;
  updatedAt?: string;
}

export const DEFAULT_RAB_CONFIG: RabConfig = {
  baseRates: {
    gedung: {
      label: "Gedung Bertingkat / Kantor",
      unit: "m²",
      minArea: 100,
      maxArea: 10000,
      rate: 5800000,
    },
    gudang: {
      label: "Gudang & Pabrik Baja WF",
      unit: "m²",
      minArea: 200,
      maxArea: 15000,
      rate: 3900000,
    },
    jalan: {
      label: "Jalan Aspal Hotmix / Rigid",
      unit: "m²",
      minArea: 300,
      maxArea: 20000,
      rate: 1250000,
    },
    renovasi: {
      label: "Renovasi & Fit-Out Komersial",
      unit: "m²",
      minArea: 50,
      maxArea: 5000,
      rate: 2950000,
    },
  },
  tiers: {
    ekonomis: {
      label: "Ekonomis (SNI Dasar)",
      desc: "Fungsional, efisien, material SNI standar.",
      factor: 0.88,
    },
    standar: {
      label: "Standar Komersial",
      desc: "Rekomendasi untuk kantor, ruko & infrastruktur.",
      factor: 1.0,
    },
    premium: {
      label: "Premium / Heavy-Duty",
      desc: "Fasad curtain wall, MEP lengkap, finishing eksekutif.",
      factor: 1.28,
    },
  },
  regions: [
    { id: "jawa", label: "Jawa & Bali", factor: 1.0 },
    { id: "sumatra", label: "Sumatra", factor: 1.08 },
    { id: "kalimantan", label: "Kalimantan & Sulawesi", factor: 1.15 },
    { id: "timur", label: "Maluku, NTT & Papua", factor: 1.26 },
  ],
  floorIncrementPct: 4,
  breakdown: {
    materialPct: 56,
    laborPct: 24,
    equipmentPct: 9,
    overheadK3Pct: 11,
  },
  ppnPct: 11,
};

const baseRateSchema = z.object({
  label: z.string().min(1),
  unit: z.string().min(1),
  minArea: z.number().min(1),
  maxArea: z.number().min(1),
  rate: z.number().min(1000),
});

const tierSchema = z.object({
  label: z.string().min(1),
  desc: z.string().min(1),
  factor: z.number().min(0.1).max(10),
});

const regionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  factor: z.number().min(0.1).max(10),
});

export const rabConfigSchema = z.object({
  baseRates: z.object({
    gedung: baseRateSchema,
    gudang: baseRateSchema,
    jalan: baseRateSchema,
    renovasi: baseRateSchema,
  }),
  tiers: z.object({
    ekonomis: tierSchema,
    standar: tierSchema,
    premium: tierSchema,
  }),
  regions: z.array(regionSchema).min(1),
  floorIncrementPct: z.number().min(0).max(50),
  breakdown: z
    .object({
      materialPct: z.number().min(0).max(100),
      laborPct: z.number().min(0).max(100),
      equipmentPct: z.number().min(0).max(100),
      overheadK3Pct: z.number().min(0).max(100),
    })
    .refine(
      (b) =>
        Math.abs(
          b.materialPct + b.laborPct + b.equipmentPct + b.overheadK3Pct - 100
        ) < 0.01,
      { message: "Total proporsi biaya harus tepat 100%." }
    ),
  ppnPct: z.number().min(0).max(30),
  updatedAt: z.string().optional(),
});
