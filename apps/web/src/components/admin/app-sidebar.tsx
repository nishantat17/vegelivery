import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  DashboardSquare01Icon,
  HelpCircleIcon,
  Leaf01Icon,
  LogOutIcon,
  PackageIcon,
  Settings01Icon,
  ShoppingCart01Icon,
  UnfoldMoreIcon,
  UserGroupIcon,
  UserIcon,
  Sun03Icon,
  Moon02Icon,
} from "@hugeicons/core-free-icons";
import { cn, Dropdown, Label, linkVariants, useTheme } from "@heroui/react";
import {
  Link as RouterLink,
  useLocation,
  useRouter,
} from "@tanstack/react-router";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "#/components/ui/sidebar";
import { authClient } from "#/lib/auth-client";

const brandLinkSlots = linkVariants();

type NavItem = {
  title: string;
  icon: IconSvgElement;
  to?: "/admin";
  href?: string;
};

const mainNav: Array<NavItem> = [
  {
    title: "Dashboard",
    icon: DashboardSquare01Icon,
    to: "/admin",
  },
];

const managementNav: Array<NavItem> = [
  {
    title: "Orders",
    icon: ShoppingCart01Icon,
    href: "/admin/orders",
  },
  {
    title: "Products",
    icon: PackageIcon,
    href: "/admin/products",
  },
  {
    title: "Customers",
    icon: UserGroupIcon,
    href: "/admin/customers",
  },
];

const secondaryNav: Array<NavItem> = [
  {
    title: "Settings",
    icon: Settings01Icon,
    href: "/admin/settings",
  },
  {
    title: "Help & support",
    icon: HelpCircleIcon,
    href: "#",
  },
];

function NavMenuItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const { isMobile, setOpenMobile } = useSidebar();
  const isActive = item.to
    ? pathname === item.to || pathname === `${item.to}/`
    : item.href !== "#" && pathname.startsWith(item.href ?? "");

  const closeMobileSidebar = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
        {item.to ? (
          <RouterLink to={item.to} onClick={closeMobileSidebar}>
            <HugeiconsIcon icon={item.icon} className="size-4" />
            <span className="group-data-[state=collapsed]/sidebar:hidden">
              {item.title}
            </span>
          </RouterLink>
        ) : (
          <a href={item.href} onClick={closeMobileSidebar}>
            <HugeiconsIcon icon={item.icon} className="size-4" />
            <span className="group-data-[state=collapsed]/sidebar:hidden">
              {item.title}
            </span>
          </a>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function NavGroup({
  label,
  items,
  pathname,
}: {
  label: string;
  items: Array<NavItem>;
  pathname: string;
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <NavMenuItem key={item.title} item={item} pathname={pathname} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  const { theme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const router = useRouter();

  const handleToggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => router.navigate({ to: "/sign-in" }),
      },
    });
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <RouterLink
              to="/admin"
              className={cn(
                brandLinkSlots.base(),
                "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left",
                "group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0",
              )}
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <HugeiconsIcon icon={Leaf01Icon} className="size-4" />
              </div>
              <div className="grid flex-1 text-left leading-tight group-data-[state=collapsed]/sidebar:hidden">
                <span className="truncate font-semibold">Vegelivery</span>
                <span className="truncate text-xs text-muted">
                  Admin console
                </span>
              </div>
            </RouterLink>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavGroup label="Overview" items={mainNav} pathname={pathname} />
        <NavGroup
          label="Management"
          items={managementNav}
          pathname={pathname}
        />
        <NavGroup label="Workspace" items={secondaryNav} pathname={pathname} />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Dropdown>
              <SidebarMenuButton
                asChild
                tooltip="Admin account"
                className="rounded-xl"
              >
                <Dropdown.Trigger className="w-full flex">
                  {/* <Avatar size="sm" className="size-8 rounded-full">
                    <Avatar.Fallback className="rounded-full">
                      AD
                    </Avatar.Fallback>
                  </Avatar> */}
                  <div className="grid flex-1 text-left leading-tight group-data-[state=collapsed]/sidebar:hidden">
                    <span className="truncate text-sm font-medium">
                      Admin User
                    </span>
                  </div>
                  <HugeiconsIcon
                    icon={UnfoldMoreIcon}
                    className="ml-auto size-4 group-data-[state=collapsed]/sidebar:hidden"
                  />
                </Dropdown.Trigger>
              </SidebarMenuButton>
              <Dropdown.Popover placement="top" className="min-w-56">
                <Dropdown.Menu aria-label="Account actions">
                  <Dropdown.Item id="profile" textValue="Profile">
                    <HugeiconsIcon
                      icon={UserIcon}
                      className="size-4 text-muted"
                    />
                    <Label>Profile</Label>
                  </Dropdown.Item>
                  <Dropdown.Item id="settings" textValue="Settings">
                    <HugeiconsIcon
                      icon={Settings01Icon}
                      className="size-4 text-muted"
                    />
                    <Label>Settings</Label>
                  </Dropdown.Item>
                  <Dropdown.Item
                    id="theme"
                    textValue="theme"
                    onClick={handleToggleTheme}
                  >
                    <HugeiconsIcon
                      icon={theme === "light" ? Sun03Icon : Moon02Icon}
                      className="size-4 text-muted"
                    />
                    <Label>Toggle Mode</Label>
                  </Dropdown.Item>
                  <Dropdown.Item
                    id="logout"
                    textValue="Log out"
                    variant="danger"
                    onClick={() => void handleSignOut()}
                  >
                    <HugeiconsIcon
                      icon={LogOutIcon}
                      className="size-4 text-red-400"
                    />
                    <Label>Log out</Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
