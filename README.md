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
- `projects.ts`: personal and team projects
- `research.ts`: papers and articles
- `training.ts`: training topics
- `systems.ts`: the architecture explorer

Text wrapped in `needed("...")` is a missing fact. Text wrapped in `proposed("...")` is suggested wording awaiting approval. To finish an item, replace the whole call with a plain string.

`npm run check:content` lists what is left. Deployment stops until that list is empty.

`public/og.png` is the social preview image. Update it if the headline changes.

## The other homepage design

An alternative homepage, which opens with an interactive lending example, is kept on the `design-c-decision-line` branch. To see it, check out that branch and run it.

## Publish

Merging to `master` builds and publishes the site. In Settings > Pages, Source must stay on **GitHub Actions**. The branch-based setting publishes this README instead of the site.
