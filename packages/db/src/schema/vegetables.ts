import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const vegetables = pgTable("vegetables", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", {
    length: 20,
  }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Vegetable = typeof vegetables.$inferSelect;
export type NewVegetable = typeof vegetables.$inferInsert;
