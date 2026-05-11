# AutoEditAI — Premiere Pro auto-edit plugin

A Premiere Pro panel that automates four steps of a talking-head edit:

1. **Silence / filler removal** — uses Premiere's Speech-to-Text transcript.
2. **Auto-zoom adjustment layer** — Transform-effect keyframes (slow push / punch-in / subtle).
3. **AI B-roll insertion** — Claude picks insertion points; Higgsfield generates the clips.
4. **Motion graphics** — Remotion renders lower-thirds / callouts / animated text with alpha.

Status: **Phase 0 scaffold**. The panel boots in Premiere and shows the active sequence name; feature tabs are stubs that get filled in Phases 1–6. See `/root/.claude/plans/hey-i-know-nothing-mellow-hellman.md` for the full roadmap.

## Architecture

```
┌─────────────────────────────┐         ┌──────────────────────────┐
│  UXP panel (React)          │         │  Helper service (Node)   │
│  - tabs/SilenceTab.tsx etc. │ ──HTTP─►│  - Fastify on :7777      │
│  - lib/evalEx.ts            │         │  - Claude API            │
└──────────┬──────────────────┘         │  - Higgsfield REST       │
           │                            │  - Remotion render       │
           │ evalScript                 └──────────────────────────┘
           ▼
┌─────────────────────────────┐
│  ExtendScript engine (.jsx) │
│  razor / ripple / adjlayer  │
│  effects / insertMedia      │
└─────────────────────────────┘
```

## Workspace layout

- `panel/` — UXP plugin (React + TypeScript, built with Vite).
- `engine/` — ExtendScript bundle (`#include`'d into `index.jsx`).
- `helper/` — Node sidecar (Fastify, localhost:7777, bearer-token auth).
- `remotion/` — Remotion compositions for motion graphics, ProRes 4444 / alpha.
- `shared/` — cross-package TypeScript types.

## Prerequisites

- Node.js 20 (see `.nvmrc`)
- pnpm 9+
- Adobe Premiere Pro 25.6 or newer
- Adobe UXP Developer Tool (sideload + reload the panel during development)
- Paid Higgsfield account; `HIGGSFIELD_API_KEY` env var
- Anthropic API key; `ANTHROPIC_API_KEY` env var

## Quick start

```bash
pnpm install
pnpm dev          # runs panel (Vite) + helper (tsx watch) concurrently
```

Then in Adobe UXP Developer Tool: **Add Plugin** → select `panel/dist/manifest.json` after the first build, or `panel/uxp/manifest.json` if Vite dev-mode emits an in-memory manifest. **Load** the plugin. In Premiere: **Window > Extensions > AutoEditAI**.

## Verifying Phase 0

1. Open Premiere with any project + a sequence.
2. Load the panel via UXP Developer Tool.
3. Status bar should show `Engine: ready · Sequence: <your-sequence-name>`.

## Next phases

Phase 1: ExtendScript timeline primitives (razor, ripple-delete, adjustment layer, importAndPlace).
Phase 2: Helper sidecar wiring + `.prtranscript` reader.
Phase 3: Silence / filler removal (end-to-end).
Phase 4: Auto-zoom adjustment layer.
Phase 5: Higgsfield B-roll.
Phase 6: Remotion motion graphics.
