# Journal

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
