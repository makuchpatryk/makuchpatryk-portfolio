# Add ai-flow Project — Implementation Plan

## Summary
Add `ai-flow` (workflow framework for AI coding agents, shipped as a Claude Code plugin, github.com/makuchpatryk/ai-flow) as the 8th project in `app/data/projects.ts`, with its existing 2-minute demo video. Same data-entry + i18n pattern as `robak-remonty` / `screencaster`; no component changes.

## Success Criteria
- `projects.ts` has `ai-flow`: `order: 12`, `featured: false`, `detail: true`, `category: 'ai-workflow'`, `meta: { year: 2026, type: 'personal' }`.
- `public/videos/ai-flow.mp4` is a byte-identical copy of `~/projects/ai-flow/docs/assets/ai-flow-demo.mp4` (1920x1080, 127.8 s, 11,362,535 B, no audio stream).
- `public/images/ai-flow/poster.webp` + `cover.webp` exist, 1280x720.
- EN + PL `projects.ai-flow.*` have every `DETAIL_KEYS` key; locale parity holds.
- Featured count stays exactly 3.
- `pnpm lint && pnpm typecheck && pnpm test && pnpm check:locales && pnpm check:video-size && pnpm generate && pnpm test:e2e` green; `/projects/ai-flow` and `/pl/projects/ai-flow` prerender.

## Scope & Constraints
- In scope: data entry, video, poster, cover, EN+PL copy, two e2e count fixes (+1 media test), one doc line.
- Out of scope: featured status, demo link, captions (video has no audio/subtitles), gallery, metrics, `pipeline`, new `Tag`, any change in the ai-flow repo.
- Hard constraints: repo public (verified `PUBLIC`); no invented facts — copy only from ai-flow README / `docs/workflow/*`; status "early" must be stated, video is a scripted mock, not a live run.
- Trade-off (user decision): video copied 1:1 at 1080p (11 MB) instead of 720p re-encode per `scripts/encode-video.sh`. Keeps terminal text sharp; breaks the 720p convention. Within budget (15 MiB/file; total ~17.5 MB of 120 MiB).

## Architecture & Design

### High-Level Flow
```
public/videos/ai-flow.mp4 + public/images/ai-flow/{poster,cover}.webp
app/data/projects.ts (order 12)
  ├─> nuxt.config.ts detailPaths -> prerender /projects/ai-flow, /pl/projects/ai-flow, sitemap
  ├─> ProjectCard (cover) on /projects
  └─> [slug].vue -> ProjectVideoPlayer (preload=none, poster, no <track>)
i18n/locales/{en,pl}.json  projects.ai-flow.*
```

### Key Changes
- **`app/data/projects.ts`**: append after `robak-remonty`:
```ts
{
  slug: 'ai-flow',
  featured: false,
  order: 12,
  category: 'ai-workflow',
  tags: ['ai-workflow'],
  stack: ['Claude Code plugin', 'Markdown skills'],
  links: { code: 'https://github.com/makuchpatryk/ai-flow' },
  detail: true,
  media: {
    video: 'videos/ai-flow.mp4',
    poster: 'images/ai-flow/poster.webp',
    cover: 'images/ai-flow/cover.webp'
  },
  meta: { year: 2026, type: 'personal' }
}
```
  `ai-workflow` tag already exists → `app/types/content.ts` untouched. `cli`/`mcp` would be inaccurate. No `captions` key → player renders no `<track>` (same as blind-clue, perplex-image).
- **Media**: `cp ~/projects/ai-flow/docs/assets/ai-flow-demo.mp4 public/videos/ai-flow.mp4`. Poster/cover: one frame each via `ffmpeg -ss <t> -i … -frames:v 1 -vf scale=1280:720 -c:v libwebp -q:v 80`; pick `<t>` by looking at frames (contact sheet `~/projects/ai-flow/.screencaster/ai-flow-demo/output/*.sheet.jpg` helps), not a blind guess. Cover may equal poster.
- **i18n** (`en.json`, `pl.json`, after `robak-remonty`): keys `title, summary, role, effect, duration, problem.{heading,body}, solution.{heading,body}, architecture.body, lessons[2]`; no `gallery`.
  - `duration`: EN "Nov–Dec 2026", PL "lis–gru 2026" (git: 2026-11-28 → 2026-12-06).
  - `role`: solo build (plugin, skills, workflow docs).
  - `solution`/`architecture`: README "Work cycle", `.ai-flow/` layout, "ships as Claude Code plugin; files don't depend on the agent", repo layout (`skills/`, `docs/`, `specs/`, `libs/`; no runtime code).
  - State "status: early", nine skills exist; call the video a "scripted walkthrough".
  - `problem` and `lessons` have no source in the repo → drafted as hypotheses, flagged for owner approval (see Open Questions).
  - PL: natural Polish; keep English product names (AI Flow, Claude Code, commit-pr).
- **`tests/e2e/interaction.spec.ts`**: line 98 `toBe(7)` → `8`; line 119 `toHaveCount(7)` → `8`; add `ai-flow video loads lazily and has no captions track` modeled on the perplex-image test (`preload="none"`, `video track` count 0).
- **`docs/ARCHITECTURE.md:215`**: add `ai-flow` to the demo-video list; fix wording (only blind-clue, perplex-image, ai-flow are silent/no captions).
- **`docs/content-checklist.md:22`**: optional — stale "9 projects" count (array has 7 before this change); fix if trivial.

### Fit with Project Docs
- ARCHITECTURE: new project = data entry + JSON keys, no component touched. Deviation: 1080p video (user decision).
- CODE_QUALITY: KISS/YAGNI — no new tag, component, script, gallery or captions. DRY — all routes/sitemap derive from `projects`.
- Docs to update: ARCHITECTURE.md §known limitations (line 215); optionally content-checklist.md line 22.

### Alternative Approaches Considered
- 720p re-encode via `scripts/encode-video.sh`: smaller, convention-compliant; rejected by user for text sharpness.
- `detail: false`: rejected — video needs a detail page.
- Gallery from video frames: deferred; scripted mock adds little.
- Captions from demo YAML: impossible — no narration, `subtitles: false`.
- Order in a gap (5–8) vs 12: 12, list grows at end like robak.

## Implementation Steps
1. `cp` video → `public/videos/ai-flow.mp4`; `ffprobe` check 1920x1080, no audio.
2. Inspect 2–3 frames, write `poster.webp` + `cover.webp` (1280x720) to `public/images/ai-flow/`.
3. Append `ai-flow` entry to `app/data/projects.ts`.
4. Add `projects.ai-flow` block to `en.json`.
5. Mirror in `pl.json`.
6. Update e2e counts (98, 119) and add lazy-video test.
7. Update `docs/ARCHITECTURE.md:215` (+ optional checklist line).
8. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm check:locales`, `pnpm check:video-size`.
9. `pnpm generate`; confirm `/projects/ai-flow` + `/pl/projects/ai-flow`; `pnpm test:e2e`.
10. Visual check: card on `/projects`, detail page + poster, both themes, 375 px, EN + PL.
11. Commit only on request; suggested: `content: add ai-flow project` (≤50 chars, no co-author/attribution per CLAUDE.md).

## Risks & Mitigations
- Copy overstates product (full flow / live run). → "early" status + "scripted walkthrough" wording; owner reviews.
- Unsourced `problem`/`lessons`. → marked as drafts; owner approves before merge.
- 11 MB video on mobile data. → `preload="none"`; poster only on load.
- Poster frame blank/mid-transition. → choose by viewing frames.
- Forgotten e2e count 7→8. → step 6; run `pnpm test:e2e`.

## Test Strategy
- Unit (no change, data-driven): `tests/unit/projects.test.ts` (3 featured, unique slug/order, media files exist), `tests/unit/locales.test.ts` (parity, DETAIL_KEYS, no empty strings).
- E2E: counts 8 (tag filter, no-JS), new lazy-video/no-captions test.
- Build: `pnpm generate` prerenders both routes; `pnpm check:video-size`.
- Manual: visual check per step 10.

## Success Checklist
- [ ] All success criteria met
- [ ] Tests passing (unit + e2e)
- [ ] Copy (problem, lessons, status wording) approved by owner
- [ ] ARCHITECTURE.md:215 updated
- [ ] No regressions on other project pages (prev/next now wraps robak → ai-flow)

## Timeline & Estimates
- Assets + data + copy: ~1 h
- E2E + docs + verification: ~40 min
- Total: ~1.5–2 h plus owner copy review

## Open Questions
- [ ] Approve or supply `problem` text (draft: "Agent work has no fixed routine, and its decisions stay in the chat.").
- [ ] Approve or supply 2 `lessons` (candidates: one question at a time; workflow files stay independent of the agent).
- [ ] `stack`: `['Claude Code plugin', 'Markdown skills']` — add `Mermaid`? (default: no).
