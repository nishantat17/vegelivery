import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";
import {
  Button,
  Card,
  Chip,
  Label,
  ListBox,
  SearchField,
  Select,
} from "@heroui/react";

import {
  PRICE_FILTERS,
  SORT_OPTIONS,
  VEGETABLES,
  VEGETABLE_TONES,
  formatPrice,
  matchesPriceFilter,
  sortVegetables,
} from "./vegetables-data";
import type { PriceFilter, SortOption } from "./vegetables-data";

function isPriceFilter(value: unknown): value is PriceFilter {
  return PRICE_FILTERS.some((filter) => filter.id === value);
}

function isSortOption(value: unknown): value is SortOption {
  return SORT_OPTIONS.some((option) => option.id === value);
}

export function VegetableGrid() {
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sort, setSort] = useState<SortOption>("featured");

  const visibleVegetables = useMemo(() => {
    const query = search.trim().toLowerCase();

    // TODO: All vegetables here
    const filtered = VEGETABLES.filter((vegetable) => {
      const matchesSearch =
        query.length === 0 ||
        vegetable.name.toLowerCase().includes(query) ||
        vegetable.category.toLowerCase().includes(query);

      return matchesSearch && matchesPriceFilter(vegetable.price, priceFilter);
    });

    return sortVegetables(filtered, sort);
  }, [search, priceFilter, sort]);

  const hasActiveFilters =
    search.length > 0 || priceFilter !== "all" || sort !== "featured";

  const resetFilters = () => {
    setSearch("");
    setPriceFilter("all");
    setSort("featured");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        {/* Search field */}
        <SearchField
          className="w-full lg:max-w-sm"
          name="vegetable-search"
          value={search}
          onChange={setSearch}
        >
          <Label>Search</Label>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search by name or category..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>

        {/* Price */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Select
            className="w-full sm:w-44"
            defaultValue={priceFilter}
            onChange={(key) => {
              if (isPriceFilter(key)) {
                setPriceFilter(key);
              }
            }}
          >
            <Label>Price</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                {PRICE_FILTERS.map((filter) => (
                  <ListBox.Item
                    key={filter.id}
                    id={filter.id}
                    textValue={filter.label}
                  >
                    {filter.label}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>

          {/* Sorting */}
          <Select
            className="w-full sm:w-52"
            defaultValue={sort}
            onChange={(key) => {
              if (isSortOption(key)) {
                setSort(key);
              }
            }}
          >
            <Label>Sort by</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                {SORT_OPTIONS.map((option) => (
                  <ListBox.Item
                    key={option.id}
                    id={option.id}
                    textValue={option.label}
                  >
                    {option.label}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm text-muted">
          Showing {visibleVegetables.length} of {VEGETABLES.length} vegetables
        </p>
        {hasActiveFilters ? (
          <Button size="sm" variant="tertiary" onPress={resetFilters}>
            Reset filters
          </Button>
        ) : null}
      </div>

      {visibleVegetables.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-default text-muted">
            <HugeiconsIcon icon={Search01Icon} className="size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-medium">No vegetables found</p>
            <p className="text-sm text-muted">
              Try a different search term or widen your price range.
            </p>
          </div>
          <Button size="sm" variant="secondary" onPress={resetFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleVegetables.map((vegetable) => (
            <Card key={vegetable.id} className="gap-3">
              <div
                className={`relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br ${VEGETABLE_TONES[vegetable.tone]}`}
              >
                <span aria-hidden="true" className="text-6xl drop-shadow-sm">
                  {vegetable.emoji}
                </span>
                <Chip
                  className="absolute top-3 left-3"
                  color="default"
                  size="sm"
                  variant="soft"
                >
                  {vegetable.category}
                </Chip>
              </div>
              <Card.Header className="gap-0.5">
                <Card.Title className="text-base">{vegetable.name}</Card.Title>
                <Card.Description>Fresh and available daily</Card.Description>
              </Card.Header>
              <Card.Footer className="justify-between gap-2">
                <span className="text-lg font-semibold tracking-tight">
                  {formatPrice(vegetable.price)}
                </span>
                <span className="text-xs text-muted">per {vegetable.unit}</span>
              </Card.Footer>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
