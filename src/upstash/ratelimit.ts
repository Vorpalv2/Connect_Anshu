import { RedisClient } from "@/upstash/redis";

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetSeconds: number;
};

/**
 * Simple fixed-window rate limiter backed by Upstash Redis.
 * Fails open if Redis credentials are not configured (e.g. local dev).
 */
export async function checkRateLimit(
  identifier: string,
  {
    prefix,
    limit,
    windowSeconds,
  }: { prefix: string; limit: number; windowSeconds: number }
): Promise<RateLimitResult> {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return { allowed: true, remaining: limit, resetSeconds: windowSeconds };
  }

  const key = `ratelimit:${prefix}:${identifier}`;

  try {
    const count = await RedisClient.incr(key);
    if (count === 1) {
      await RedisClient.expire(key, windowSeconds);
    }

    const ttl = await RedisClient.ttl(key);
    const resetSeconds = ttl > 0 ? ttl : windowSeconds;

    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
      resetSeconds,
    };
  } catch (error) {
    console.error("[RateLimit] Redis error, failing open:", error);
    return { allowed: true, remaining: limit, resetSeconds: windowSeconds };
  }
}

export function extractClientIp(headerSource: Headers): string {
  const forwarded = headerSource.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headerSource.get("x-real-ip") ?? "anonymous";
}
