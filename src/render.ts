import type { Category, CategoryFilter, Resource } from "./types.ts";

// ---------- Rendering (building HTML) ----------
// Names and descriptions go into HTML, so special characters are escaped first.
function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Returns the HTML for ONE resource, built with a template literal.
function createResourceCard(resource: Resource): string {
  // level is optional, so it can be undefined: show it only when it exists
  const levelHtml = resource.level
    ? `<span class="level">${resource.level}</span>`
    : "";

  return `
    <article class="resource">
      <div class="resource-top">
        <h2>${escapeHtml(resource.name)}</h2>
        <span class="badge">${resource.category}</span>
      </div>
      <p>${escapeHtml(resource.description)}</p>
      <div class="resource-bottom">
        <a href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer">Open resource</a>
        ${levelHtml}
      </div>
    </article>
  `;
}

// Draws all the given resources: map() turns each object into HTML, join() glues it together.
export function renderResources(container: HTMLElement, items: Resource[]): void {
  container.innerHTML = items.map(createResourceCard).join("");
}

// Fills the category dropdown from the list of categories.
export function renderCategoryOptions(select: HTMLSelectElement, categories: Category[]): void {
  const options = categories.map((category) => `<option value="${category}">${category}</option>`);
  select.innerHTML = `<option value="All">All categories</option>${options.join("")}`;
}

export function renderCount(element: HTMLElement, shown: number, total: number): void {
  element.textContent = `Showing ${shown} of ${total} resources`;
}

// Shows or hides the "no results" message.
export function renderNoResults(
  container: HTMLElement,
  textElement: HTMLElement,
  isEmpty: boolean,
  query: string,
  category: CategoryFilter
): void {
  container.hidden = !isEmpty;
  if (!isEmpty) {
    return;
  }

  const search = query.trim();
  const categoryText = category === "All" ? "" : ` in ${category}`;
  textElement.textContent = search === ""
    ? `No resources found${categoryText}.`
    : `No resources match \u201c${search}\u201d${categoryText}.`;
}
