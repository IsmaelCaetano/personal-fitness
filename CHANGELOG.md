# Changelog

## Unreleased — candidature preparation

- English/Portuguese project entry points and English architecture/API/demo documentation.
- Contribution/community templates and proposed CI gate.
- Gemini transport regression tests using fictional inputs and intercepted fetch.
- Next.js and eslint-config-next 16.3.4 → 16.4.5; jsPDF 3.0.4 → 4.2.1 to address reported advisories. Lockfile regenerated; residual advisories are tracked separately.
- MIT license added for original application work with the owner's approval; vendor notices preserved.
- No production deployment, database migration or public release.
- Compatible transitive updates and same-major security pins reduce registry advisory matches from 62 to 3. Remaining findings: cross-spawn (critical tooling; patched package blocked by release-age policy), Zod (high; major migration) and minimatch (moderate; toolchain upgrade). This is not an audit-clean claim.

## Existing application snapshot

Commit `f6e8eda` is the starting default-branch snapshot. Existing individual/trainer workflows, versioned sync, server-side Gemini generation/OCR and earlier security decisions are documented in [implementation log](docs/IMPLEMENTATION_LOG.md). Package version 0.1.0 is not a published release; no historical version tags were invented.
