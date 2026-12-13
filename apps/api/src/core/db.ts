import { createDb } from "@vegelivery/db/server";

import { env } from "../config/env.js";

export const db = createDb(env.DATABASE_URL);

export type { Database } from "@vegelivery/db/server";
