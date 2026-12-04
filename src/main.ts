import "./style.css";
import "./basics.ts"; // Part 2 practice: its output appears in the browser Console
import { CATEGORIES, resources } from "./data.ts";
import { filterResources, isCategoryFilter } from "./filter.ts";
import {
  renderCategoryOptions,
  renderCount,
  renderNoResults,
  renderResources
} from "./render.ts";
import type { CategoryFilter } from "./types.ts";

// ---------- Finding the page elements ----------
// A typed helper: the generic <T> tells TypeScript which kind of element we expect.
function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`Element not found: ${selector}`);
  }
  return element;
}

const searchInput = getElement<HTMLInputElement>("#search");
const categorySelect = getElement<HTMLSelectElement>("#category");
const countElement = getElement<HTMLParagraphElement>("#count");
const resultsElement = getElement<HTMLElement>("#results");
const noResultsElement = getElement<HTMLDivElement>("#no-results");
const noResultsText = getElement<HTMLParagraphElement>("#no-results-text");
const clearButton = getElement<HTMLButtonElement>("#clear-btn");

// ---------- Updating the page ----------
function getSelectedCategory(): CategoryFilter {
  const value = categorySelect.value;
  return isCategoryFilter(value) ? value : "All";
}

// Runs whenever the search text or the category changes: filter -> render -> messages.
function update(): void {
  const query = searchInput.value;
  const category = getSelectedCategory();
  const matches = filterResources(resources, query, category);

  renderResources(resultsElement, matches);
  renderCount(countElement, matches.length, resources.length);
  renderNoResults(noResultsElement, noResultsText, matches.length === 0, query, category);
}

function clearFilters(): void {
  searchInput.value = "";
  categorySelect.value = "All";
  update();
  searchInput.focus();
}

// ---------- Event handling ----------
// KeyboardEvent tells TypeScript that event.key exists.
function handleSearchKeydown(event: KeyboardEvent): void {
  if (event.key === "Escape") {
    clearFilters();
  }
}

searchInput.addEventListener("input", update);
searchInput.addEventListener("keydown", handleSearchKeydown);
categorySelect.addEventListener("change", update);
clearButton.addEventListener("click", clearFilters);

// ---------- Start ----------
renderCategoryOptions(categorySelect, CATEGORIES);
update();
