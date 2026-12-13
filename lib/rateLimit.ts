interface RateBucket {
  timestamps: number[];
}

const globalForRateLimit = globalThis as unknown as {
  __portfolioRateLimit?: Map<string, RateBucket>;
};

const buckets = globalForRateLimit.__portfolioRateLimit ?? new Map<string, RateBucket>();
if (process.env.NODE_ENV !== "production") {
  globalForRateLimit.__portfolioRateLimit = buckets;
}

/** Extracts a best-effort client identifier from request headers. */
export function getClientKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

/** Sliding-window in-memory rate limiter for public API routes. */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (buckets.size > 500) {
    buckets.forEach((bucket, bucketKey) => {
      if (!bucket.timestamps.some((ts) => ts > cutoff)) {
        buckets.delete(bucketKey);
      }
    });
  }

  const entry = buckets.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => ts > cutoff);

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });
  return { allowed: true, retryAfterSec: 0 };
}
