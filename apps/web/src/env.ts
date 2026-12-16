import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_API_URL: z
      .url({ error: "VITE_API_URL must be a valid URL." })
      .default("http://localhost:8000"),
    VITE_WEB_URL: z
      .url({ error: "VITE_WEB_URL must be a valid URL." })
      .default("http://localhost:3000"),
  },
  runtimeEnv: import.meta.env,
});
