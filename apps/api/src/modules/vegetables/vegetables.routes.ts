import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { bodyLimit } from "hono/body-limit";

import { vegetablesController } from "./vegetables.controller.js";
import type { VegetablesService } from "./vegetables.service.js";
import {
  createVegetableRequest,
  createVegetableResponse,
  errorResponse,
  getAllVegetablesResponse,
  getVegetableByIdRequest,
  getVegetableByIdResponse,
} from "@vegelivery/domain/api";

export const createVegetableRoute = createRoute({
  method: "post",
  summary: "New vegetable",
  description: "Create new vegetable.",
  tags: ["Vegetables"],
  path: "/",
  middleware: [
    bodyLimit({
      maxSize: 5 * 1024 * 1024,
      onError: (c) => c.json({ error: "File size is too large." }, 413),
    }),
  ],
  request: {
    body: {
      required: true,
      content: {
        "multipart/form-data": {
          schema: createVegetableRequest,
        },
      },
    },
  },
  responses: {
    201: {
      content: {
        "application/json": {
          schema: createVegetableResponse,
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
          schema: getAllVegetablesResponse,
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
    params: getVegetableByIdRequest,
  },
  responses: {
    200: {
      content: {
        "application/json": {
          schema: getVegetableByIdResponse,
        },
      },
      description: "Vegetable item.",
    },
    404: {
      content: {
        "application/json": {
          schema: errorResponse,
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
