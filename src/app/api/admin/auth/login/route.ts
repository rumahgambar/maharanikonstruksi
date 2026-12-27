import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth";

export const runtime = "nodejs";

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(1, "Password wajib diisi."),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input login tidak valid." },
        { status: 400 }
      );
    }

    const ok = verifyAdminCredentials(parsed.data.email, parsed.data.password);
    if (!ok) {
      // Penundaan kecil untuk memperlambat percobaan brute-force
      await new Promise((r) => setTimeout(r, 600));
      return NextResponse.json(
        { error: "Email atau password admin salah." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(parsed.data.email);
    const res = NextResponse.json({
      ok: true,
      email: parsed.data.email.trim().toLowerCase(),
    });
    res.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses login admin." },
      { status: 500 }
    );
  }
}
