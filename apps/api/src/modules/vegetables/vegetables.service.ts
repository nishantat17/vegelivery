import type { Vegetable } from "@vegelivery/db";

import type { VegetablesRepository } from "./vegetables.repository.js";
import type { CreateVegetableInput } from "./vegetables.schemas.js";

export interface VegetablesService {
  create: (input: CreateVegetableInput) => Promise<Vegetable>;
  findAll: () => Promise<Array<Vegetable>>;
  findById: (id: string) => Promise<Vegetable | null>;
}

export function vegetablesService(repository: VegetablesRepository): VegetablesService {
  return {
    create: async (input) => {
      return repository.create(input);
    },
    findAll: async () => {
      return repository.findAll();
    },
    findById: async (id) => {
      return repository.findById(id);
    },
  };
}
