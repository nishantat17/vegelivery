import { z } from "@hono/zod-openapi";

export const createVegetableSchema = z.object({
  name: z.string().trim().min(1).max(20),
});

export const vegetableResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const vegetableIdParamsSchema = z.object({
  id: z.uuid(),
});

export const vegetablesResponseSchema = z.array(vegetableResponseSchema);

export const vegetableErrorResponseSchema = z.object({
  message: z.string(),
});

export type CreateVegetableInput = z.infer<typeof createVegetableSchema>;
export type VegetableResponse = z.infer<typeof vegetableResponseSchema>;
