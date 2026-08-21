import { Redis } from "@upstash/redis";

export const RedisClient = Redis.fromEnv()
