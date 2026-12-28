import { createFileRoute } from "@tanstack/react-router";

import { AddVegetableForm } from "#/components/admin/vegetables/add-vegetable-form";

export const Route = createFileRoute("/admin/vegetables/add")({
  component: AddVegetableForm,
});
