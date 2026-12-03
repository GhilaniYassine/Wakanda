# Musée de la Dernière Minute (Next.js)

The Last Minute Museum, for La Nuit de l'Info 2026. "Deux faces": one card for every year from 2006 to 2046. For each, help humanity or let the dark side win, watch four world gauges move, and visit the 2046 you built. 2006 to 2026 are facts with sources; 2027 to 2046 are labelled fiction. French and English, keyboard, easy reading, calm motion. No AI, API or database: the site is one page and one content file.

**Open questions for the owner:** `docs/needs-you.md`. **Not tested:** a real phone, a projector, a screen reader, browsers other than Chrome. Nothing was deployed.

## Run

Node 22.18 or later.

```sh
cd web && npm ci && npm run dev          # http://127.0.0.1:3000
cd web && npm run build && npm start     # production build on the same address
cd web && npm run check                  # typecheck, Vitest, build, Playwright (installed Google Chrome)
```

## Change the content

Everything on the cards comes from `web/src/content/innovations.json`. Replace the file (or one year in it) and rebuild: no code change.

```sh
cd web && npm run validate               # prints the card id and field of every problem
```

Format: `design/v2/data-schema.md`, plus two fields added since:

| Field | Rule |
|---|---|
| `kind` | `"real"` (default) or `"imagined"`. An imagined card has no sources (`[]`) and is labelled fiction everywhere |
| `horizonYear` (on a card) | optional. Default: the file's `horizonYear` for real cards, `year + 10` for imagined ones |

Use a new `id` when a year gets a different innovation, so an old saved choice is not applied to it. Set `placeholder` to `false` for the real list and update `shortVisit`. Artwork keys are listed in `web/src/game/Artwork.tsx`; unknown keys get a generic drawing.

## Layout

```
web/src/game/      the game: rules (content.ts, state.ts), screens, styles
web/src/content/   innovations.json
web/tests/unit/game, web/tests/game-e2e   its tests
design/v2/         the design, as written by Creative-pal
```

## Earlier museum (kept, not used by the site)

The corridor museum, its components, tests, Rust API (`backend/`) and SQL (`supabase/`) are still on disk until the owner decides. Its unit tests still run; its browser tests (`web/tests/e2e`, `web/tests/fullstack`) are retired because their screens are gone, so `npm run test:fullstack` is expected to fail. What follows describes that earlier version.

The Last Minute Museum, for La Nuit de l'Info 2026. A dark corridor that is the timeline from 2006 to 2046: light an exhibit, complete the missing words, play with a machine, keep it in your notebook. Three curators (Lune, the Shadow, Bricole) can answer and argue, checked by a Keeper that is code, not a model. Design: `design/` (kept as written; its `apps/...` paths and Vercel Root Directory values are outdated, this README wins).

**Not tested live:** Microsoft Foundry, Supabase and Vercel. Foundry and Supabase are tested against local stubs, the SQL on an in-process Postgres with stand-in roles. No real screen reader pass was made.

### Layout

```
./
  web/            Next.js (App Router, TypeScript)
    src/app/        pages
    src/components/ the museum UI
    src/content/    exhibits, cards, seed inventions: the single source of the text
    src/services/   the only code that calls the API or reads Supabase
    src/i18n/       every interface string (French first, English)
    tests/          unit (Vitest), server (SQL on PGlite), e2e (Playwright)
    scripts/        card export, seed and SQL bundle generators
  backend/        Rust API (axum)
    src/            routes, agents (orchestrator), guard (Gardienne), provider/, store/, sign, config
    agents/         the instructions of each curator
    data/cards.json generated from web/src/content, do not edit
    api/index.rs    Vercel Function entry point
    tests/          HTTP, Foundry stub and Supabase stub tests
  supabase/       migrations, seed.sql, bundle.sql (paste into the SQL editor)
  docs/           stack, build plan, progress, needs-you, source checks
  design/         product design: requirements, content, mockup
  skills/         technology notes used for the build
```

### Run

Node 22.18 or later, Rust stable.

```sh
# site alone, pre-written content
cd web && npm ci && npm run dev          # http://127.0.0.1:3000

# with the API in simulated mode, no accounts and no keys
cd backend            # from the repository root, in a second terminal
AI_PROVIDER=mock DATA_STORE=memory GALLERY_SIGNING_SECRET="$(head -c32 /dev/urandom | base64)" cargo run   # 127.0.0.1:8080
cd web && BACKEND_URL=http://127.0.0.1:8080 npm run dev
```

Turn on "IA" and "Mémoire collective" in the page. Simulated answers are labelled "réponse simulée, sans IA". Without Supabase, counts and other visitors' inventions are not shown (the browser reads those from Supabase directly); the room shows the six seed inventions.

### Test

```sh
cd web && npm run check   # typecheck, Vitest, next build, Playwright (installed Google Chrome)
cd web && npm run test:fullstack   # web + Rust API in simulated mode, in Chrome (needs cargo)
cd backend && cargo test && cargo clippy --all-targets -- -D warnings && cargo fmt --check
```

After changing exhibit text: `node scripts/export-cards.mjs` (and `gen-seed.mjs`, `bundle-sql.mjs` for seeds or migrations), from `web/`.

### Deploy on Vercel

Franky never deploys. GitHub is not connected, so merges do not deploy by themselves.

**Web project** (the existing `musee-derniere-minute`):

| Setting | Value |
|---|---|
| Root Directory | `web` |
| Framework Preset | Next.js |
| Build, output, install | defaults |
| Node.js | 22.x or later |

Variables: `BACKEND_URL` (the API project's URL, optional), `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (optional). They are read at build time: redeploy after changing one. With none of them the site is complete on pre-written content.

**API project** (a second project, only needed for agents and shared memory):

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Framework Preset | Other |
| Build, output, install | defaults (the Rust runtime, beta, builds `api/index.rs`) |
| Region | `cdg1` in `backend/vercel.json`, match the Supabase region |

Variables: see `backend/.env.example`. Deployment Protection must allow the web project to reach it.

The Rust runtime is in beta and this has **not** been deployed. If the API project fails to build, the web project still works alone.

### Accessibility and known gaps

Automated axe scans and keyboard tests cover the museum, the new screens without an API, and the argument dialog in simulated mode. No screen reader pass by a person was made; one browser engine (Chrome) was tested.

Not built: evaluation harness, CRISPR machine, offline use, live updates. The agent roles' French and English output from a real model has never been seen.

### Add your keys

1. **Supabase** (EU region if you want data in the EU). Paste `supabase/bundle.sql` in the SQL editor and run it once on an empty project. Check every table shows Row Level Security. API project: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`. Web project: the two `NEXT_PUBLIC_SUPABASE_*` with the **publishable** key, never the secret one.
2. **Signing and origin** (API): `GALLERY_SIGNING_SECRET` (long random string), `ALLOWED_ORIGIN` (the site's URL).
3. **Microsoft Foundry** (API): set a budget alert first, deploy one chat model with function calling and the Responses API, assign a guardrail with Prompt Shields and content filters, set a low capacity. Then `AI_PROVIDER=foundry`, `FOUNDRY_PROJECT_ENDPOINT`, `FOUNDRY_MODEL_DEPLOYMENT`, and either `FOUNDRY_API_KEY` or `AZURE_TENANT_ID` + `AZURE_CLIENT_ID` + `AZURE_CLIENT_SECRET`.
4. **Smoke test** from your machine with those variables set: `cargo run --example smoke` (refuses to run without them).
5. **Preview**: keep `AI_PROVIDER=mock`, `GALLERY_WRITE=off`.
6. **Firewall**: one rate limit rule on the API project for `/api/*`. Requests then arrive from the web project's proxy, so check which address the rule sees; the database burst caps apply either way.
7. **Check**: `/api/status` gives `{"ai":"live","data":"live"}` and the pills match. `resting` or `local` means a variable is missing (the server log names it) or Supabase is unreachable.

### Moderation and kill switches

```sql
update public.feature_flags set enabled = false where key = 'ai_enabled';             -- stop AI (within 10 s)
update public.feature_flags set enabled = false where key = 'gallery_write_enabled';  -- read-only room
update public.gallery_items set status = 'hidden'  where id = '<id>';
update public.gallery_items set status = 'visible', report_count = 0 where id = '<id>';
delete from public.gallery_items where id = '<id>';
select id, name, report_count from public.gallery_items where status = 'hidden';
```

Three reports hide an item. Reports carry no identifier, so they can be spammed; the burst cap bounds it. **Rotate a key:** create the new one at the provider, replace the variable, redeploy, then revoke the old one.
