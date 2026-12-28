import { z } from "@hono/zod-openapi";

const vegetable = z.object({
  id: z.uuid(),
  name: z.string(),
  description: z.string(),
  pricePerKg: z.coerce.number(),
  imgUrl: z.url().optional(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type VegetableRequest = z.infer<typeof vegetable>;

export type VegetableResponse = z.infer<typeof vegetable>;

// POST
export const createVegetableRequest = z.object({
  name: z
    .string("Give your vegetable a name.")
    .trim()
    .min(2, "Minimum 2 characters required.")
    .max(60, "No more than 60 characters."),
  description: z
    .string("Give a description.")
    .trim()
    .min(20, "Atleast 20 characters long.")
    .max(200, "Too long for a description."),
  pricePerKg: z.coerce
    .number("Enter a valid number.")
    .positive("Price must be greater than 0."),
  photo: z
    .file()
    .mime(
      ["image/png", "image/jpeg", "image/webp"],
      "File must be a valid imge.",
    )
    .max(5 * 1024 * 1024, "File size must not exceed 5MB.")
    .openapi({ type: "string", format: "binary" })
    .optional(),
});

export type CreateVegetableRequest = z.infer<typeof createVegetableRequest>;

export const createVegetableResponse = vegetable;

export type CreateVegetableResponse = z.infer<typeof createVegetableResponse>;

// GET {id}

export const getVegetableByIdRequest = z.object({
  id: z.uuid(),
});

export const getVegetableByIdResponse = vegetable;

// GET

export const getAllVegetablesResponse = z.array(vegetable);

// Errors

export const errorResponse = z.object({
  message: z.string(),
});
