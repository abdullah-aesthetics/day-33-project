import type { CategoryFilter, Resource } from "./types.ts";

// ---------- Filtering logic ----------
// Keeps the resources whose name contains the search text
// AND that belong to the selected category.
export function filterResources(
  items: Resource[],
  query: string,
  category: CategoryFilter
): Resource[] {
  const search = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(search);
    const matchesCategory = category === "All" || item.category === category;
    return matchesName && matchesCategory;
  });
}

// A "type guard": the <select> gives us a plain string, so we check that it is
// really a CategoryFilter before using it. This is safer than writing "as CategoryFilter".
export function isCategoryFilter(value: string): value is CategoryFilter {
  return value === "All" || ["Reference", "Tutorial", "Tool", "Practice"].includes(value);
}
