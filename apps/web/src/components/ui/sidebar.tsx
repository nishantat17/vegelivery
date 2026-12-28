import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  ComponentProps,
  CSSProperties,
  MouseEventHandler,
  ReactElement,
  ReactNode,
} from "react";
import {
  Button,
  buttonVariants,
  chipVariants,
  cn,
  Focusable,
  headerVariants,
  ScrollShadow,
  Separator,
  Sheet,
  surfaceVariants,
  Tooltip,
  useMediaQuery,
} from "@heroui/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SidebarLeft01Icon } from "@hugeicons/core-free-icons";

const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_ICON = "3.25rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextValue = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  isMobile: boolean;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

function useSidebar() {
  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

type SidebarProviderProps = ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  style,
  children,
  ...props
}: SidebarProviderProps) {
  const isMobile = useMediaQuery("(max-width: 767px)", { defaultValue: false });
  const [openMobile, setOpenMobile] = useState(false);
  const [_open, _setOpen] = useState(defaultOpen);

  const open = openProp ?? _open;

  const setOpen = useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const nextOpen = typeof value === "function" ? value(open) : value;

      if (onOpenChange) {
        onOpenChange(nextOpen);
      } else {
        _setOpen(nextOpen);
      }
    },
    [open, onOpenChange],
  );

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((current) => !current);
    } else {
      setOpen((current) => !current);
    }
  }, [isMobile, setOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  const state = open ? "expanded" : "collapsed";

  const contextValue = useMemo<SidebarContextValue>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full bg-background text-foreground",
          className,
        )}
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

type SidebarProps = ComponentProps<"aside"> & {
  side?: "left" | "right";
  collapsible?: "icon" | "none";
};

function Sidebar({
  side = "left",
  collapsible = "icon",
  className,
  children,
  ...props
}: SidebarProps) {
  const { state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <aside
        data-slot="sidebar"
        className={cn(
          surfaceVariants(),
          "flex h-full w-(--sidebar-width) flex-col border-border",
          side === "left" ? "border-r" : "border-l",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    );
  }

  return (
    <>
      {/* Mobile sidebar (HeroUI Sheet, like shadcn's Sheet-based mobile sidebar) */}
      <Sheet
        isOpen={openMobile}
        onOpenChange={setOpenMobile}
        placement={side}
        isDismissable
      >
        <Sheet.Backdrop variant="opaque">
          <Sheet.Content className="w-(--sidebar-width) max-w-[85vw] rounded-none">
            <Sheet.Dialog
              aria-label="Sidebar navigation"
              className="h-full rounded-none bg-surface"
            >
              <div
                data-slot="sidebar"
                data-state="expanded"
                data-side={side}
                className="group/sidebar flex h-full w-full flex-col"
              >
                {children}
              </div>
            </Sheet.Dialog>
          </Sheet.Content>
        </Sheet.Backdrop>
      </Sheet>

      {/* Desktop sidebar */}
      <aside
        data-slot="sidebar"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-side={side}
        className={cn(
          surfaceVariants(),
          "group/sidebar sticky top-0 z-10 hidden h-svh shrink-0 flex-col border-border transition-[width] duration-200 ease-linear md:flex",
          side === "left" ? "border-r" : "border-l",
          state === "expanded"
            ? "w-(--sidebar-width)"
            : "w-(--sidebar-width-icon)",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    </>
  );
}

function SidebarTrigger({
  className,
  ...props
}: ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      isIconOnly
      aria-label="Toggle sidebar"
      className={className}
      size="sm"
      variant="ghost"
      onPress={toggleSidebar}
      {...props}
    >
      <HugeiconsIcon icon={SidebarLeft01Icon} className="size-4" />
    </Button>
  );
}

function SidebarRail({ className, ...props }: ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      tabIndex={-1}
      title="Toggle sidebar"
      onClick={toggleSidebar}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-3 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-border md:block",
        "group-data-[side=left]/sidebar:-right-3 group-data-[side=right]/sidebar:left-0 group-data-[side=right]/sidebar:-translate-x-1/2",
        className,
      )}
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex min-w-0 flex-1 flex-col bg-background",
        className,
      )}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex flex-col gap-2 p-3 group-data-[state=collapsed]/sidebar:items-center group-data-[state=collapsed]/sidebar:px-2",
        className,
      )}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn(
        "flex flex-col gap-2 p-3 group-data-[state=collapsed]/sidebar:items-center group-data-[state=collapsed]/sidebar:px-2",
        className,
      )}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <ScrollShadow
      data-slot="sidebar-content"
      orientation="vertical"
      className={cn("flex min-h-0 flex-1 flex-col gap-1 py-1", className)}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn(
        "relative flex w-full min-w-0 flex-col px-3 py-1 group-data-[state=collapsed]/sidebar:px-2",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroupLabel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        headerVariants(),
        "flex h-8 shrink-0 items-center rounded-md",
        "group-data-[state=collapsed]/sidebar:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroupContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

type SidebarMenuButtonProps = ComponentProps<"button"> & {
  asChild?: boolean;
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
  tooltip?: string;
};

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  size = "md",
  tooltip,
  className,
  children,
  onClick,
  ...props
}: SidebarMenuButtonProps) {
  const { isMobile, state } = useSidebar();

  const buttonClassName = cn(
    buttonVariants({ variant: "ghost", fullWidth: true, size }),
    "inline-flex w-full items-center justify-start gap-2 overflow-hidden text-left",
    "data-[active=true]:bg-accent-soft data-[active=true]:text-accent-soft-foreground",
    "group-data-[state=collapsed]/sidebar:h-9 group-data-[state=collapsed]/sidebar:w-9 group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:gap-0 group-data-[state=collapsed]/sidebar:rounded-full group-data-[state=collapsed]/sidebar:px-0",
    className,
  );

  const dataAttributes = {
    "data-slot": "sidebar-menu-button",
    "data-active": isActive ? "true" : undefined,
    "data-size": size,
  };

  const button =
    asChild && isValidElement<SlotChildProps>(children) ? (
      renderSlot(children, {
        className: buttonClassName,
        isActive,
        size,
        onClick,
      })
    ) : (
      <button
        type="button"
        className={buttonClassName}
        onClick={onClick}
        {...dataAttributes}
        {...props}
      >
        {children}
      </button>
    );

  if (!tooltip) {
    return button;
  }

  return (
    <Tooltip delay={0} isDisabled={state !== "collapsed" || isMobile}>
      <Focusable>{button}</Focusable>
      <Tooltip.Content placement="right">{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}

function SidebarMenuBadge({ className, ...props }: ComponentProps<"span">) {
  const slots = chipVariants({
    color: "default",
    variant: "secondary",
    size: "sm",
  });

  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        slots.base(),
        "pointer-events-none absolute top-1/2 right-2 h-5 min-w-5 -translate-y-1/2 justify-center rounded-md px-1 tabular-nums select-none",
        "group-data-[state=collapsed]/sidebar:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarSeparator({
  className,
  ...props
}: ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      className={cn("mx-3 w-auto", className)}
      {...props}
    />
  );
}

type SlotChildProps = {
  children?: ReactNode;
  className?: string;
  onClick?: MouseEventHandler;
  "data-slot"?: string;
  "data-active"?: string;
  "data-size"?: string;
};

type SlotOptions = {
  className?: string;
  isActive?: boolean;
  size?: string;
  onClick?: MouseEventHandler;
};

function renderSlot(
  child: ReactElement<SlotChildProps>,
  { className, isActive, size, onClick }: SlotOptions,
) {
  const childProps = child.props;

  return cloneElement(child, {
    ...childProps,
    "data-slot": "sidebar-menu-button",
    "data-active": isActive ? "true" : undefined,
    "data-size": size,
    className: cn(className, childProps.className),
    onClick: (event) => {
      childProps.onClick?.(event);
      onClick?.(event);
    },
  });
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
