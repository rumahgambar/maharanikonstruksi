import { NextResponse } from "next/server";
import {
  CMS_SECTION_KEYS,
  getCmsData,
  saveCmsSection,
  type CmsSectionKey,
} from "@/lib/cms-store";
import { invalidatePdfCache } from "@/lib/pdf-cache";
import { requireAdminApi } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const section = searchParams.get("section") as CmsSectionKey | null;
    const data = getCmsData();

    if (section) {
      if (!CMS_SECTION_KEYS.includes(section)) {
        return NextResponse.json(
          { error: "Bagian data tidak valid." },
          { status: 400 }
        );
      }
      return NextResponse.json({ section, data: data[section] });
    }

    return NextResponse.json({ data });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat data CMS." },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = (await req.json()) as {
      section?: string;
      data?: unknown;
    };

    const section = body?.section as CmsSectionKey | undefined;
    if (!section || !CMS_SECTION_KEYS.includes(section)) {
      return NextResponse.json(
        { error: "Parameter section tidak valid." },
        { status: 400 }
      );
    }

    if (section === "companyInfo") {
      if (!body.data || typeof body.data !== "object" || Array.isArray(body.data)) {
        return NextResponse.json(
          { error: "Format companyInfo harus berupa objek." },
          { status: 400 }
        );
      }
    } else if (!Array.isArray(body.data)) {
      return NextResponse.json(
        { error: `Format ${section} harus berupa daftar (array).` },
        { status: 400 }
      );
    }

    const updated = saveCmsSection(section, body.data as never);
    invalidatePdfCache();
    return NextResponse.json({
      success: true,
      section,
      data: updated[section],
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan data CMS." },
      { status: 500 }
    );
  }
}
