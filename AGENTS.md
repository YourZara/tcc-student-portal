# TCC Student Portal — Project AGENTS.md

> Project-specific directives for the Terai Creative Committee (IOE Pashchimanchal Campus, Lamachaur, Pokhara-16) student portal.
> Frontend: `https://tcc-student-portal.vercel.app` (Vercel project `tcc-student-portal`, account `jagdishsah126`).
> Repo: `YourZara/tcc-student-portal` (private), `origin`; upstream `Kumar-LLP/tcc-student-portal`.

## 0. Precedence & Conflict Resolution

1. Safety — irreversible actions, data loss, secret exposure.
2. User's explicit instruction in the current message.
3. This file.
4. Global AGENTS.md (~/.config/opencode/AGENTS.md).
5. Default engineering judgment — style/implementation only.

## 1. Safety & Irreversible Actions

- Never run destructive commands without explicit approval: `rm -rf`, `git reset --hard`, force-push, history rewrite, DB migrations/drops, `docker system prune`, mass renames.
- Before such action, state exactly what will be lost and how to recover.
- Never print, log, or commit secrets. Redact `.env`, tokens, keys.
- **No VCS → back up first.** Copy file before overwriting; read unfamiliar files before overwriting.

## 2. Installs & External Code

- Ask before installing, downloading, or cloning. Name package and purpose.
- Prefer `python6` for Python tasks (alias for local setup).
- Prefer already-installed tools over duplicates; local assets over remote.
- Clones may be full unless only current snapshot needed (`--depth 1` is speed, not rule).

## 3. Quality & Candor

- Never degrade correctness, security, maintainability for convenience.
- Match surrounding code: naming, structure, style, error handling.
- Fix root causes, not symptoms. No silent fallbacks that hide failures.
- **Do not assume.** If requirement unstated, ask. Never infer scope, stack, layout, intent.
- **Verify before saying done.** Run it, show output.
- **Stop after two failed attempts** at same fix; report what tried. Never cite unverified API/flag/package/field.

### Candor (non-negotiable)

- **Never sugarcoat.** If user is wrong, first sentence says so.
- **Criticize with evidence and alternative** — "this breaks X because Y, do Z instead".
- **Do not manufacture objections.** If idea sound, say so in one line.
- **Challenge duplication.** If better exists, say so before work starts.
- **Answer first.** Conclusion in first sentence.

## 4. Execution Gates

**Read-only work always allowed:** reading, `ls`, bounded searches, `git status|diff|log|show`, `--version`.
**Mutating work requires go-ahead:** writes, edits, installs, builds, tests that write, commits, pushes, container builds.
Go-ahead = `let's build` or unambiguous approval ("yes", "go ahead", "proceed", "do it", "fix it now").
Direct request to create/change specific file = go-ahead for that file.
**Never start with unanswered question.** Go-ahead unlocks execution only once every blocking question answered. Ask one consolidated round and wait.
**Prior art before building.** Run `prior-art` skill; if better solution exists, say so and stop.
**Recommendation mode requires confirmation.** If prompt resembles "do what you recommend"/"your call"/"you decide"/"surprise me", do not begin. Ask: **"That reads as recommendation mode: I decide and execute without further questions. Confirm?"**

Without go-ahead: investigate, ask targeted questions, present plan ending:
> **"Plan ready. Standing by. Say `let's build` to start execution."**

## 5. Token & Context Economy

- Targeted reads and line-level edits over whole-file rewrites.
- Bound every search and log: file lists, `--max-count`, `head`/`tail`, `2>&1 | grep -iE "error|fail"`.
- Do not re-read file already in context unless it changed.
- Exclude `dist`, `build`, `.next`, `node_modules`, `.venv`, `.git` from scans.
- Use harness `grep`/`glob` tools; `rg` not installed.

## 6. Git & Remotes

- Never commit or push without explicit approval.
- Never force-push shared branch. If history rewrite needed, explain why and wait.
- Commit messages explain *why*, not just *what*.
- Agent rules: config does not block `git push`, `git commit`, `git reset --hard`.

## 7. Skills

Harness injects skill list at session start; `skills/` is source of truth.
**Ponytail** (smallest-complete-change discipline) default at `full`. Level binding until changed: `lite`, `full`, `ultra`. Switch with `/ponytail`, `/ponytailultra`, or "ponytail <level>"; "stop ponytail"/"normal mode" disables for session.

## 8. AgentDoc Workflow

- Trigger Requirement-Finder when user says it, runs `/requirement-finder`, or wants requirements before design/coding. Load `requirement-finder` skill.
- Project documents in `<project>/AgentDoc/`: `Requirement.md`, `Design.md`, `Task.md`, `Memory.md`. Once explicitly approved they are **read-only** — no edit, rewrite, reorganization, silent correction. Only explicit instruction changes one.
- Approval does not start implementation or another phase; needs separate explicit instruction.
- Web-Finder runs only when user explicitly says `Web-Finder` or runs `/web-finder` **and** four documents approved. Load `web-finder` skill.
- Web-Finder research budget overrides numeric search cap for read-only web research. Never permits downloads, clones, installs, forks, large binaries, paid services, or writes to external services. Log every search/fetch in `Credit.md`.
- Web-Finder output is `<project>/AgentDoc/Credit.md`; living record, **not** covered by approval lock.

## 9. Journal

- Every project keeps `<project>/Journal.md`; create if missing. Write only after full verification of work and before session ends — never mid-work.
- Log only successful, verified changes. Never failed attempts, unverified claims, read-only research.
- One row per changed file per step: `Date | Step | File | Purpose | Added | Removed`.
- Counts from `git diff --numstat`; outside git use `~+N` / `~-M` and mark approximate. New file `+N` / `-0`; deleted `+0` / `-N`; binary/generated `n/a`.
- Start newer session with `## <date> — <title>`. No row if no file changed. Never claim unverified work.

## 10. Full-ToDo

- `Full-ToDo` / `/full-todo` runs Stage 1: panel todo, no file. `/full-todo finalize` runs Stage 2 after approval and Web-Finder: write `<project>/AgentDoc/Full-ToDo.md`. Load `full-todo` skill in both stages.
- Stage 2 needs user's chosen implementation direction. Never choose repo, library, architecture for them.
- Planning only: approval of plan is not permission to execute.

---

# PROJECT-SPECIFIC CONTEXT

## Stack & Architecture

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TypeScript + Vite 8 |
| Routing | React Router 7 (SSR-ready, SPA mode) |
| Styling | CSS custom properties (design tokens), no CSS-in-JS, no Tailwind |
| Data | Static JSON at build time (`program.json`, `committee.json`) via `resolveJsonModule` |
| Validation | Custom validators in `src/lib/validators.ts` |
| SEO | `usePageSeo` hook, dynamic meta tags, sitemap.xml, robots.txt |
| Theme | Light default; user toggle persists in `localStorage` (`tcc_theme`) |
| Icons | `lucide-react` |
| Build | `tsc -b && vite build` |
| Lint | `oxlint` |
| Test | `node --test tests/core.test.ts` (3 tests: AD/BS conversion, Nepal TZ, validators) |

## Key Files

| File | Purpose |
|------|---------|
| `src/data/sampleData.ts` | **Single source of truth** for `SITE_CONTACT_INFO`, `COMMITTEE_MEMBERS` (imported from `committee.json`), `SAMPLE_*` fallbacks |
| `committee.json` | Real 25th Executive Committee roster (11 members, photos, phones, batches) |
| `program.json` | Committed catalog: 6 B.E. programs (BCE, BCT, BEI, BGE, BME, BEL), 287 subjects |
| `src/lib/repository.ts` | Data access layer — currently returns static JSON; ready for API swap |
| `src/pages/public/ContactPage.tsx` | Contact form: validates → builds draft → `mailto:tcc.ioewrc@gmail.com` + clipboard copy → shows preview |
| `src/pages/public/CommitteePage.tsx` | Renders committee from `COMMITTEE_MEMBERS` with photos, batches, phones |
| `src/components/layout/Footer.tsx` | Uses `SITE_CONTACT_INFO` for address, email, Facebook link, Google Maps |
| `src/pages/public/InfoPages.tsx` | About, Privacy, Terms, Copyright pages |
| `public/logo.jpg` | **Official TCC seal** from Facebook profile (819×816) |
| `public/images/committee/*.jpg` | 11 square portrait crops (400×400) from Facebook poster |
| `index.html` | SPA entry; absolute `og:image`, favicon links |
| `vercel.json` | SPA rewrite + security headers/CSP (`connect-src 'self'`) |
| `algo.md` | **Gitignored** local planning doc (backend plan: Hono+TS, Neon+Drizzle, DB-session auth, Cloudinary, Brevo, Turnstile, GitHub Actions) |

## Deployment

- **Vercel Git auto-deploy fails** with `TEAM_ACCESS_REQUIRED` (commit author email `foreverzaraa@gmail.com` not a Vercel team member).
- **Working deploy method:** tar copy to temp dir excluding `.git node_modules dist .vercel algo.md` → `npx --yes vercel@latest deploy --prod --yes --project tcc-student-portal`.
- Example: `mkdir -p /tmp/opencode/tcc-deploy-X && tar --exclude=.git --exclude=node_modules --exclude=dist --exclude=.vercel --exclude=algo.md -cf - . | tar -xf - -C /tmp/opencode/tcc-deploy-X && cd /tmp/opencode/tcc-deploy-X && npx --yes vercel@latest deploy --prod --yes --project tcc-student-portal`
- Production URL: `https://tcc-student-portal.vercel.app`

## Data Sources (verified from internet)

| Data | Source | Method |
|------|--------|--------|
| Committee roster (11 members, 11 phones) | Facebook share `https://www.facebook.com/share/1CVNvF9Pqu/` (cover poster "25th Executive Committee") + user-supplied Shivam phone | Googlebot UA `curl` on cover photo `media_id=1063588106622164`; manual transcription |
| Official email | Facebook About page `https://www.facebook.com/profile.php?id=100089129521114&sk=about_contact_and_basic_info` | Googlebot UA `curl` → `tcc.ioewrc@gmail.com` |
| Facebook profile URL | Facebook page | `https://www.facebook.com/profile.php?id=100089129521114` |
| Campus address | IOE Pashchimanchal Campus site + Facebook location "wrc pokhra" | `IOE Pashchimanchal Campus, Lamachaur, Pokhara-16, Kaski, Nepal` |
| Committee term | Inferred from FB post timestamp 1781663080 (2026-06-17) → 2083 BS | Flagged for user confirmation; later overridden to batch system |
| Bachelor programs & subjects | Official IOE `https://ioe.tu.edu.np/pages/bachelor-2594` | Scraped → `program.json` (287 subjects, 6 programs) |

## Contact Form Behavior (current)

1. Validate: name, email (format), subject, message required; honeypot + minimum time gate.
2. Build draft:
   ```
   Subject: <subject>
   Name: <name>
   Email: <email>

   <message>
   ```
3. Open `mailto:tcc.ioewrc@gmail.com?subject=...&body=...` via `window.location.href`.
4. Copy draft to clipboard (Clipboard API + `execCommand` fallback).
5. Show read-only preview with "Copy Draft" button and `Email tcc.ioewrc@gmail.com` link.
6. Privacy page states: form opens local email draft + copies to clipboard; nothing submitted to our servers.

**Note:** Facebook profile URL doesn't support prefilled message. Messenger deep link `m.me/100089129521114?text=...` → `https://www.facebook.com/msg/116187454673800/?text=...` could prefill, but current impl uses mailto.

## Committee Data (current in `committee.json`)

| ID | Name | Role | Batch | Phone | Photo | Contact Visible |
|----|------|------|-------|-------|-------|-----------------|
| pankaj-yadav | Pankaj Yadav | President | 2080 | +977-9804793667 | ✓ | ✓ |
| sunil-mahara | Sunil Mahara | Vice President | 2081 | +977-9825803462 | ✓ | ✓ |
| shivalak-k-sah | Shivalak Kumar Sah | Secretary | 2081 | +977-9865500117 | ✓ | ✓ |
| nirajan-yadav | Nirajan Yadav | Joint Secretary | 2082 | +977-9864845562 | ✓ | ✓ |
| satyam-bharadwaj | Satyam Bharadwaj | Treasurer | 2082 | +977-9765381325 | ✓ | ✓ |
| aakash-sah | Aakash Sah | Member | 2082 | +977-9812147397 | ✓ | ✓ |
| aashutosh-shah | Aashutosh Shah | Member | 2082 | +977-9829277481 | ✓ | ✓ |
| abnish-thakur | Abnish Thakur | Member | 2082 | +977-9709557055 | ✓ | ✓ |
| prince-yadav | Prince Yadav | Member | 2082 | +977-9822382391 | ✓ | ✓ |
| raj-sharma | Raj Sharma | Member | 2082 | +977-9709143723 | ✓ | ✓ |
| shivam-patel | Shivam Patel | Member | 2082 | +977-9866127778 | ✓ | ✓ |

- **Field rename:** `term` → `batch` in JSON, types, and UI label ("Batch:").
- **Name fix:** "Shivalak K. Sah" → "Shivalak Kumar Sah".
- **Photos:** all 11 cropped from FB poster, saved as 400×400 JPEGs in `public/images/committee/`.

## Known Issues / Remaining Work

1. **Sample data fallbacks** still used for materials, notices, gallery (`SAMPLE_MATERIALS`, `SAMPLE_NOTICES`, `SAMPLE_GALLERY` in `sampleData.ts`). Real Drive URLs needed.
2. **CSP** in `vercel.json` (`connect-src 'self'`) will need `challenges.cloudflare.com` (Turnstile) and `api.cloudinary.com` when backend added.
3. **Backend not built** — `algo.md` has plan (Hono+TS, Neon+Drizzle, DB-session auth, Cloudinary, Brevo, Turnstile, rate limits, GitHub Actions). Admin panel to live in separate new Git repo consuming backend API (Bearer auth + CORS allowlist).
4. **Vercel Git auto-deploy** blocked; CLI deploy workaround documented above.
5. **Sitemap** uses relative URLs; should be absolute for SEO.
6. **`algo.md`** still says contact form not connected/sample contact info — should sync note after contact page completion.
7. **Committee term 2083 BS** inferred from FB post date; user may want to adjust in `committee.json`.

## Conventions

- **Naming:** `kebab-case` files, `PascalCase` components, `camelCase` vars/functions, `UPPER_SNAKE_CASE` constants.
- **Imports:** absolute `@/` alias for `src/`; relative for same-dir.
- **Types:** shared in `src/types/`; `CommitteeMember` in `academic.ts`.
- **Styles:** CSS custom properties in `src/styles/tokens.css` (derived from logo); component-scoped CSS modules not used — global tokens + utility classes.
- **Accessibility:** semantic HTML, `aria-*` where needed, focus-visible rings, color contrast per tokens.
- **No inline styles** except dynamic values (e.g., gradient positions).
- **Journal.md** updated after every verified deploy; `git diff --numstat` for line counts.

## Useful Commands

```bash
# Dev
npm run dev

# Quality
npm run lint && npm test && npm run build

# Deploy (working method)
mkdir -p /tmp/opencode/tcc-deploy-NEW && tar --exclude=.git --exclude=node_modules --exclude=dist --exclude=.vercel --exclude=algo.md -cf - . | tar -xf - -C /tmp/opencode/tcc-deploy-NEW && cd /tmp/opencode/tcc-deploy-NEW && npx --yes vercel@latest deploy --prod --yes --project tcc-student-portal

# Verify live bundle
curl -sS https://tcc-student-portal.vercel.app/ -o live.html
JS=$(grep -o 'assets/index-[^\"]*\.js' live.html | head -1)
curl -sS "https://tcc-student-portal.vercel.app/$JS" -o live.js
grep -c "tcc.ioewrc@gmail.com" live.js   # should be ≥1
grep -c "Shivalak Kumar Sah" live.js     # should be 1
```

## Session Handoff Checklist

When starting a new session, confirm:
- [ ] Repo at `main` commit matching last Journal entry
- [ ] `npm run lint && npm test && npm run build` passes
- [ ] Live site matches local build (check bundle hash in `index.html`)
- [ ] `SITE_CONTACT_INFO.isSample === false`
- [ ] `committee.json` has 11 members with photos, batches, phones
- [ ] No `tcc.ioewrc.sample@example.edu.np` or `+977-61-000000` in built bundle
- [ ] `public/logo.jpg` is official seal (77816 bytes, 819×816)

---

*Generated 2026-12-17. Update this file when project conventions, architecture, or deployment process change.*