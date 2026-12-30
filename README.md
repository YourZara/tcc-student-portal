# TCC Academic Hub

A public study portal for IOE Pashchimanchal Campus in Pokhara, maintained by
Terai Creative Committee. Built with React, TypeScript, Vite and Tailwind CSS.

## Local development

Use Node 24 and npm. The build and tests import TypeScript data modules directly.
Keep the tracked `public/Notice` symlink intact on checkout.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

## Publishing resources

- Edit courses and programs in `program.json`. Keep IDs and slugs stable.
- Add syllabus files under `public/syllabus` and link them in
  `src/data/dashboard-links.json` with the course slug, category, title and URL.
  Use site-root paths with encoded spaces. Supported categories are Syllabus,
  PYQ and Resources. Keep at least one syllabus entry per published subject.
- BCT papers come from `bct-pyq.json` and `public/materials/bct`. Curated
  textbook and video references live in `src/data/sampleData.ts`. Despite the
  historical filename, this module builds the shared published catalog.
- The dashboard saves drafts in the current browser. Review exported JSON
  against the latest shared links and merge only the intended entries.
  Bookmarks and link report drafts are local too. Sending a report requires
  confirming the email in the user's own mail app.
- Put notices in `Notice/notice.json`, newest first. Supply a title,
  description, category and HTTP(S) URL. Include the date when known. Changing
  the title or destination changes its permalink. Rebuild after edits.
- Edit events in `events.json` and committee records in `committee.json`.
  Production uses generated WebP thumbnails for local event photos and
  retains originals for the lightbox.

## Release checks

The production build runs the tests, TypeScript and Vite, then
`scripts/publish.mjs` generates static HTML with route metadata and public
catalog links. React takes over after loading. The build verifies the output
with `scripts/check-pages.mjs`. Update `src/lib/metadata.ts` alongside new
public routes and when changing the production domain.

For optional offline browser checks after building, install Python Playwright
and its browser in your test environment.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

Set `CHROMIUM_PATH` to use an existing Chromium executable. The suite maps
clean URLs to local HTML and simulates missing pages and a notice outage.
It does not test external services or the hosting provider.

## Vercel

Use Node 24, the Vite preset and the committed Vercel settings. Publish
`dist` with clean URLs and no catch-all rewrite. Unknown routes should
return HTTP 404 with the custom error page. Vite's local SPA fallback can
differ from production. Verify the deployed asset hash against the release,
then inspect a direct subject URL, a missing slug, robots.txt and sitemap.xml.
Submit the production sitemap in Search Console and inspect representative
courses from each faculty when owner access is available.
