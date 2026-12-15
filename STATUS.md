# STATUS — mattglbrt.com · updated 2026-12-15

## Now
**Live: the Hugo bio site** on mattglbrt.com, skinned with `@bruceblay/materia-ui-css` (FF7-menu
look, no React). Bio window (now opens with "Hobbying from the deep end of the dungeon."),
Projects + Elsewhere links (all UTM-tagged; Substack added 12-10), side windows Time · Painted
Minis (105) · Visits (Netlify Blobs counter). Log: Finished miniatures (from `data/painted.yaml`);
Painting progress (daily check-ins with a streak) is a draft until the first check-in. Daily
check-ins run as job E of the dev-root `/daily`. The repo README is now the **GitHub profile
landing page** (github.com/mattglbrt); developer notes live in `docs/DEVELOPING.md`.

## Next (ranked)
1. **First painting check-in** via `/daily` (or `/daily paint`): adds to `data/progress.yaml`,
   un-drafts the Painting progress post, push to publish.
2. When AITD / KDM YouTube channels launch: delete their `soon: true`.
3. Keep `data/painted.yaml` current as minis finish (the log of record; the sheet is retired).
4. **Orchestrator:** point `/daily` step E at `docs/DEVELOPING.md` (the old `README` is gone).
5. Small: drop the stale "blurbs are drafts" TODO comment at the top of `data/projects.yaml`
   (Matt confirmed 12-10 the descriptions are his), if Matt OKs it.

## Blockers
- None.

## Notes
- Deploy: Netlify from `main`, `hugo --gc --minify` → `public/`, `HUGO_VERSION` in netlify.toml;
  `pnpm install` first (pulls materia-ui-css, mounted to `/materia/`). Live ~30–40s after push.
- Pushing to `main` publishes; ask Matt "post it?" first.
- Reactor7 font is CC BY-NC-SA: site stays non-commercial; footer credit stays.
- Visits counter shares one Blobs store across previews and production (started at 4).
- Paste Matt's copy verbatim; only edit wording when he asks. Obvious typos: ask before publishing.
- `hugo server` loses its file watch after branch switches / new folders: restart it.
- Never on the site: Warmachine channel, Brickmancy, Tables Edge, MiniTrukk, Everyway, any claim
  that commissions are open.
- GitHub profile README: only gamer-relevant public repos; Everyway OK there (Matt 12-15), still
  never on the site. No AI-generated art on it either.
- Old directions (love letter, portal round 4) archived in `mocks/archive/`.

## Recently done
- 2026-12-15 — GitHub profile `README.md` live (`8d1b5a6`); dev notes → `docs/DEVELOPING.md`;
  ASCII banner dropped (AI art); `CrownAndSkull` repo made private (no IP license). 12-15 handoff closed. Later: section headings renamed (`ace4dd6`).
- 2026-12-10 — Substack link + blurb in Elsewhere; bio opening line; all pushed live
  (`1d26842`, `6116579`, `6c6784f`). 12-10 handoff closed.
- 2026-12-09 — Hugo + materia-ui rebuild shipped live; painting log imported (105); check-ins +
  streak; Visits counter; UTM tagging; `/daily` job E; PR #3 (banner off) merged.
- 2026-11-17 — Portal scope taken on; banner removal built (PR #3).

## Open questions
- Reset the Visits counter to 0, or keep the head start? (Matt)
- Show the streak as a side window too, or keep it on the post? (Matt)
- Rogue Game Masters outreach (11-23 handoff): did it change anything for this site? (Matt)
- Where is `voice.md`? Not at `../hobbinomicon/voice.md`.
