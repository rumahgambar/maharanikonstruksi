import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { invalidatePdfCache } from "@/lib/pdf-cache";
import { requireAdminApi } from "@/lib/auth";

export const runtime = "nodejs";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(req: Request) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const projectIdRaw = String(formData.get("projectId") || "project");
    const projectId = projectIdRaw.replace(/[^a-zA-Z0-9_-]/g, "");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Format harus JPG, PNG, atau WEBP." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 5 MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public", "images", "uploads");
    fs.mkdirSync(uploadDir, { recursive: true });

    const filename = `${projectId}-${Date.now()}${ext}`;
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);
    invalidatePdfCache();

    return NextResponse.json(
      { ok: true, url: `/images/uploads/${filename}`, filename },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Upload Project Image Error]", err);
    return NextResponse.json(
      { error: "Gagal menyimpan foto proyek." },
      { status: 500 }
    );
  }
}
