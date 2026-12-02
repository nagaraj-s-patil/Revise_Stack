# PROJECT MAP — Revise Stack (read this first)

> **Rule for Claude (and for any helper):** to change this app, read **only this file** first. It says where everything is. Open just the files it points to. After every change, **update the sections that changed and add one row to the Update log at the bottom.** Keep this file to one page of facts: no stories.

## 1. Quick facts

| | |
|---|---|
| What | Installable PWA revision tracker for a Java Full Stack syllabus. The user takes tests in an AI chat (ChatGPT or Claude) and pastes the result back. The app plans the day, sets levels, schedules revisions. |
| Owner | Nagaraj S Patil, Bengaluru, fresher. Apply-by date **2027-01-28** (`DEADLINE` in `js/core/config.js`). |
| Repo / live | github.com/nagaraj-s-patil/Revise_Stack (branch `main`) → https://nagaraj-s-patil.github.io/Revise_Stack/ |
| Stack | Plain HTML + CSS + JavaScript ES modules. **No build step, no framework.** Firebase (Google sign-in + Firestore) for storage. |
| Version | `APP_VERSION` in `js/data/changelog.js` (now **3.0**). `package.json` version is old and unused. |
| Commands | `npm start` (local server `tools/serve.mjs`, PORT env), `npm test` (96 tests, must pass), `npm run precache` (rewrites the file list in `sw.js`; **tests fail if stale**), `npm run syllabus` (rebuild syllabus json). |
| Theme | **Always light** (white page, orange `#FF7A00` accent, peach hero). Dark tokens exist but only apply with `data-theme="dark"` on `<html>`; the app does not set it. Font: Plus Jakarta Sans. |
| User style | Wants honest, direct, simple English. Real buttons (not text links). No made-up numbers (no XP, habits, achievements). |

## 2. Where everything is

**Pure logic (no DOM) — `js/core/`** (tested in `test/`)
`config.js` constants (PASS 0.6, STRONG 0.8, INTERVALS [1,3,7,14], PRIORITY order, EXTERNAL_LINKS, USER_NAME) · `levels.js` level/Done/due per topic · `plan.js` today's queue, study order, Learn-first, pre-test rules · `prompts.js` builds Learn / Pre-test / Full / **Fix** prompts · `parser.js` reads `RESULT_START…RESULT_END` · `mistakes.js` repeated weak points · `analysis.js` trends, pace, phase stats · `dashboard-data.js` dashboard numbers (lastDays, progressSeries, dueLabel, upcoming, nextGoal) · `progress.js` roll-ups, readiness · `streak.js` · `spotcheck.js` · `summary.js` text for AI · `mock.js` mock interview · `prereq.js` · `youtube.js` · `projects.js` (custom projects, mode migration) · `profile.js` · `backup.js` export/validate · `dates.js` (all dates are local `YYYY-MM-DD` strings) · `index.js` re-exports all.

**State — `js/state/`**: `store.js` saved data (see §4) · `session.js` in-memory screen state (`ui`: filter, open, mode, q, pgRange, lpView, revTab, pfEdit…) · `selectors.js` (`states()`, `me()`, `projState()`, `projectList()`) · `context.js` (syllabus + `byId`).

**Pages — `js/pages/`** (one per route) · **Shell** `js/shell.js` picks page, wraps with sidebar/top bar/header/tabs · `js/ui/router.js` hash routes · `js/app.js` entry · `js/pwa.js` install + service worker · `js/boot-guard.js` error hint.

**Components — `js/ui/components/`**: `nav.js` sidebar + bottom tabs · `topbar.js` search/streak/avatar (wide screens) · `header.js` phone top bar · `dashboard.js` hero, 4 tiles, path/project cards · `dash-widgets.js` Study Plan, Progress chart, Next Goal, Subjects donut, Upcoming, Level Up · `charts.js` svg()/donut() · `study.js` copy-prompt card (modes, I-don't-know, **Copy mistakes-only prompt**) · `result-flow.js` save/undo/edit result · `history.js` · `badge.js` (badge, preBadge, stars) · `whats-new.js` · `youtube-card.js` · `links-card.js` · `install-card.js` · `icons.js` (Bootstrap Icons paths, viewBox 16, fill currentColor; swap an icon by pasting new paths) · `hero-art.js` (laptop SVG, used on sign-in only) · `toast.js`. Helpers: `js/ui/dom.js` (`h()`, `copyText`, `hideLabel`), `format.js`, `messages.js`, `draft.js`, `render.js`.

**Cloud** `js/cloud/sync.js` + `config.js` (Firebase config, DB id `default`) · `firestore.rules` (own document only).
**Data** `data/syllabus/phase-*.json` + `index.json` (11 phases, 117 topics; fields `id,name,tag,core,importance 1–5,needs[],before`) · `data/projects.json` (empty) · `js/data/syllabus.js` loader+validator · `js/data/changelog.js` What's-new text.
**CSS** `css/`: `tokens.css` colours · `base` · `layout` (sidebar 264px ≥960px, bottom tabs on phone) · `components` · `pages` · `dashboard` (Overview widgets, tiles, top bar, Learning Path, Revisions) · `signin` · `motion` (gated by reduced-motion) · `fonts`.
**Assets** `assets/hero/study-buddies.webp` (welcome picture), `assets/brand`, `assets/icons`, `assets/fonts` · `docs/app-map.png` (older diagram, see §8) · `docs/syllabus.md`.
**Tools** `tools/update-precache.mjs` (lists folders incl. `assets/hero`) · `serve.mjs` · `generate-syllabus.mjs` · `make-icons.py`. **Tests** `test/*.test.js` (+ `helpers.js`, `fixtures/`).

## 3. Routes → page file

| Route | File | Notes |
|---|---|---|
| `#today` (default) | `pages/today.js` | hero, tiles, widgets grid, task card, study cards, due list, What's new (first visit after update only) |
| `#syllabus` (Learning Path) | `pages/syllabus.js` | top summary card + ring, search, filters, Cards/List switch, sticky phase jump bar, phase sections (colour per phase), "Later" group locked until core Strong/Done. View state saved in localStorage `revise-stack-syllabus-view` |
| `#t-<topic id>` | `pages/topic.js` | prerequisites card, YouTube card, study cards, mistakes, history |
| `#interview` | `pages/interview.js` | mock interview prompt, mock scores |
| `#projects` | `pages/projects.js` | user adds own projects (skills, GitHub, status, note) |
| `#progress` | `pages/progress.js` | readiness, Learn first list, weakest topics, summary; buttons to Analysis and Revisions |
| `#revisions` | `pages/revisions.js` | tabs Next dates / History |
| `#analysis` | `pages/analysis.js` | phase chooser, donuts, weekly charts, pace |
| `#profile` | `pages/profile.js` | view + Edit, account, updates list, links |
| `#backup` | `pages/backup.js` | copy/restore text, install help |
| sign-in | `pages/signin.js` | shown when Firebase is on and user is signed out |

Sidebar order: Overview, Learning Path, Interview Prep, Projects, Progress, Revisions, Analysis, Backup, Winter Arc Tracker (external). Phone bottom tabs: Home, Learning, Interview, Projects, Progress.

## 4. Data and rules

- **Saved document** (localStorage `jfs-tracker-v1`, mirrored to Firestore `users/<uid>` field `json`): `{version, results[], projects{}, mocks[], drafts{}, lastExport, profile{}, customProjects[]}`. Local-first; merge on sync (results/mocks union by id, local projects win).
- **Result record**: `{id, topicId, date, mode: 'full'|'pre', fix?: true, score, total, weakPoints[], nextStep, edited, source}`. Legacy `quick` is converted to `pre`.
- **Levels** from one test: <60% Weak, 60–79% OK, ≥80% Strong. **Done** = 2 Strong tests on 2 different days, at least one Full (10 questions). Revisions at 1, 3, 7, 14 days; a Weak score resets to next day.
- **Pre-test** (5 questions): once per topic, only if no other result; never affects level/Done/due/progress. **Fix practice** (`mode:'pre'` + `fix:true`): saved, never counted, bypasses the once-only rule.
- **Study order**: phases by PRIORITY `[1,2,4,3,6,7,5,9,8,11,12]`; queue = due revisions first (weak level first, then importance, then date), then new topics in order.
- **Streak**: any saved test counts; one missed day per week forgiven.
- **Dashboard numbers** are computed, never stored: Next Goal = first phase (study order) whose core is under 70% Strong/Done.

## 5. Features list (what exists)

Overview dashboard (hero with picture, 4 tiles with mini charts, Study Plan timeline, Progress line chart 7D/30D/90D, Next Goal, Subjects donut, Upcoming Revisions, Level Up banner) · light sidebar + top bar with topic search/streak/avatar · Learning Path v2 (cards/list, jump bar) · Revisions page · Analysis · Progress · Interview Prep · Projects (own) · Profile · What's new · Pre-test / Learn / Full modes + "I don't know this topic" · **Fix my mistakes** prompt · star importance + prerequisites · YouTube search card · Winter Arc link · Backup/restore · Firebase sync + Upload now · PWA offline install.

## 6. Design system (short)

Tokens in `css/tokens.css`: `--accent #B93A08`, `--accent-fill #FF7A00`, `--page-bg #FFFFFF`, `--side-*` (white sidebar, `--side-active` peach), `--hero-bg` peach gradient, `--dark-bg` (Level Up + sign-in), status colours weak/ok/strong/untested (+`-bg`), `--chip-*` pairs. Phase colours 1–6: orange, purple, green, blue, red, brown (`.ph-bg-N`, `.ph-tint-N`). Rules: 44px tap targets, status always has icon + text (never colour alone), buttons not links, charts have text/aria alternatives, motion off when reduced-motion is set.

## 7. How to ship a change (checklist)

1. Edit only the files this map points to.
2. Add an entry at the top of `js/data/changelog.js` and raise `APP_VERSION` (a test requires `CHANGES[0].version === APP_VERSION`).
3. Add or update a row in `README.md` (Pages table) when a feature is added.
4. `npm run precache` then `npm test` (all pass).
5. Look at it in a browser at ~1280px and ~390px wide (Playwright is installed; stub `js/cloud/config.js`, block service workers, wait ~1.5s for animations).
6. Commit with the attribution lines from the session, `git push origin HEAD:main`.
7. **Update this file** (sections that changed + new row in §9).

## 8. Known gaps and notes

- Test questions are invented and graded by the AI (can swing); a fixed question bank per topic was suggested, **not built**.
- Not built: coding-problem log, job application tracker, daily revision cap, calendar export, push reminders (needs a server), 30-day revision interval. User said reminders/calendar are **not needed**.
- `docs/app-map.png` is an older auto-diagram: it lacks `dash-widgets`, `topbar`, `charts`, `dashboard-data`, `revisions`, `youtube`, `whats-new`, and names some files loosely. Trust this file over the picture.
- Importance and prerequisite values in the syllabus are best guesses; edit in `data/syllabus/*.json`.
- Phase 10 does not exist (numbers jump 9 → 11). Real Firebase sync was confirmed working by the user; tests only use a stub.
- Hero picture is copyrighted artwork supplied by the user (personal use).

## 9. Update log (newest first — add a row for every change)

| Date | Ver | What changed | Main files |
|---|---|---|---|
| 2026-12-02 | 3.0 | All icons replaced with Bootstrap Icons (MIT, licence in `docs/LICENSE-bootstrap-icons.txt`) | `components/icons.js`, `docs/` |
| 2026-12-02 | 2.9 | Created this project map. No app change. | `PROJECT_MAP.md` |
| 2026-11-20 | 2.9 | Learning Path v2: topic cards grid, Cards/List switch, sticky phase jump bar, phase colour sections, closed-phase status strip | `pages/syllabus.js`, `css/dashboard.css`, `state/session.js` |
| 2026-11-20 | 2.8 | Learning Path redesign: progress ring, count chips, Up next, phase cards, status icons | `pages/syllabus.js`, `css/dashboard.css` |
| 2026-11-18 | 2.7 | Revisions page (next dates + test history); links from Progress and Upcoming card | `pages/revisions.js`, `shell.js`, `router.js`, `nav.js` |
| 2026-11-17 | 2.6 | Welcome picture on hero (round frame, glow) | `components/dashboard.js`, `assets/hero/`, `tools/update-precache.mjs` |
| 2026-11-17 | — | What's new card shows once per update, then never again | `components/whats-new.js` |
| 2026-11-17 | — | App forced to white theme (dark mode no longer follows the laptop) | `css/tokens.css`, `index.html`, `manifest.webmanifest` |
| 2026-11-17 | 2.5 | Fix my mistakes: mistakes-only prompt, saved as non-counting practice | `core/prompts.js`, `core/parser.js`, `components/study.js`, `result-flow.js` |
| 2026-11-16 | 2.4 | New look: light sidebar, top bar + search, peach hero, dashboard widgets from real data | `css/tokens.css`, `layout.css`, `dashboard.css`, `dash-widgets.js`, `topbar.js`, `core/dashboard-data.js`, `charts.js` |
| 2026-11-16 | 2.3 | Winter Arc Tracker link (sidebar, Overview, Profile) | `core/config.js`, `links-card.js` |
| 2026-11-16 | 2.2 | Learn from YouTube card (3 copyable searches per topic) | `core/youtube.js`, `youtube-card.js` |
| 2026-11-09 | 2.1 | Built-in projects removed; user adds own (skills, GitHub, status, note) | `pages/projects.js`, `core/projects.js` |
| 2026-11-09 | 2.0 | Sensible study order; text links turned into buttons | `core/plan.js`, pages |
| 2026-11-09 | 1.9 | Learning Path remembers open phases and filter | `pages/syllabus.js` |
| 2026-11-09 | 1.8 | Star importance + prerequisites (syllabus fields, prompt background only) | `data/syllabus/*.json`, `core/prereq.js`, `pages/topic.js` |
| 2026-11-08 | 1.7 | "I don't know this topic" button | `components/study.js`, `result-flow.js` |
| 2026-11-08 | 1.6 | Quick test removed (→ pre-test), pre-test once per topic, custom projects, Show/Hide labels | `core/plan.js`, `core/projects.js` |
| 2026-11-08 | 1.5 | Profile page and Analysis page | `pages/profile.js`, `pages/analysis.js`, `core/analysis.js` |
| 2026-11-07 | 1.4 | Online storage (Firebase) and pre-tests | `cloud/sync.js`, `core/prompts.js` |
