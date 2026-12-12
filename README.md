# claudecpmclaude-jpg.github.io

Personal portfolio site of **Kevin Luis Rodríguez Morejón**, junior software developer in Brasília.
It lists my projects with a filter by area, a short description of what I do and how to reach me.

Live at <https://claudecpmclaude-jpg.github.io/> once GitHub Pages is enabled for this repository.

## How it's built

- Plain HTML, CSS and ES modules. No framework and no build step, so the repository is the site.
- All text and the project list live in [`src/content.js`](src/content.js). Editing that file is
  enough to add a project or change the bio.
- The project filter is linkable: `#projects/data` opens the page with only Data & AI projects.
  Unknown values in the address fall back to "All".
- Light and dark themes follow the system setting until you pick one, which is remembered.
- Contact rows for email and LinkedIn appear only when those fields are filled in and well formed
  .

## Run locally

```bash
npm install
npm start        # serves the folder on http://localhost:3000
```

## Checks

```bash
npm test         # node:test, content rules and page behaviour in jsdom
npm run lint     # html-validate + prettier
```

The tests check that every project has a unique repository name and a known area, that the filter
and theme toggle behave, that malformed contact links are never rendered, and that the page text
makes no seniority claims.

CI runs the same checks on every push and deploys `main` to GitHub Pages.

## Limitations

The page has been tested in jsdom, not yet in a real browser across devices.

## License

MIT
