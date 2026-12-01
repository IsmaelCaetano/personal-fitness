# HTTP API reference

Internal same-origin API; no stable external API version is promised. Supabase Auth cookies identify the caller. An ID in a body/query never grants ownership. Mutations check Origin when present; RLS and handler authorization remain required.

All examples are fictional and intended for a separate development environment. Do not paste tokens into issues. Source Zod schemas are authoritative; this index does not replace them.

| Route | Methods | Input / behavior |
|---|---|---|
| /api/fitness | GET, POST | GET account snapshot; POST resource, id, version, entity, optional remove |
| /api/ai/workout | GET, POST | GET quota; POST brief, UUID requestId, optional authorized studentId |
| /api/ai/ocr | POST | image data URI and matching mimeType; decoded maximum 2,800,000 bytes |
| /api/trainer | GET, POST | GET role, relationships, pending invites; POST action invite or accept |
| /api/trainer/student | GET, POST | GET studentId; POST studentId and routine; update also assignmentId and version |
| /api/trainer/assigned | GET | Current student's active trainer prescriptions |
| /api/trainer/summary | GET | Trainer summary for up to 100 active students |
| /api/trainer/feedback | GET, POST, PATCH | List own/by student; create categorized feedback; trainer response/status |
| /api/trainer/payments | GET, POST, PATCH | Administrative records; studentId, month, due date, amount and status |
| /api/notifications | GET, PATCH | GET recent notifications (refreshes payment reminders); PATCH UUID id to mark read |

### Persistence request

```json
{
  "resource": "routine",
  "id": "fictional-routine",
  "version": 0,
  "entity": {
    "id": "fictional-routine",
    "name": "Demo workout",
    "description": "Fictional manual routine",
    "days": [1, 3, 5],
    "exercises": [],
    "color": "lime"
  }
}
```

This is a valid empty manual routine payload. Add validated exercise plans in the UI before using it as a workout. Entity contracts live in `lib/fitness/model.ts`. POST returns a version or 409 for a conflicting edit. Retain local intent and reconcile; do not blindly overwrite after a lost response.

### Generation request

```json
{
  "requestId": "11111111-1111-4111-8111-111111111111",
  "brief": {
    "style": "full-body",
    "days": 3,
    "minutes": 45,
    "experience": "iniciante",
    "equipment": "academia",
    "equipmentNotes": "",
    "cardio": "sem-preferencia",
    "limitations": "",
    "preferences": "Fictional example"
  }
}
```

The brief follows `workoutBriefSchema` in `lib/fitness/ai.ts`. IDs identify attempts; preserve the request ID when retrying the same request. A real request additionally requires an onboarded development profile and working quota infrastructure. The response is a draft, not a persisted routine.

## Status handling

401: sign in; 403: forbidden origin/relationship/action; 400: invalid input; 409: conflict/failed prior attempt; 413: body limit; 425: generation still pending (Retry-After); 429: rate or monthly limit; 422: provider draft validation/invitation delivery failure on relevant routes; 503: backend/provider unavailable. Routes may differ; inspect handler source.

Workout JSON body limit is 8,000 characters. OCR JSON is capped at 3,800,000 characters, image field at 3,700,000 and decoded image at 2,800,000 bytes. The previous AI document's 8 MB statement is corrected. Bodies are currently read before size rejection; streaming enforcement is a future hardening task.
