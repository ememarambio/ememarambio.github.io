# Matías Marambio-Jiménez — Academic Portfolio (`pudu.space`)

Built with [Astro](https://astro.build) and deployed to GitHub Pages at [pudu.space](https://pudu.space).

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production site locally:

```bash
npm run build
npm run preview
```

## Updating Content

All content is managed through Astro Content Collections so you never have to edit page layouts to add new items:

- **Publications** — Add a new Markdown file in `src/content/publications/` (includes authors, venue, year, DOI/links, abstract, and copyable BibTeX; automatically generates a detail page at `/publications/<slug>`).
- **Research & Projects** — Add a new Markdown file in `src/content/projects/` (automatically generates a detail page at `/projects/<slug>`).
- **News** — Add an entry to `src/data/news.yaml`.
- **Conferences & Talks** — Add an entry to `src/data/conferences.yaml`.
- **Education, Research & Grants** — Edit `src/data/timeline.yaml`.
- **Profile & Links** — Edit `src/data/site.ts`.

## GitHub Pages Deployment

After merging into `main`, go to **Repository Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` automatically builds and deploys Astro to `pudu.space` (preserving `public/CNAME`).
