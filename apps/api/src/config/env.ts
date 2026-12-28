import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    PORT: z.coerce
      .number({ error: "PORT must be a valid integer" })
      .default(8000),
    DATABASE_URL: z.url({ error: "DATABASE_URL must be a valid URL" }),
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.url(),
    WEB_URL: z.url().default("http://localhost:3000"),
    RESEND_API_KEY: z.string().min(1),
  },
  runtimeEnv: process.env,
});
