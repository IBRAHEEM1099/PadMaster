import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { config }from "dotenv"

config({ path: ".env" });

const rateLimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(100,"60 s")
})

export default rateLimit