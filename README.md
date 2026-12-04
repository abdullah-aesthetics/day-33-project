# Student Resource Directory (Day 33)

A small TypeScript app built with Vite (vanilla-ts template).
Search resources by name and filter them by category.

## Run it
```
npm install
npm run dev      # start the dev server
npm run build    # type-check with tsc, then build with Vite
```

## Project structure
| File | Purpose |
| --- | --- |
| `index.html` | The page. Loads `src/main.ts`. |
| `src/types.ts` | Types: `Resource` interface, `Category` union and others |
| `src/data.ts` | The typed array of resources |
| `src/filter.ts` | Search and category filter logic |
| `src/render.ts` | Builds the HTML with template literals |
| `src/main.ts` | Finds the elements and handles events |
| `src/basics.ts` | Part 2 practice: TypeScript basics (see the Console) |
| `src/style.css` | Styles |
| `tsconfig.json` | TypeScript settings |
| `package.json` | Scripts and dependencies |
