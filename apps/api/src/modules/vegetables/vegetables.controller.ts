import type { RouteHandler } from "@hono/zod-openapi";

import type { Vegetable } from "@vegelivery/db";

import type { VegetableResponse } from "./vegetables.schemas.js";
import type {
  createVegetableRoute,
  readVegetableRoute,
  readVegetablesRoute,
} from "./vegetables.routes.js";
import type { VegetablesService } from "./vegetables.service.js";

function toVegetableResponse(vegetable: Vegetable): VegetableResponse {
  if (vegetable.name === null) {
    throw new Error("Vegetable is missing a name");
  }

  return {
    id: vegetable.id,
    name: vegetable.name,
    createdAt: vegetable.createdAt.toISOString(),
    updatedAt: vegetable.updatedAt.toISOString(),
  };
}

export function vegetablesController(service: VegetablesService) {
  const createVegetable: RouteHandler<typeof createVegetableRoute> = async (c) => {
    const input = c.req.valid("json");
    const vegetable = await service.create(input);

    return c.json(toVegetableResponse(vegetable), 201);
  };

  const readVegetables: RouteHandler<typeof readVegetablesRoute> = async (c) => {
    const vegetables = await service.findAll();

    return c.json(vegetables.map(toVegetableResponse), 200);
  };

  const readVegetable: RouteHandler<typeof readVegetableRoute> = async (c) => {
    const { id } = c.req.valid("param");
    const vegetable = await service.findById(id);

    if (!vegetable) {
      return c.json({ message: "Vegetable not found" }, 404);
    }

    return c.json(toVegetableResponse(vegetable), 200);
  };

  return {
    createVegetable,
    readVegetables,
    readVegetable,
  };
}
