import type { Vegetable } from "@vegelivery/db";
import type { CreateVegetableRequest } from "@vegelivery/domain/api";

import type { VegetablesRepository } from "./vegetables.repository.js";

export interface VegetablesService {
  create: (input: CreateVegetableRequest) => Promise<Vegetable>;
  findAll: () => Promise<Array<Vegetable>>;
  findById: (id: string) => Promise<Vegetable | null>;
}

export function vegetablesService(
  repository: VegetablesRepository,
): VegetablesService {
  return {
    create: async (input) => {
      // TODO: upload to s3 and add key to imgUrl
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
