import type { MiddlewareHandler } from "hono";
import { logger as defaultLogger } from "hono/logger";
import { OpenAPIHono } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";

type Bindings = {
  ENVIRONMENT: string;
};

export type AppLogger = MiddlewareHandler | false;

export type CreateAppOptions = {
  logger?: AppLogger;
};

function resolveLogger(
  logger: AppLogger | undefined,
): MiddlewareHandler | undefined {
  if (logger === false) {
    return undefined;
  }

  return logger ?? defaultLogger();
}

export const createApp = ({ logger }: CreateAppOptions = {}) => {
  const app = new OpenAPIHono<{ Bindings: Bindings }>();
  const loggerMiddleware = resolveLogger(logger);

  if (loggerMiddleware) {
    app.use(loggerMiddleware);
  }

  app.get("/health", (c) => c.json({ status: "ok" }));
  app.get(
    "/docs",
    Scalar({
      url: "/openapi.json",
      pageTitle: "Vegelivery API",
      theme: "alternate",
    }),
  );
  app.doc("/openapi.json", {
    openapi: "3.0.0",
    info: {
      version: "1.0.0",
      title: "Vegelivery API",
    },
  });

  return app;
};
