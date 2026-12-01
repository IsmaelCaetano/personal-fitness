# Safe demonstration and test boundaries

## Offline tests

```bash
pnpm install --frozen-lockfile
pnpm check
```

The tests use explicit fictional fixtures and mocks. New Gemini transport tests intercept fetch; they never spend provider quota. SQL under `supabase/tests/` is separate and was not executed in this preparation.

## Interactive demonstration

Public deployment, unauthenticated capture on 2026-12-01 (no account/session data):

![Public login page](screenshots/public-login.jpg)

Use a new development Supabase project and synthetic accounts such as `trainer@example.test` and `student@example.test`. Use a local mail sink when available; these reserved addresses will not receive real invitations. Follow [database setup](DATABASE.md) and [architecture](ARCHITECTURE_EN.md). Create a manual routine, log fictional sets, export a PDF, then verify the trainer/student flow only on development accounts. AI requires separate credentials and cost/permission review.

Do not export production history, profiles, student names, email addresses, invite URLs or tokens for screenshots. The public login screen contains no account data and can be captured without signing in. Authenticated product screenshots remain pending a dedicated synthetic development session; do not mistake a mockup for the deployed app.

## ORCA maintenance task

With sibling checkouts:

```bash
cd ../orca-context-handoff
python examples/handoff_demo.py --output ../fitness-handoff-demo --sample-file ../personal-fitness/README.md
```

A copy of the public README is used in an isolated documentation-maintenance task. Real Python processes transfer checkpoint state through the ORCA controller; Orca terminal APIs, LLM agents and token telemetry are simulated. The original app, Git working tree, production and database remain untouched. This is a new controlled example, not evidence ORCA was historically used for development.
