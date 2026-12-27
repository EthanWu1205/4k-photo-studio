<div align="center">

# 4K Photo Studio

### Same photo back. Only clearer.

Identity, pose, framing and colors locked. No plastic skin, no relighting, no reshaping, no invented detail, with an honest flaw check on every result.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Identity locked](https://img.shields.io/badge/Identity_locked-111111?style=for-the-badge)
![Cleanup notes](https://img.shields.io/badge/Cleanup_notes_included-111111?style=for-the-badge)

**Built around one strict cleanup spec most "cleanup tools" are too loose to follow, and a QC checklist that rejects face drift on sight.**

</div>


![Before and after lake](samples/before-after-lake.webp)

Sample pair. Left is hazy and soft. Right is the same scene, clear.

---

## Why
Most cleanup tools drift the face or smooth skin into plastic. This studio is built around one strict cleanup spec (`docs/cleanup-notes.md`) plus a dehaze option, with an honest flaw check on every result.
## Features
- One-pass 4K cleanup, same framing/aspect, identity-locked
- Before/after slider and gallery (see `src/`)
- Dehaze soft-light option: black layer Soft Light 25-45% for contrast, white layer masked to background 10-25% to separate subject from haze (`docs/cleanup-notes.md`)
- QC checklist: identity/pose/framing unchanged, pores/hair/fabric real, no text, no hallucinated detail, side-by-side vs original
- Related notes: Minecraft background, Professional Portrait (run on request)
## How to use it
1. Open the app / follow `docs/cleanup-notes.md` with your photo.
2. Keep the cleanup rules exact; only add "remove any Before/After label" if present.
3. Compare side by side. Reject face drift, plastic skin, changed clothing/background, or invented text.
## Repo layout
`src/` app source · `docs/cleanup-notes.md` cleanup rules + QC · `samples/` notes
## Tech
TypeScript / React client, server actions, SQLite schema in `src/drizzle/` (database itself excluded).
## Status
Built Dec 2026. License: see `LICENSE-NOTE.md`.
## Privacy
No credentials, emails, personal photos, account data, or databases are included. Verify rights before using third-party characters, brands, music, or photos.

## Code
Full app source included: `src/client/src/` (App.tsx, main.tsx, api.ts), `src/server/src/` (actions.ts, schema.ts), `client/index.html`, `package.json`, tsconfig. Notes in `docs/cleanup-notes.md` stand on their own.

## What each file is

| Path | What it is |
|---|---|
| `docs/cleanup-notes.md` | 4K cleanup rules, dehaze recipe, QC checklist. |
| `src/client/src/App.tsx` | Main app UI: upload, before/after slider, gallery. Code provided. |
| `src/client/src/api.ts` / `main.tsx` / `theme.css` | API client, app entry, styling. |
| `src/server/src/actions.ts` / `schema.ts` | Server actions and database schema. |
| `src/drizzle/` | Database migration SQL + journal. Database itself excluded. |
| `client/index.html` | Client entry page. |
| `package.json` / `bunfig.toml` / `tsconfig.base.json` | Package and TypeScript/Bun config. |
| `samples/` | Sample notes/media. Personal photos excluded. |
| `LICENSE-NOTE.md` / `.gitignore` | License note; keeps env/db/build files out of git. |

Code status: full source provided as reference. The cleanup notes are usable today; the app source needs its original runtime/deps to run end to end.
