import { honoLogger } from "@logtape/hono";

import { authRouter } from "./modules/auth/index.js";
import { vegetableModule } from "./modules/vegetables/index.js";
import { createApp } from "./lib/create-app.js";
import { configureLogger } from "./core/logger.js";

await configureLogger();
const app = createApp({
  logger: honoLogger(),
});

// Routes
app.route("/auth", authRouter);
app.route("/vegetables", vegetableModule.router);

export default app;
