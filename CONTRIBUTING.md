# Contributing

Start with [README](README.md), [Roadmap](ROADMAP.md) and [Security](SECURITY.md). Original project work is [MIT-licensed](LICENSE); third-party terms remain in force. Submit only changes you have the right to contribute, retain required notices, and identify any material with different terms.

## Reproduce and propose

1. Search existing issues and describe a concrete problem with versions and minimal fictional inputs.
2. Use a feature branch and a small, coherent change. Explain behavior before/after, alternatives and known limits.
3. Add regression coverage for changed behavior, including relevant failure/concurrency cases.
4. Run `pnpm check` and report failures and skipped live checks honestly.
5. Update relevant docs and changelog. Never include credentials, private transcripts, production profiles or real student data.

Read AGENTS.md, docs/PROJECT_CONTEXT.md, relevant SPEC.md requirements and TASKS.md before changes. Use a separate development Supabase project. No production migrations or deploys as part of a contribution. Keep Gemini as the application provider unless a separate product change is agreed.

## Review and release

Pull requests should include the checklist in the template. CI is proposed in this branch; a workflow file is not proof a GitHub run passed. Maintainer approval is required for merges, licensing and releases. No release date or review SLA is promised.

English and Brazilian Portuguese issues are welcome. Follow [community conduct](CODE_OF_CONDUCT.md).
