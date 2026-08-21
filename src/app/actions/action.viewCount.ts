"use server"
import { RedisClient as redis } from "@/upstash/redis";


export async function incrementViews(slug: string): Promise<number> {
  if (!slug) return 0;

  try {
    const views = await redis.incr(`views:${slug}`);
    return views;
  } catch (error) {
    // Look at your Node.js terminal to see this error!
    console.error('[Server Action Error] Redis increment failed:', error);

    // 👈 2. CRITICAL: You must return a number here!
    // If you only log the error and don't return, the browser gets `undefined`.
    return 0;
  }
}
