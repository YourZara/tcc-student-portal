# TCC Academic Hub — Student Resource Portal

A mobile-first student academic resource website built for **Terai Creative Committee (IOE Campus Lamachaur, Pokhara-16)** using **React, Vite, TypeScript, Tailwind CSS, React Router, and Vercel**.

- **No student login required:** Students browse notes, textbooks, syllabi, old questions, model solutions, lab reports, project samples, curated YouTube courses, notices, programs, gallery albums, and committee contacts openly.
- **Google Drive-backed files:** Heavy PDFs and documents stay in Google Drive with inline preview and direct open buttons.
- **Live Nepal Clock & Calendar:** Every page header displays live Nepal Standard Time (`Asia/Kathmandu`), international date (AD), and Bikram Sambat (BS) date in Nepali Devanagari script.
- **Frontend-only data:** All content is served from the built-in sample dataset in `src/data/sampleData.ts` until a backend API is connected.

---

## 1. Local Setup

### Prerequisites
- **Node.js 20+** (tested on Node v24)
- **npm**

### Install & Run
```bash
git clone <your-repo-url>
cd tcc-student-portal
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

> **Note:** Public pages run with clearly marked `[SAMPLE]` data because no backend is connected yet.

---

## 2. Project Structure

- `src/pages/public/` — public student pages
- `src/components/` — layout, study, and UI components
- `src/lib/repository.ts` — data access layer (currently returns sample data)
- `src/data/sampleData.ts` — sample content for every section
- `src/lib/validators.ts` — Google Drive, YouTube, email, and image URL validators
- `src/lib/nepaliDate.ts` — AD/BS Nepal time helpers
- `tests/core.test.ts` — unit tests for dates and validators

---

## 3. Deployment on Vercel

1. Push your repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/) (Framework Preset: **Vite**).
3. Deploy. [`vercel.json`](vercel.json) provides:
   - **SPA fallback rewrites** (`/(.*) -> /index.html`) so refreshing any deep route never returns 404
   - **Security headers** (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`)

---

## Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run oxlint static analysis
npm run build    # Type-check (tsc -b) and build production bundle
npm run preview  # Preview production dist/ locally
npm test         # Run unit tests (Nepal BS/AD dates & URL/file validators)
```
