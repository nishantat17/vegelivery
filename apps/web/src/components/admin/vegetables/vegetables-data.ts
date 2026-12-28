export type VegetableTone = keyof typeof VEGETABLE_TONES;

export type Vegetable = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  emoji: string;
  tone: VegetableTone;
};

export const VEGETABLE_TONES = {
  red: "from-rose-100 to-orange-50 dark:from-rose-950/40 dark:to-orange-950/30",
  amber:
    "from-amber-100 to-yellow-50 dark:from-amber-950/40 dark:to-yellow-950/30",
  orange:
    "from-orange-100 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/30",
  green:
    "from-emerald-100 to-lime-50 dark:from-emerald-950/40 dark:to-lime-950/30",
  lime: "from-lime-100 to-green-50 dark:from-lime-950/40 dark:to-green-950/30",
  purple:
    "from-violet-100 to-fuchsia-50 dark:from-violet-950/40 dark:to-fuchsia-950/30",
  stone: "from-stone-100 to-zinc-50 dark:from-stone-900/50 dark:to-zinc-900/30",
  yellow:
    "from-yellow-100 to-amber-50 dark:from-yellow-950/40 dark:to-amber-950/30",
} as const;

/**
 * Preview catalog. The API currently only returns `id` and `name`, so price,
 * unit, and presentation details live here until those fields exist server-side.
 */
export const VEGETABLES: Array<Vegetable> = [
  {
    id: "tomato",
    name: "Tomato",
    category: "Fruiting",
    price: 32,
    unit: "kg",
    emoji: "🍅",
    tone: "red",
  },
  {
    id: "potato",
    name: "Potato",
    category: "Root",
    price: 24,
    unit: "kg",
    emoji: "🥔",
    tone: "amber",
  },
  {
    id: "onion",
    name: "Onion",
    category: "Bulb",
    price: 38,
    unit: "kg",
    emoji: "🧅",
    tone: "purple",
  },
  {
    id: "carrot",
    name: "Carrot",
    category: "Root",
    price: 45,
    unit: "kg",
    emoji: "🥕",
    tone: "orange",
  },
  {
    id: "broccoli",
    name: "Broccoli",
    category: "Cruciferous",
    price: 80,
    unit: "kg",
    emoji: "🥦",
    tone: "green",
  },
  {
    id: "spinach",
    name: "Spinach",
    category: "Leafy",
    price: 25,
    unit: "bunch",
    emoji: "🥬",
    tone: "lime",
  },
  {
    id: "capsicum",
    name: "Capsicum",
    category: "Fruiting",
    price: 60,
    unit: "kg",
    emoji: "🫑",
    tone: "green",
  },
  {
    id: "cucumber",
    name: "Cucumber",
    category: "Fruiting",
    price: 30,
    unit: "kg",
    emoji: "🥒",
    tone: "lime",
  },
  {
    id: "green-peas",
    name: "Green Peas",
    category: "Pods",
    price: 70,
    unit: "kg",
    emoji: "🫛",
    tone: "green",
  },
  {
    id: "mushroom",
    name: "Mushroom",
    category: "Fungi",
    price: 95,
    unit: "pack",
    emoji: "🍄",
    tone: "stone",
  },
  {
    id: "sweet-corn",
    name: "Sweet Corn",
    category: "Cereal",
    price: 20,
    unit: "piece",
    emoji: "🌽",
    tone: "yellow",
  },
  {
    id: "eggplant",
    name: "Eggplant",
    category: "Fruiting",
    price: 42,
    unit: "kg",
    emoji: "🍆",
    tone: "purple",
  },
  {
    id: "garlic",
    name: "Garlic",
    category: "Bulb",
    price: 120,
    unit: "kg",
    emoji: "🧄",
    tone: "stone",
  },
  {
    id: "ginger",
    name: "Ginger",
    category: "Root",
    price: 90,
    unit: "kg",
    emoji: "🫚",
    tone: "amber",
  },
  {
    id: "green-chili",
    name: "Green Chili",
    category: "Fruiting",
    price: 40,
    unit: "kg",
    emoji: "🌶️",
    tone: "red",
  },
  {
    id: "sweet-potato",
    name: "Sweet Potato",
    category: "Root",
    price: 55,
    unit: "kg",
    emoji: "🍠",
    tone: "orange",
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    category: "Gourd",
    price: 25,
    unit: "kg",
    emoji: "🎃",
    tone: "orange",
  },
  {
    id: "cauliflower",
    name: "Cauliflower",
    category: "Cruciferous",
    price: 40,
    unit: "piece",
    emoji: "🌼",
    tone: "stone",
  },
  {
    id: "cabbage",
    name: "Cabbage",
    category: "Cruciferous",
    price: 28,
    unit: "piece",
    emoji: "🥬",
    tone: "lime",
  },
];

export const PRICE_FILTERS = [
  { id: "all", label: "All prices" },
  { id: "under-30", label: "Under ₹30" },
  { id: "30-60", label: "₹30 – ₹60" },
  { id: "60-100", label: "₹60 – ₹100" },
  { id: "over-100", label: "Over ₹100" },
] as const;

export type PriceFilter = (typeof PRICE_FILTERS)[number]["id"];

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "name-asc", label: "Name: A to Z" },
  { id: "name-desc", label: "Name: Z to A" },
  { id: "price-asc", label: "Price: Low to high" },
  { id: "price-desc", label: "Price: High to low" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["id"];

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

export function matchesPriceFilter(price: number, filter: PriceFilter) {
  switch (filter) {
    case "under-30":
      return price < 30;
    case "30-60":
      return price >= 30 && price <= 60;
    case "60-100":
      return price > 60 && price <= 100;
    case "over-100":
      return price > 100;
    default:
      return true;
  }
}

export function sortVegetables(vegetables: Array<Vegetable>, sort: SortOption) {
  if (sort === "featured") {
    return vegetables;
  }

  return [...vegetables].sort((a, b) => {
    switch (sort) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });
}
