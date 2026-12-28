import type { NewVegetable, Vegetable } from "@vegelivery/db";
import { vegetables } from "@vegelivery/db";

import type { Database } from "../../core/db.js";

export interface VegetablesRepository {
  create: (input: NewVegetable) => Promise<Vegetable>;
  findAll: () => Promise<Array<Vegetable>>;
  findById: (id: string) => Promise<Vegetable | null>;
}

export function vegetablesRepository(db: Database): VegetablesRepository {
  return {
    create: async (input) => {
      const [vegetable] = await db
        .insert(vegetables)
        .values({
          name: input.name,
          description: input.description,
          pricePerKg: input.pricePerKg,
          imgUrl: input.imgUrl,
        })
        .returning();

      if (!vegetable) {
        throw new Error("Failed to create vegetable");
      }

      return vegetable;
    },
    findAll: async () => {
      return db.select().from(vegetables).orderBy(vegetables.createdAt);
    },
    findById: async (id) => {
      const vegetable = await db.query.vegetables.findFirst({
        where: (fields, { eq }) => eq(fields.id, id),
      });

      return vegetable ?? null;
    },
  };
}
