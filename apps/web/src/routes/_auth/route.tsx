import { useState } from "react";
import { DeliveryTruck01Icon, Leaf01Icon, NaturalFoodIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { cn } from "@heroui/react";
import { AnimatePresence, motion } from "motion/react";
import {
  Link,
  createFileRoute,
  useChildMatches,
  useLocation,
  useRouter,
} from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
  component: AuthLayout,
});

type Highlight = {
  icon: IconSvgElement;
  title: string;
  description: string;
};

const highlights: Array<Highlight> = [
  {
    icon: NaturalFoodIcon,
    title: "Farm-fresh produce",
    description: "Picked at peak ripeness by growers we know by name.",
  },
  {
    icon: DeliveryTruck01Icon,
    title: "Fast, free delivery",
    description: "Free delivery on orders over $35, right to your doorstep.",
  },
  {
    icon: Leaf01Icon,
    title: "Good for you, good for the planet",
    description: "Less waste, seasonal picks, and packaging that gives back.",
  },
];

function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground",
        className,
      )}
    >
      <HugeiconsIcon icon={Leaf01Icon} className="size-5" />
    </span>
  );
}

function FrozenChildRoute() {
  const router = useRouter();
  const childMatches = useChildMatches();
  const [routeId] = useState(childMatches[0]?.routeId);

  if (!routeId) {
    return null;
  }

  const Component = router.routesById[routeId]?.options.component;

  if (!Component) {
    return null;
  }

  return <Component />;
}

function AnimatedForm() {
  const { pathname } = useLocation();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={pathname}
        animate={{ opacity: 1 }}
        className="w-full max-w-sm"
        exit={{ opacity: 0 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <FrozenChildRoute />
      </motion.div>
    </AnimatePresence>
  );
}

function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-accent p-10 text-accent-foreground lg:flex xl:p-14">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-96 rounded-full bg-white/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 size-96 rounded-full bg-black/10 blur-3xl"
        />

        <Link to="/" className="relative flex w-fit items-center gap-3">
          <BrandMark className="bg-accent-foreground text-accent" />
          <span className="text-lg font-semibold tracking-tight">Vegelivery</span>
        </Link>

        <div className="relative max-w-md">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-balance xl:text-5xl">
            Fresh from the farm, straight to your door.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-accent-foreground/80">
            Seasonal vegetables, everyday essentials, and a little more goodness in every basket.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {highlights.map((highlight) => (
              <li key={highlight.title} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-foreground/10">
                  <HugeiconsIcon icon={highlight.icon} className="size-5" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold">{highlight.title}</span>
                  <span className="text-sm leading-relaxed text-accent-foreground/75">
                    {highlight.description}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-accent-foreground/70">
          © 2026 Vegelivery. All rights reserved.
        </p>
      </aside>

      <div className="flex min-h-svh flex-col">
        <header className="flex items-center px-6 py-5 lg:hidden">
          <Link to="/" className="flex w-fit items-center gap-2.5">
            <BrandMark />
            <span className="font-semibold tracking-tight">Vegelivery</span>
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center px-6 pb-12 pt-4 sm:px-10 lg:py-12">
          <AnimatedForm />
        </main>
      </div>
    </div>
  );
}
