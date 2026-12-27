import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { getCmsData } from "./cms-store";
import { ORG_STRUCTURE, PROJECT_WORKFLOW_STEPS } from "./data";

const CACHE_DIR = path.join(process.cwd(), "data", "cache");
const PDF_CACHE_FILE = path.join(CACHE_DIR, "company-profile.pdf");
const META_CACHE_FILE = path.join(CACHE_DIR, "company-profile.meta.json");
const CACHE_SCHEMA_VERSION = "v13";

export function computeCmsHash(): string {
  const cms = getCmsData();
  const payload = JSON.stringify({
    v: CACHE_SCHEMA_VERSION,
    cms,
    org: ORG_STRUCTURE,
    workflow: PROJECT_WORKFLOW_STEPS,
  });
  return crypto.createHash("sha256").update(payload).digest("hex").slice(0, 16);
}

export function readCachedPdf(expectedHash: string): Buffer | null {
  try {
    if (!fs.existsSync(PDF_CACHE_FILE) || !fs.existsSync(META_CACHE_FILE)) {
      return null;
    }
    const metaRaw = fs.readFileSync(META_CACHE_FILE, "utf-8");
    const meta = JSON.parse(metaRaw) as { hash?: string };
    if (meta.hash !== expectedHash) {
      return null;
    }
    return fs.readFileSync(PDF_CACHE_FILE);
  } catch {
    return null;
  }
}

export function writeCachedPdf(buffer: Buffer, hash: string): void {
  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
    fs.writeFileSync(PDF_CACHE_FILE, buffer);
    fs.writeFileSync(
      META_CACHE_FILE,
      JSON.stringify(
        { hash, generatedAt: new Date().toISOString() },
        null,
        2
      ),
      "utf-8"
    );
  } catch {
    // Non-fatal: still return generated PDF even if disk cache cannot write
  }
}

export function invalidatePdfCache(): void {
  try {
    if (fs.existsSync(PDF_CACHE_FILE)) fs.unlinkSync(PDF_CACHE_FILE);
    if (fs.existsSync(META_CACHE_FILE)) fs.unlinkSync(META_CACHE_FILE);
  } catch {
    // Ignore cleanup errors
  }
}
