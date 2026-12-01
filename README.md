# Personal Fitness

[Português](README.pt-BR.md) · [Architecture](docs/ARCHITECTURE_EN.md) · [API reference](docs/API.md) · [Contributing](CONTRIBUTING.md)

Workout planning, execution history and trainer–student management with reviewable AI-assisted drafts.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-black)](package.json)
[![React](https://img.shields.io/badge/React-19.2.6-blue)](package.json)

## Product

Individuals create or import routines, log sets and loads, track progress and export workouts as PDFs. Trainers invite students, prescribe routines, review adherence and feedback, and record administrative payment status. The app does **not** process payments.

Gemini generates draft plans and transcribes workout images on the server. Output is validated and reviewed before a person saves it. Exercise substitutions and coaching tips use deterministic rules. New accounts start empty.

Public site: [personal-fitness-omega.vercel.app](https://personal-fitness-omega.vercel.app/). The unauthenticated login page was inspected on 2026-12-01. Authenticated production flows are not certified by that inspection.

## Local development

Requires Node.js >=22.13, pnpm 11.25.0 and a **separate development Supabase project**. Gemini is optional for manual planning; generation/OCR need a private key.

```bash
git clone https://github.com/IsmaelCaetano/personal-fitness.git
cd personal-fitness
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
cp .env.example .env.local
# Fill development values, then initialize a NEW development DB per docs/DATABASE.md.
pnpm dev
```

`NEXT_PUBLIC_SUPABASE_URL` and the publishable key identify the development project. Keep `SUPABASE_SERVICE_ROLE_KEY` and `GEMINI_API_KEY` server-only. Set `APP_ORIGIN=http://localhost:3000` for local invitations. Never reuse production credentials for a demo.

[Database setup](docs/DATABASE.md): on a new development database use the consolidated schema once; on an existing database inspect and apply only pending migrations. Never run every migration after the consolidated schema. Historical production migration state in old docs is a prior report, not a live verification.

## Verification

```bash
pnpm check
```

This runs the repository secret-pattern gate, typecheck, lint, automated tests and production build. No database, email or Gemini service is contacted by the unit suite. [Test boundaries and synthetic demo](docs/DEMO.md).

## Architecture and limitations

Next.js 16 / React 19 / TypeScript / Tailwind / Zod / Supabase Auth + Postgres RLS / Gemini / jsPDF. Versioned CAS writes and per-tab queues protect local edits; database policies and API checks enforce ownership.

Remaining work includes authenticated RLS isolation tests, email invitation delivery, real Gemini/quota tests, multi-device recovery and dependency remediation (see [Security](SECURITY.md)). A passing local build does not prove production correctness. Existing UI and detailed operational docs are in Brazilian Portuguese.

[Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Database](docs/DATABASE.md) · [AI](docs/AI.md) · [Security](SECURITY.md) · [Third-party notices](docs/PROVENANCE.md)

Original application work is available under the [MIT License](LICENSE), added with the owner's approval. Existing vendor notices and third-party license terms remain intact; see [provenance](docs/PROVENANCE.md).
