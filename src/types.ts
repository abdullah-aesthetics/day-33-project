// ---------- Types ----------
// A type alias with a union: a Category can only be one of these four strings.
export type Category = "Reference" | "Tutorial" | "Tool" | "Practice";

// The category dropdown also has an "All" choice, so we add it to the union.
export type CategoryFilter = Category | "All";

export type Level = "Beginner" | "Intermediate";

// An interface describes the shape of every resource object.
export interface Resource {
  id: number;
  name: string;
  category: Category;
  description: string;
  url: string;
  level?: Level; // the "?" makes this property optional
}
