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
- `site.ts`: which homepage design visitors see

Text wrapped in `needed("...")` is a missing fact. Text wrapped in `proposed("...")` is suggested wording awaiting approval. To finish an item, replace the whole call with a plain string.

`npm run check:content` lists what is left. Deployment stops until that list is empty.

`public/og.png` is the social preview image. Update it if the headline changes.

## Choose the homepage design

Two designs share the same content:

| Design | Setting | Preview |
|---|---|---|
| A, Briefing | `"briefing"` | `/preview/briefing/` |
| C, Decision line | `"decision"` | `/preview/decision/` |

Set `homepage` in `content/site.ts`. The previews are unlisted, but anyone with the address can open them. Once a design is chosen, delete `app/preview/` and the unused hero and work section.

## First deployment

1. Finish the content, so that `npm run check:content` passes.
2. In Settings > Pages, set Source to **GitHub Actions**. Do this before merging, because the old branch-based setting would publish this README instead of the site.
3. Merge to `master`.
