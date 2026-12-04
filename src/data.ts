import type { Category, Resource } from "./types.ts";

// ---------- Data ----------
// The list of categories, used to build the dropdown.
export const CATEGORIES: Category[] = ["Reference", "Tutorial", "Tool", "Practice"];

// A typed array: TypeScript checks that every object matches the Resource interface.
export const resources: Resource[] = [
  {
    id: 1,
    name: "MDN Web Docs",
    category: "Reference",
    description: "The main reference for HTML, CSS and JavaScript, with examples.",
    url: "https://developer.mozilla.org",
    level: "Beginner"
  },
  {
    id: 2,
    name: "TypeScript Handbook",
    category: "Reference",
    description: "The official guide to TypeScript types, interfaces and more.",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    level: "Intermediate"
  },
  {
    id: 3,
    name: "Vite Guide",
    category: "Reference",
    description: "How the Vite dev server and build tool work.",
    url: "https://vite.dev/guide/"
  },
  {
    id: 4,
    name: "javascript.info",
    category: "Tutorial",
    description: "A modern JavaScript tutorial, from the basics to async code.",
    url: "https://javascript.info",
    level: "Beginner"
  },
  {
    id: 5,
    name: "freeCodeCamp",
    category: "Tutorial",
    description: "Free interactive courses on web development.",
    url: "https://www.freecodecamp.org",
    level: "Beginner"
  },
  {
    id: 6,
    name: "web.dev Learn CSS",
    category: "Tutorial",
    description: "A structured course on CSS layout, selectors and responsive design.",
    url: "https://web.dev/learn/css",
    level: "Intermediate"
  },
  {
    id: 7,
    name: "Visual Studio Code",
    category: "Tool",
    description: "A free code editor with built-in TypeScript support.",
    url: "https://code.visualstudio.com"
  },
  {
    id: 8,
    name: "Chrome DevTools",
    category: "Tool",
    description: "Inspect HTML, debug JavaScript and check network requests.",
    url: "https://developer.chrome.com/docs/devtools"
  },
  {
    id: 9,
    name: "npm",
    category: "Tool",
    description: "The package registry where JavaScript libraries are published.",
    url: "https://www.npmjs.com"
  },
  {
    id: 10,
    name: "TypeScript Playground",
    category: "Practice",
    description: "Try TypeScript in the browser and see type errors instantly.",
    url: "https://www.typescriptlang.org/play",
    level: "Beginner"
  },
  {
    id: 11,
    name: "Frontend Mentor",
    category: "Practice",
    description: "Build real page designs from challenges.",
    url: "https://www.frontendmentor.io",
    level: "Intermediate"
  },
  {
    id: 12,
    name: "Exercism JavaScript",
    category: "Practice",
    description: "Small coding exercises with feedback.",
    url: "https://exercism.org/tracks/javascript",
    level: "Beginner"
  }
];
