import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Add01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@heroui/react";

import { VegetableGrid } from "#/components/admin/vegetables/vegetable-grid";

export const Route = createFileRoute("/admin/vegetables/")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Vegetables</h1>
          <p className="text-sm text-muted">
            Browse all available vegetables, filter by price, and sort the
            catalog.
          </p>
        </div>
        <Button
          className="self-start sm:self-auto"
          onPress={() => {
            void navigate({ to: "/admin/vegetables/add" });
          }}
        >
          <HugeiconsIcon icon={Add01Icon} className="size-4" />
          Add vegetable
        </Button>
      </div>
      <VegetableGrid />
    </div>
  );
}
