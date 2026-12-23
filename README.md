# Prathamburger — Astro food blog

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Adding posts
Create a `.md` file in:
- `src/content/dining-out/` — set `city: lucknow` or `city: hyderabad` in the frontmatter
- `src/content/dining-in/` — include `macros` (calories, protein, carbs, fat) in the frontmatter

Copy the sample files as a template, then delete them. To add a city, update the `city` enum in `src/content.config.ts`, the dropdown in `src/components/Header.astro`, and `getStaticPaths` in `src/pages/dining-out/[city]/index.astro`.
