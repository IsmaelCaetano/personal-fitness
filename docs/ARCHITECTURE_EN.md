# Architecture

This is an English entry point to the existing [detailed architecture](ARCHITECTURE.md), [database](DATABASE.md), [AI](AI.md) and [operations](RUNBOOK.md) documents.

```mermaid
flowchart TD
  B["Browser and per-tab journal"] --> N["Next.js routes"]
  N --> A["Supabase Auth"]
  N --> D["Postgres with RLS"]
  N --> G["Gemini API"]
  G --> V["Schema and domain validation"]
  V --> P["Human draft review"]
  P --> B
```

## Boundaries

- `app/api/fitness/route.ts` authenticates with Supabase getUser, validates typed resources and enforces optimistic version checks through `lib/fitness/persistence.ts`.
- `sync.ts`, `sync-client.ts` and `sync-cache.ts` separate reconciliation, in-flight attempts and per-tab durable intent. Tombstones preserve deletion versions.
- `app/api/trainer/*` checks active trainer–student relationships. SQL RLS complements route checks. Account type is set at Auth creation, not promoted by client metadata edits.
- `app/api/ai/workout` and `ocr` are server-only provider callers. `gemini.ts` holds the endpoint and timeout. The provider remains Gemini.
- `ai-quota.ts` uses transactional RPC reservations, idempotent request IDs, completion and failure release. Two completed generations per requester/calendar month UTC; OCR has a separate rate limit.
- `model.ts`, `ai.ts` and deterministic library/domain rules validate generated plans before preview. AI does not assign privileges or save a routine itself.
- `public/sw.js` avoids retaining authenticated navigation HTML. Open-tab journals and public media caching do not provide a complete offline reload.
- The private service-role key is used by quota and invitation administration. It bypasses RLS and must never reach the client.

## Evidence boundaries

Local tests cover domain, parsing, reconciliation, mock persistence/quota and provider transport behavior. They do not authenticate against a real database or confirm email delivery. Historical migration/deployment statements in project-context docs are records from earlier work; this preparation did not re-query production. See [Security](../SECURITY.md) before staging deployment.
