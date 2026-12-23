# vedpd.github.io

Personal portfolio, built with Next.js and exported as static files for GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

## Edit the content

All copy is in `content/`:

- `profile.ts`: headline, impact figures, leadership principles, story and timeline
- `work.ts`: case studies

Text wrapped in `needed("...")` is a missing fact. Text wrapped in `proposed("...")` is suggested wording awaiting approval. To finish an item, replace the whole call with a plain string.

`npm run check:content` lists what is left. Deployment stops until that list is empty.

`public/og.png` is the social preview image. Update it if the headline changes.

## First deployment

1. Finish the content, so that `npm run check:content` passes.
2. In Settings > Pages, set Source to **GitHub Actions**. Do this before merging, because the old branch-based setting would publish this README instead of the site.
3. Merge to `master`.
