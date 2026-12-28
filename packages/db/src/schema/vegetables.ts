import { pgTable, uuid, varchar, text, numeric } from "drizzle-orm/pg-core";
import { timeStamps } from "./commons.ts";

export const vegetables = pgTable("vegetables", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", {
    length: 20,
  }),
  description: text("description"),
  pricePerKg: numeric("price_per_kg", {
    mode: "number",
    precision: 5,
    scale: 2,
  }),
  imgUrl: text("img_url"),
  ...timeStamps,
});

export type Vegetable = typeof vegetables.$inferSelect;
export type NewVegetable = typeof vegetables.$inferInsert;
