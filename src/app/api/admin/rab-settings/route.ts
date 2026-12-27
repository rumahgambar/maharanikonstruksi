import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  DEFAULT_RAB_CONFIG,
  rabConfigSchema,
  type RabConfig,
} from "@/lib/rab-config";
import { requireAdminApi } from "@/lib/auth";

export const runtime = "nodejs";

const CONFIG_DIR = path.join(process.cwd(), "data");
const CONFIG_PATH = path.join(CONFIG_DIR, "rab-config.json");

function readRabConfig(): RabConfig {
  try {
    if (!fs.existsSync(CONFIG_PATH)) return DEFAULT_RAB_CONFIG;
    const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
    const parsed = rabConfigSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return DEFAULT_RAB_CONFIG;
    return parsed.data;
  } catch {
    return DEFAULT_RAB_CONFIG;
  }
}

export async function GET() {
  const config = readRabConfig();
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: Request) {
  const { errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const parsed = rabConfigSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Konfigurasi RAB tidak valid.";
      return NextResponse.json(
        { error: firstError, details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const saved: RabConfig = {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };

    fs.mkdirSync(CONFIG_DIR, { recursive: true });
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(saved, null, 2), "utf-8");

    return NextResponse.json({ ok: true, config: saved }, { status: 200 });
  } catch (err) {
    console.error("[Save RAB Settings Error]", err);
    return NextResponse.json(
      { error: "Gagal menyimpan pengaturan kalkulator RAB." },
      { status: 500 }
    );
  }
}
