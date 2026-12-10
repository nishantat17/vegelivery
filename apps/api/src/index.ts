import "./env.js";
import { serve } from "@hono/node-server";

import app from "./app.js";
import { env } from "./env.js";

serve(
  {
    fetch: app.fetch,
    port: env.PORT,
  },
  (info) => {
    // oxlint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
