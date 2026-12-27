import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "maharani_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 jam

// Kredensial default tersimpan dalam bentuk salt + scrypt hash (BUKAN plaintext).
// Bisa dioverride kapan saja melalui Environment Variables di Vercel/.env.local:
//   ADMIN_EMAIL, ADMIN_PASSWORD_HASH, ADMIN_SESSION_SECRET
const DEFAULT_ADMIN_EMAIL = "maharanijasakonstruksi@gmail.com";
const DEFAULT_ADMIN_PASSWORD_HASH =
  "36fd220c197ea4c485f64fcae75973e4:afd89c84b67a5122f6b8c7ed1173dcdc3dc52f4da31b1b9eab4de6022c71f6c118e3f1536fdd543dfef848de0c190092f45f0f7e2830fbd0b57dc8c638658958";

export interface AdminSessionPayload {
  email: string;
  role: "admin";
  iat: number;
  exp: number;
}

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
}

function getPasswordHash(): string {
  return (
    process.env.ADMIN_PASSWORD_HASH || DEFAULT_ADMIN_PASSWORD_HASH
  ).trim();
}

function getSessionSecret(): Buffer {
  const raw =
    process.env.ADMIN_SESSION_SECRET ||
    `${getPasswordHash()}::cv-maharani-session-v1`;
  return crypto.createHash("sha256").update(raw).digest();
}

export function verifyAdminCredentials(
  emailInput: string,
  passwordInput: string
): boolean {
  const normalizedEmail = emailInput.trim().toLowerCase();
  const expectedEmail = getAdminEmail();

  const emailBufA = Buffer.from(normalizedEmail);
  const emailBufB = Buffer.from(expectedEmail);
  const emailMatch =
    emailBufA.length === emailBufB.length &&
    crypto.timingSafeEqual(emailBufA, emailBufB);

  const stored = getPasswordHash();
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;

  const expectedKey = Buffer.from(keyHex, "hex");
  const derivedKey = crypto.scryptSync(passwordInput, salt, expectedKey.length);
  const passwordMatch =
    derivedKey.length === expectedKey.length &&
    crypto.timingSafeEqual(derivedKey, expectedKey);

  return emailMatch && passwordMatch;
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");
}

export function createAdminSessionToken(email: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    email: email.trim().toLowerCase(),
    role: "admin",
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString(
    "base64url"
  );
  const sig = signPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined | null
): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = signPayload(encoded);
  const sigBufA = Buffer.from(sig);
  const sigBufB = Buffer.from(expectedSig);
  if (
    sigBufA.length !== sigBufB.length ||
    !crypto.timingSafeEqual(sigBufA, sigBufB)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as Partial<AdminSessionPayload>;
    const now = Math.floor(Date.now() / 1000);
    if (
      parsed.role !== "admin" ||
      typeof parsed.email !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp < now
    ) {
      return null;
    }
    return parsed as AdminSessionPayload;
  } catch {
    return null;
  }
}

export function getAdminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export async function requireAdminApi(): Promise<
  | { session: AdminSessionPayload; errorResponse: null }
  | { session: null; errorResponse: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      errorResponse: NextResponse.json(
        { error: "Akses ditolak. Silakan login sebagai admin." },
        { status: 401 }
      ),
    };
  }
  return { session, errorResponse: null };
}
