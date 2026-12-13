import { createRoute, OpenAPIHono } from "@hono/zod-openapi";

import { vegetablesController } from "./vegetables.controller.js";
import {
  createVegetableSchema,
  vegetableErrorResponseSchema,
  vegetableIdParamsSchema,
  vegetableResponseSchema,
  vegetablesResponseSchema,
} from "./vegetables.schemas.js";
import type { VegetablesService } from "./vegetables.service.js";

export const createVegetableRoute = createRoute({
  method: "post",
  summary: "New vegetable",
  description: "Create new vegetable.",
  tags: ["Vegetables"],
  path: "/",
  request: {
    body: {
      content: {
        "application/json": {
          schema: createVegetableSchema,
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        "application/json": {
          schema: vegetableResponseSchema,
        },
      },
      description: "Vegetable item created.",
    },
  },
});

export const readVegetablesRoute = createRoute({
  method: "get",
  summary: "All vegetables",
  tags: ["Vegetables"],
  path: "/",
  responses: {
    200: {
      content: {
        "application/json": {
          schema: vegetablesResponseSchema,
        },
      },
      description: "All vegetable items.",
    },
  },
});

export const readVegetableRoute = createRoute({
  method: "get",
  summary: "Get vegetable by id",
  tags: ["Vegetables"],
  path: "/{id}",
  request: {
    params: vegetableIdParamsSchema,
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: vegetableResponseSchema,
        },
      },
      description: "Vegetable item.",
    },
    404: {
      content: {
        "application/json": {
          schema: vegetableErrorResponseSchema,
        },
      },
      description: "Vegetable item not found.",
    },
  },
});

export function vegetablesRouter(service: VegetablesService) {
  const router = new OpenAPIHono();
  const controller = vegetablesController(service);

  router.openapi(createVegetableRoute, controller.createVegetable);
  router.openapi(readVegetablesRoute, controller.readVegetables);
  router.openapi(readVegetableRoute, controller.readVegetable);

  return router;
}
