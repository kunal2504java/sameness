import { NextRequest } from "next/server";
import { scrapeUrl } from "@/lib/firecrawl";
import { AnalysisResult, analyzePage, normalizeUrl } from "@/lib/analyzer";

const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;

type CacheEntry = { result: AnalysisResult; expires: number };

declare global {
  // eslint-disable-next-line no-var
  var __samenessCache: Map<string, CacheEntry> | undefined;
  // eslint-disable-next-line no-var
  var __samenessRateLimit: Map<string, number[]> | undefined;
  // eslint-disable-next-line no-var
  var __samenessProcessedCount: number | undefined;
}

const cache = globalThis.__samenessCache ?? new Map<string, CacheEntry>();
const rateLimit = globalThis.__samenessRateLimit ?? new Map<string, number[]>();
let processedCount = globalThis.__samenessProcessedCount ?? 4098;

globalThis.__samenessCache = cache;
globalThis.__samenessRateLimit = rateLimit;
globalThis.__samenessProcessedCount = processedCount;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const history = rateLimit.get(ip) || [];
  const fresh = history.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (fresh.length >= RATE_LIMIT_MAX) return false;
  fresh.push(now);
  rateLimit.set(ip, fresh);
  return true;
}

function getCached(url: string): AnalysisResult | null {
  const entry = cache.get(url);
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    cache.delete(url);
    return null;
  }
  return entry.result;
}

function setCached(url: string, result: AnalysisResult) {
  cache.set(url, { result, expires: Date.now() + CACHE_TTL_MS });
}

export async function POST(req: NextRequest) {
  let body: { url?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawUrl = body.url;
  if (!rawUrl || typeof rawUrl !== "string") {
    return Response.json({ error: "A URL is required" }, { status: 400 });
  }

  let normalized: string;
  try {
    normalized = normalizeUrl(rawUrl);
  } catch {
    return Response.json(
      { error: "That doesn't look like a valid URL." },
      { status: 400 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return Response.json(
      { error: "Rate limit: 5 runs per 10 minutes." },
      { status: 429 }
    );
  }

  const cached = getCached(normalized);
  if (cached) {
    return Response.json(cached);
  }

  try {
    const markdown = await scrapeUrl(normalized);
    if (!markdown || markdown.trim().length < 40) {
      throw new Error("Page returned no usable content");
    }

    processedCount += 1;
    globalThis.__samenessProcessedCount = processedCount;

    const result = analyzePage(normalized, markdown, processedCount);
    setCached(normalized, result);
    return Response.json(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown scrape error";
    console.error("[analyze] error", message);
    return Response.json(
      {
        error:
          "Specimen rejected. The machine couldn't read this page — check the URL and resubmit.",
      },
      { status: 502 }
    );
  }
}
