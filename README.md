# portfolio-ci-cd

Student portfolio of **Rehan Abrar** (SAP ID 54938, BSCS 7 B, Riphah International University),
built with Vite and deployed automatically with GitHub Actions and GitHub Pages.

- Repository: https://github.com/Rehan-Abrar/portfolio-ci-cd
- Website: https://rehan-abrar.github.io/portfolio-ci-cd/

## Local commands

```bash
npm ci
npm run dev       # local development server
npm run check     # JavaScript syntax check
npm run build     # production build into dist/
npm test          # smoke tests against dist/
npm run preview   # preview the production build
```

## Pipeline

`.github/workflows/pages.yml` runs on every push and pull request to `main`:

1. `build` job — checkout, Node 24, `npm ci`, `npm run check`, `npm run build`, `npm test`,
   then uploads `dist` as the Pages artifact.
2. `deploy` job — publishes the artifact to GitHub Pages (only on `main`, never on a PR).

A failing check (for example a broken `main.js` or a missing section id) stops the pipeline before
the artifact is uploaded, so the broken version is never deployed.

## AI assistance

See [AI-USAGE.md](./AI-USAGE.md).
