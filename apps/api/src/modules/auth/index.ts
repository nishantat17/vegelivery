import { auth } from "./auth.js";
import { createAuthRouter } from "./auth.routes.js";

export const authRouter = createAuthRouter(auth);

export { auth };
