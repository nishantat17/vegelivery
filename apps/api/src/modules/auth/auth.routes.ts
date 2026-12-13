import { Hono } from "hono";

export interface AuthHandler {
  handler: (request: Request) => Promise<Response>;
}

export function createAuthRouter(auth: AuthHandler) {
  const router = new Hono();

  router.all("/*", (c) => auth.handler(c.req.raw));

  return router;
}
