import { Separator } from "@heroui/react";
import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { AppSidebar } from "#/components/admin/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "#/components/ui/sidebar";
import { getSession } from "#/lib/auth.functions";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    const data = await getSession();
    if (!data) {
      // oxlint-disable-next-line typescript/only-throw-error
      throw redirect({
        to: "/sign-in",
        search: {
          redirect: location.href,
        },
      });
    }

    return { user: data?.user, session: data?.session };
  },
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/90 px-4 backdrop-blur">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mr-2" />
          <span className="text-sm font-medium">Admin</span>
        </header>
        <div className="flex-1 p-4 md:p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
