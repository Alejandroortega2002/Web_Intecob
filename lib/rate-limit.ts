// Lightweight in-memory token bucket. For production, swap with Upstash / Redis.

type Bucket = { tokens: number; updatedAt: number };

const buckets = new Map<string, Bucket>();

const CAPACITY = 5;
const REFILL_PER_MIN = 5;
const WINDOW_MS = 60_000;

export function allow(key: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const b = buckets.get(key) ?? { tokens: CAPACITY, updatedAt: now };
  const elapsed = now - b.updatedAt;
  const refilled = Math.min(
    CAPACITY,
    b.tokens + (elapsed / WINDOW_MS) * REFILL_PER_MIN,
  );
  if (refilled < 1) {
    const retryAfter = Math.ceil(((1 - refilled) * WINDOW_MS) / REFILL_PER_MIN / 1000);
    buckets.set(key, { tokens: refilled, updatedAt: now });
    return { ok: false, retryAfter };
  }
  buckets.set(key, { tokens: refilled - 1, updatedAt: now });
  return { ok: true, retryAfter: 0 };
}

if (typeof globalThis !== 'undefined') {
  setInterval(() => {
    const cutoff = Date.now() - WINDOW_MS * 30;
    for (const [k, v] of buckets) if (v.updatedAt < cutoff) buckets.delete(k);
  }, WINDOW_MS).unref?.();
}
