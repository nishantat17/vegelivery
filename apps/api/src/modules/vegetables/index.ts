import { db } from "../../core/db.js";
import type { Database } from "../../core/db.js";
import { vegetablesRepository } from "./vegetables.repository.js";
import { vegetablesRouter } from "./vegetables.routes.js";
import { vegetablesService } from "./vegetables.service.js";

export function createVegetablesModule(database: Database) {
  const repository = vegetablesRepository(database);
  const service = vegetablesService(repository);
  const router = vegetablesRouter(service);

  return {
    repository,
    service,
    router,
  };
}

export const vegetableModule = createVegetablesModule(db);
