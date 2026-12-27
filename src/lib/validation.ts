import { z } from "zod";

export const rfqSchema = z.object({
  full_name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  company_name: z.string().min(2, "Nama perusahaan/instansi wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  phone: z
    .string()
    .min(9, "Nomor WhatsApp/Telepon minimal 9 digit")
    .regex(/^[0-9+\-\s()]+$/, "Nomor telepon hanya boleh berisi angka"),
  project_category: z.enum([
    "gedung",
    "jalan_jembatan",
    "infrastruktur",
    "renovasi",
    "konsultasi",
  ]),
  location: z.string().min(3, "Lokasi proyek wajib diisi"),
  estimated_budget: z.string().min(2, "Pilih kisaran anggaran"),
  target_timeline: z.string().min(2, "Pilih target waktu pelaksanaan"),
  description: z
    .string()
    .min(15, "Jelaskan ruang lingkup proyek minimal 15 karakter"),
  estimated_rab_value: z.number().optional(),
});

export type RfqFormValues = z.infer<typeof rfqSchema>;

export const pdfLeadSchema = z.object({
  full_name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  company_name: z.string().min(2, "Nama perusahaan/instansi wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  phone: z
    .string()
    .min(9, "Nomor WhatsApp/Telepon minimal 9 digit")
    .regex(/^[0-9+\-\s()]+$/, "Nomor telepon hanya boleh berisi angka"),
  purpose: z.enum([
    "tender",
    "vendor_list",
    "penawaran_langsung",
    "referensi",
  ]),
});

export type PdfLeadFormValues = z.infer<typeof pdfLeadSchema>;
