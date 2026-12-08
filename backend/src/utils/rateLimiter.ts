interface RateEntry {
  timestamps: number[];
}

/**
 * Simple sliding-window IP rate limiter for spam protection on booking endpoints.
 */
export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, RateEntry>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 5, windowMs = 10 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const cutoff = now - this.windowMs;
    const entry = this.store.get(key) ?? { timestamps: [] };
    entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

    if (entry.timestamps.length >= this.maxRequests) {
      const oldest = entry.timestamps[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.store.set(key, entry);
      return { allowed: false, retryAfterSec };
    }

    entry.timestamps.push(now);
    this.store.set(key, entry);

    // Opportunistic cleanup so memory stays bounded.
    if (this.store.size > 5000) {
      for (const [storedKey, storedEntry] of this.store.entries()) {
        if (storedEntry.timestamps.every((t) => t <= cutoff)) {
          this.store.delete(storedKey);
        }
      }
    }

    return { allowed: true, retryAfterSec: 0 };
  }

  reset(): void {
    this.store.clear();
  }
}
