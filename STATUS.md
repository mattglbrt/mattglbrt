# STATUS — mattglbrt.com · updated 2026-12-09

## Now
**Live: the new Hugo bio site** on mattglbrt.com (PR #4, `819d527`, + `5c8c6b7`), skinned with
`@bruceblay/materia-ui-css` (FF7-menu look, no React). Bio window, Projects + Elsewhere links
(all UTM-tagged), side windows Time · Painted Minis (105) · Visits (Netlify Blobs counter).
Log: Finished miniatures (from `data/painted.yaml`); Painting progress (daily check-ins with a
streak) is a draft until the first check-in. Daily check-ins run as job E of the dev-root `/daily`.

## Next (ranked)
1. **First painting check-in** via `/daily` (or `/daily paint`): adds to `data/progress.yaml`,
   un-drafts the Painting progress post, push to publish.
2. Matt rewrites the 4 remaining draft descriptions in `data/projects.yaml` (AITD YouTube, KDM
   YouTube, Instagram, Discord).
3. When AITD / KDM YouTube channels launch: delete their `soon: true`.
4. Keep `data/painted.yaml` current as minis finish (the log of record; the sheet is retired).

## Blockers
- None.

## Notes
- Deploy: Netlify from `main`, `hugo --gc --minify` → `public/`, `HUGO_VERSION` in netlify.toml;
  `pnpm install` first (pulls materia-ui-css, mounted to `/materia/`). Live ~30–40s after push.
- Pushing to `main` publishes; the permission classifier blocks it without Matt's explicit go.
- Reactor7 font is CC BY-NC-SA: site stays non-commercial; footer credit stays.
- Visits counter shares one Blobs store across previews and production (started at 4).
- Paste Matt's copy verbatim; only edit wording when he asks.
- `hugo server` loses its file watch after branch switches / new folders: restart it.
- Never on the site: Warmachine channel, Brickmancy, Tables Edge, MiniTrukk, Everyway, any claim
  that commissions are open.
- Old directions (love letter, portal round 4) archived in `mocks/archive/`.

## Recently done
- 2026-12-09 — Hugo + materia-ui rebuild shipped live; painting log imported (105); check-ins +
  streak; Visits counter; UTM tagging; `/daily` job E; PR #3 (banner off) merged.
- 2026-11-17 — Portal scope taken on; banner removal built (PR #3).
- 2026-11-04 — Warmachine channel CTA banner live (PR #2).

## Open questions
- Reset the Visits counter to 0, or keep the head start? (Matt)
- Show the streak as a side window too, or keep it on the post? (Matt)
- Rogue Game Masters outreach (11-23 handoff): did it change anything for this site? (Matt)
- Where is `voice.md`? Not at `../hobbinomicon/voice.md`.
