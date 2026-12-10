import { createDb } from "@vegelivery/db/server";
import { env } from "../env.js";

export const db = createDb(env.DATABASE_URL);
