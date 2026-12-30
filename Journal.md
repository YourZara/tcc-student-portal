# Journal

## 2026-12-30 — Academic catalog and discoverability

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-30 | Portal audit | `.nvmrc` | Use Node 24 for native TS imports | +1 | -0 |
| 2026-12-30 | Portal audit | `README.md` | Document publishing, browser checks and clean routes | +60 | -53 |
| 2026-12-30 | Portal audit | `package-lock.json` | Lock image tooling and Node requirements | +661 | -0 |
| 2026-12-30 | Portal audit | `package.json` | Gate publishing on tests and generated page checks | +6 | -2 |
| 2026-12-30 | Portal audit | `public/robots.txt` | Use an absolute sitemap address | +1 | -1 |
| 2026-12-30 | Portal audit | `public/sitemap.xml` | Retire manually listed routes | +0 | -68 |
| 2026-12-30 | Portal audit | `scripts/check-pages.mjs` | Validate sitemap, metadata, breadcrumbs and 404 output | +30 | -0 |
| 2026-12-30 | Portal audit | `scripts/publish.mjs` | Generate canonical HTML and event thumbnails at build time | +68 | -0 |
| 2026-12-30 | Portal audit | `src/App.tsx` | Lazy-load secondary routes | +11 | -10 |
| 2026-12-30 | Portal audit | `src/components/layout/BookmarksModal.tsx` | Use native modal focus handling | +4 | -13 |
| 2026-12-30 | Portal audit | `src/components/study/MaterialCard.tsx` | Handle undated materials and supported previews | +14 | -11 |
| 2026-12-30 | Portal audit | `src/components/study/ReportBrokenLinkModal.tsx` | Distinguish private drafts and user-sent email | +22 | -19 |
| 2026-12-30 | Portal audit | `src/components/study/ResourcePreviewModal.tsx` | Restore focus and remove sample placeholders | +7 | -23 |
| 2026-12-30 | Portal audit | `src/components/ui/ImageLightbox.tsx` | Keep keyboard navigation inside the gallery | +4 | -4 |
| 2026-12-30 | Portal audit | `src/data/sampleData.ts` | Merge real resource sources and remove sample records | +38 | -295 |
| 2026-12-30 | Portal audit | `src/index.css` | Style static content and modal states | +9 | -0 |
| 2026-12-30 | Portal audit | `src/lib/dialog.ts` | Share modal lifecycle and restore focus | +7 | -0 |
| 2026-12-30 | Portal audit | `src/lib/metadata.ts` | Share page titles, descriptions, URLs and breadcrumb schema | +55 | -0 |
| 2026-12-30 | Portal audit | `src/lib/noticeSlug.ts` | Reuse notice permalinks in static generation | +19 | -0 |
| 2026-12-30 | Portal audit | `src/lib/repository.ts` | Use only published resources | +2 | -23 |
| 2026-12-30 | Portal audit | `src/lib/search.ts` | Prioritize exact course names and normalize course codes | +15 | -0 |
| 2026-12-30 | Portal audit | `src/lib/seo.ts` | Synchronize document head with navigation | +34 | -45 |
| 2026-12-30 | Portal audit | `src/pages/public/DashboardPage.tsx` | Use shared catalog and choose populated categories | +12 | -11 |
| 2026-12-30 | Portal audit | `src/pages/public/EventsPage.tsx` | Display smaller WebP previews | +2 | -2 |
| 2026-12-30 | Portal audit | `src/pages/public/HelpPage.tsx` | Clarify reporting instructions | +2 | -2 |
| 2026-12-30 | Portal audit | `src/pages/public/HomePage.tsx` | Isolate failed notices and expand ranked results | +43 | -36 |
| 2026-12-30 | Portal audit | `src/pages/public/NoticeDetailPage.tsx` | Exclude missing notices from indexing | +5 | -0 |
| 2026-12-30 | Portal audit | `src/pages/public/SubjectDetailPage.tsx` | Open populated tabs and link directly to syllabus | +48 | -19 |
| 2026-12-30 | Portal audit | `src/types/academic.ts` | Support external links without embedding | +1 | -1 |
| 2026-12-30 | Portal audit | `tests/browser.py` | Exercise local mobile and desktop student flows | +113 | -0 |
| 2026-12-30 | Portal audit | `tests/catalog.test.ts` | Validate resource integrity and exact matches | +57 | -0 |
| 2026-12-30 | Portal audit | `vercel.json` | Serve generated pages and preserve missing-route errors | +5 | -7 |

## 2026-12-17 — 25th Executive Committee directory from Facebook poster

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Committee directory | `committee.json` | Add 25th Executive Committee roster (11 members, 5 phones, source URL) transcribed from the TCC Facebook cover photo | +139 | -0 |
| 2026-12-17 | Committee directory | `src/data/sampleData.ts` | Import `committee.json` as `COMMITTEE_MEMBERS` and remove `SAMPLE_COMMITTEE` placeholder roster | +22 | -101 |
| 2026-12-17 | Committee directory | `src/lib/repository.ts` | Serve committee members from `COMMITTEE_MEMBERS` instead of `SAMPLE_COMMITTEE` | +2 | -2 |
| 2026-12-17 | Committee directory | `src/pages/public/CommitteePage.tsx` | Replace "Sample Directory" badge with "25th Executive Committee"; drop `[SAMPLE]` initial cleanup | +2 | -2 |
| 2026-12-17 | Contact page | `src/pages/public/ContactPage.tsx` | Replace sample contact details with official email/Facebook; Send Message opens a prefilled email draft to `tcc.ioewrc@gmail.com` and copies it as backup; show draft preview and copy-again action | +108 | -26 |
| 2026-12-17 | Contact page | `src/data/sampleData.ts` | Replace sample `SITE_CONTACT_INFO` with verified email `tcc.ioewrc@gmail.com`, campus address, and TCC Facebook profile URL | ~+8 | ~-7 |
| 2026-12-17 | Contact page | `src/components/layout/Footer.tsx` | Wire footer contact details to `SITE_CONTACT_INFO`, replace sample email/phone with official email and Facebook page link | +19 | -8 |
| 2026-12-17 | Contact page | `src/pages/public/InfoPages.tsx` | Update privacy copy to explain contact form opens a local email draft and sends nothing to servers | +4 | -2 |
| 2026-12-17 | Committee profiles | `public/images/committee/*.jpg` | Add 11 square member portrait crops from the official Facebook committee poster (400x400 JPEGs) | n/a | n/a |
| 2026-12-17 | Committee profiles | `committee.json` | Rename Shivalak to Shivalak Kumar Sah, rename term→batch, set batches 2080–2082, add member phones, hide Shivam's contact, attach photo URLs | ~+40 | ~-25 |
| 2026-12-17 | Committee profiles | `src/types/academic.ts` | Rename `CommitteeMember.term` to `batch` | +1 | -1 |
| 2026-12-17 | Committee profiles | `src/data/sampleData.ts` | Rename `CommitteeEntry.term` to `batch` | +1 | -1 |
| 2026-12-17 | Committee profiles | `src/pages/public/CommitteePage.tsx` | Display "Batch:" label instead of "Term:" | +1 | -1 |

## 2026-12-17 — Subject faculty labels + Programs cleanup + Events redesign

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Subject labels | `src/pages/public/HomePage.tsx` | Show faculty on global-search subject results and Popular Subjects cards | +3 | -3 |
| 2026-12-17 | Subject labels | `src/pages/public/DashboardPage.tsx` | Show faculty on subject dropdown, cards, and active-subject header | +3 | -3 |
| 2026-12-17 | Subject labels | `src/pages/public/ProgramsPage.tsx` | Show faculty on program subject links; remove description/Open in Dashboard/Duration & Eligibility UI (data kept) | +2 | -38 |
| 2026-12-17 | Subject labels | `src/pages/public/SubjectDetailPage.tsx` | Show faculty in subject page heading | +1 | -1 |
| 2026-12-17 | Subject labels | `src/components/study/MaterialCard.tsx` | Show faculty on material subject label/bookmark/report metadata when available | +3 | -2 |
| 2026-12-17 | Subject labels | `src/types/academic.ts` | Add optional `subject_faculty` to Material; replace GalleryItem with EventItem model | +14 | -5 |
| 2026-12-17 | Subject labels | `src/data/sampleData.ts` | Add `subject_faculty` to sample materials; replace sample gallery data with clearly marked sample events | +70 | -46 |
| 2026-12-17 | Nepali copy | `src/pages/public/InfoPages.tsx` | Rename `तेराई` to `तराई`; update FAQ copy from gallery to events | +2 | -2 |
| 2026-12-17 | Events redesign | `src/pages/public/EventsPage.tsx` | New Events page (category filter, event cards, dates/venue, sample placeholders) replacing Gallery | +175 | -0 |
| 2026-12-17 | Events redesign | `src/pages/public/GalleryPage.tsx` | Remove old Gallery page | +0 | -229 |
| 2026-12-17 | Events redesign | `src/App.tsx` | Route `/gallery` -> `/events` and use EventsPage | +2 | -2 |
| 2026-12-17 | Events redesign | `src/components/layout/Header.tsx` | Rename Gallery nav item to Events (`/events`) | +1 | -1 |
| 2026-12-17 | Events redesign | `src/components/layout/Footer.tsx` | Rename Campus Gallery footer link to Events (`/events`) | +2 | -2 |
| 2026-12-17 | Events redesign | `src/lib/repository.ts` | Replace gallery fetch with `fetchPublishedEvents` | +6 | -6 |
| 2026-12-17 | Events redesign | `public/sitemap.xml` | Replace `/gallery` URL with `/events` | +1 | -1 |
| 2026-12-17 | Events redesign | `public/samples/gallery-*.svg` | Remove old gallery sample SVG assets | +0 | -96 |
| 2026-12-17 | Events redesign | `README.md` | Update feature text from gallery albums to events | +1 | -1 |

## 2026-12-17 — Events categories and JSON data source

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Events data | `events.json` | Add event JSON source with metadata, source URLs, image root, and an empty event list pending verified captions/photos | +15 | -0 |
| 2026-12-17 | Events data | `src/data/sampleData.ts` | Replace `SAMPLE_EVENTS` with `EVENTS` loaded from `events.json`; resolve local image paths from `image_folder` + filenames | +14 | -74 |
| 2026-12-17 | Events data | `src/lib/repository.ts` | Serve published events from `EVENTS` instead of sample records | +2 | -2 |
| 2026-12-17 | Events categories | `src/types/academic.ts` | Replace Workshop/Seminar/Community with Sport; add `image_folder` and `images` to `EventItem` | +3 | -1 |
| 2026-12-17 | Events categories | `src/pages/public/EventsPage.tsx` | Set tabs to All/Orientation/Sport/Competition/Cultural, remove sample copy, and render event cover/gallery images | +27 | -6 |

## 2026-12-17 — 2083 and 2082 orientation records with local photos

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Orientation events | `events.json` | Add verified 2083 and 2082 batch welcome records with translated captions, batch-year dates, image folders, and local photo filenames | +67 | -0 |
| 2026-12-17 | Orientation photos | `public/Event/orientation-2083/*.jpg` | Download 7 welcome-program JPEGs from the TCC Facebook post into `/Event/orientation-2083/` | n/a | n/a |
| 2026-12-17 | Orientation photos | `public/Event/orientation-2082/*.jpg` | Download 4 unique welcome-program JPEGs from the TCC Facebook post into `/Event/orientation-2082/` (one duplicate URL skipped) | n/a | n/a |
| 2026-12-17 | Orientation events | `src/pages/public/EventsPage.tsx` | Display batch-year event labels directly instead of converting them as exact ISO dates | +14 | -5 |

## 2026-12-17 — Achievement category and Raj Sharma campus-top record

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Achievement event | `events.json` | Add Raj Sharma Campus Top (BCT 2082) record under Achievement and bump `events_count` to 3 | +21 | -0 |
| 2026-12-17 | Achievement photo | `public/Event/raj-sharma-campus-top/1118685491112425.jpg` | Download the campus-top congratulations photo into `/Event/raj-sharma-campus-top/` | n/a | n/a |
| 2026-12-17 | Achievement event | `src/types/academic.ts` | Extend `EventCategory` with Achievement (same line already modified earlier) | +0 | -0 |
| 2026-12-17 | Achievement event | `src/pages/public/EventsPage.tsx` | Add the Achievement tab and include student achievements in page copy | +1 | -0 |

## 2026-12-17 — Lockfile sync

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Lockfile sync | `package-lock.json` | Commit the pending lockfile update that removes stale `libc` metadata from optional platform packages | +0 | -66 |

## 2026-12-17 — Event photo lightbox

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Photo viewer | `src/components/ui/ImageLightbox.tsx` | Add accessible full-size photo viewer with close button, backdrop dismissal, Escape key, and previous/next navigation | +92 | -0 |
| 2026-12-17 | Photo viewer | `src/pages/public/EventsPage.tsx` | Make cover and gallery thumbnails open the viewer at the clicked photo | +55 | -12 |

## 2026-12-17 — Shivam Patel contact

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Committee contact | `committee.json` | Add Shivam Patel's phone `+977-9866127778` and make his contact visible | +2 | -1 |
| 2026-12-17 | Committee contact | `AGENTS.md` | Sync the committee phone count to 11 of 11 and update Shivam's contact row | +2 | -2 |

## 2026-12-17 — Sarswati Puja 2082 cultural event

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Cultural event | `events.json` | Add Sarswati Puja 2082 under Cultural with translated caption, campus venue, and 14 local photo references | +35 | -1 |
| 2026-12-17 | Cultural photos | `public/Event/sarswati-puja-2082/*.jpg` | Download 14 puja and Prasad preparation JPEGs into `/Event/sarswati-puja-2082/` | n/a | n/a |

## 2026-12-17 — Sketch Competition 2082

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Competition event | `events.json` | Add TCC Sketch Competition 2082 under Competition with 17 local photo references and bump `events_count` to 5 | +35 | -1 |
| 2026-12-17 | Competition photos | `public/Event/sketch-competition-2082/*.jpg` | Download 17 full-resolution JPEGs into `/Event/sketch-competition-2082/` (thumbnail parameter removed from source URLs) | n/a | n/a |

## 2026-12-17 — Help center redesign

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Help redesign | `src/pages/public/HelpPage.tsx` | Replace the five-question accordion with a searchable, categorized help center with quick links, expand/collapse controls, empty state, and contact CTA | +401 | -0 |
| 2026-12-17 | Help redesign | `src/pages/public/InfoPages.tsx` | Remove the old help accordion and unused FAQ data/imports from the shared info pages file | +1 | -84 |
| 2026-12-17 | Help redesign | `src/App.tsx` | Route `/help` to the dedicated redesigned help page | +1 | -1 |

## 2026-12-17 — Photo hero background

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-17 | Hero image | `public/images/home/hero-background.jpg` | Add an enhanced 16:9 crop of the supplied TCC photo with adjusted contrast, brightness, saturation, and sharpness for the homepage hero | n/a | n/a |
| 2026-12-17 | Hero image | `src/pages/public/HomePage.tsx` | Replace the blue hero gradient with a full-bleed photo and readable dark overlay | +8 | -6 |

## 2026-12-28 — Faculty dashboard

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-28 | Dashboard | src/pages/public/DashboardPage.tsx | Browse 48 semesters and export link drafts | +136 | -496 |
| 2026-12-28 | Dashboard | src/data/dashboard-links.json | Shared links | +1 | -0 |
| 2026-12-28 | Dashboard | src/pages/public/HelpPage.tsx | Explain filters | +1 | -1 |

## 2026-12-28 - Syllabus library imported from faculty ZIP archives

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-28 | Syllabus import | `public/syllabus/<CODE>/Semester */*` | Extract 301 syllabus PDFs and 6 placement summaries from the six faculty ZIP archives (BCE, BCT, BEI, BEL, BGE, BME) into `public/syllabus/` | n/a | n/a |
| 2026-12-28 | Dashboard data | `src/data/dashboard-links.json` | Link every imported syllabus file to its catalog subject under the Syllabus category (307 links covering all 287 subjects) | +1844 | -1 |
| 2026-12-28 | Dashboard | `src/pages/public/DashboardPage.tsx` | Validate shared links with `isSafeResourceUrl` so local syllabus paths are accepted | +3 | -3 |
| 2026-12-28 | Validation | `src/lib/validators.ts` | Add `isSafeResourceUrl` for site-local asset paths while rejecting protocol-relative, traversal, and script URLs | +16 | -0 |
| 2026-12-28 | Tests | `tests/core.test.ts` | Cover `isSafeResourceUrl` acceptance and rejection cases | +15 | -0 |

## 2026-12-28 — BCT past question papers

| Date | Step | File | Purpose | Added | Removed |
|---|---|---|---|---|---|
| 2026-12-28 | BCT PYQ | `public/materials/bct/*.pdf` | Download 30 BCT new-course past question PDFs from Digitalnce Drive links into local materials | n/a | n/a |
| 2026-12-28 | BCT PYQ | `bct-pyq.json` | Add BCT PYQ catalog with local PDF URLs, titles, source, and download date | +313 | -0 |
| 2026-12-28 | BCT PYQ | `src/data/sampleData.ts` | Import BCT PYQ catalog and map entries into `SUBJECT_MATERIALS` as `old_questions` materials | +46 | -0 |
| 2026-12-28 | BCT PYQ | `src/types/academic.ts` | Extend `Material.resource_type` to support local PDF resources | +1 | -1 |
| 2026-12-28 | BCT PYQ | `src/components/study/MaterialCard.tsx` | Accept safe local resource URLs when rendering material links | +2 | -2 |
| 2026-12-28 | BCT PYQ | `src/components/study/ResourcePreviewModal.tsx` | Add inline preview support for local/GitHub PDF resources | +16 | -7 |
| 2026-12-28 | BCT PYQ | `vercel.json` | Allow GitHub raw PDF previews in CSP `frame-src` | +1 | -1 |
| 2026-12-28 | BCT PYQ | `tests/core.test.ts` | Cover local and remote PDF URL validation | +8 | -0 |
