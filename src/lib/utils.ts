import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000_000) {
    return `Rp ${(value / 1_000_000_000).toFixed(1).replace(".", ",")} M`;
  }
  if (value >= 1_000_000) {
    return `Rp ${(value / 1_000_000).toFixed(0)} Jt`;
  }
  return formatRupiah(value);
}

export const CATEGORY_LABELS: Record<string, string> = {
  gedung: "Gedung",
  jalan_jembatan: "Jalan & Jembatan",
  infrastruktur: "Infrastruktur",
  renovasi: "Renovasi",
  konsultasi: "Konsultasi Teknik",
};
