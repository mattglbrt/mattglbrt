# STATUS — mattglbrt.com · updated 2026-12-29

## Now
**Live: the Hugo bio site** on mattglbrt.com, skinned with `@bruceblay/materia-ui-css` (FF7-menu
look, no React). Bio window, Projects + Elsewhere links (all UTM-tagged), side windows Time ·
Painted Minis (105) · **Streak (new 12-29, 0000 until the first check-in)** · Visits (Netlify Blobs
counter). Log: Finished miniatures (from `data/painted.yaml`); Painting progress is a draft until
the first check-in. Daily check-ins run as job E of the dev-root `/daily`. The repo README is the
GitHub profile landing page; developer notes live in `docs/DEVELOPING.md`. Ready for Jan 1
content posting.

## Next (ranked)
1. **Jan 1: first painting check-in** via `/daily paint`: adds to `data/progress.yaml`, un-drafts
   the Painting progress post (Streak window then links to it), push to publish.
2. When AITD / KDM YouTube channels launch: put in their URLs, delete `soon: true`.
3. Keep `data/painted.yaml` current as minis finish (the log of record).
4. **Orchestrator:** point `/daily` step E at `docs/DEVELOPING.md` (the old `README` is gone).

## Blockers
- None.

## Notes
- Deploy: Netlify from `main`, `hugo --gc --minify` → `public/`, `HUGO_VERSION` in netlify.toml;
  `pnpm install` first (pulls materia-ui-css, mounted to `/materia/`). Live ~30–40s after push.
- Pushing to `main` publishes; ask Matt "post it?" first. PRs squash-merged (AGENTS.md).
- Streak math lives in `layouts/_partials/streak.html` (shared by side window + post).
- Reactor7 font is CC BY-NC-SA: site stays non-commercial; footer credit stays.
- Visits counter shares one Blobs store across previews and production; not resetting (Matt 12-29).
- Paste Matt's copy verbatim; only edit wording when he asks. Obvious typos: ask before publishing.
- `hugo server` loses its file watch after branch switches / new folders: restart it.
- Never on the site: Warmachine channel, Brickmancy, Tables Edge, MiniTrukk, Everyway, any claim
  that commissions are open. No AI-generated art (site or GitHub profile).
- Old directions (love letter, portal round 4) archived in `mocks/archive/`.

## Recently done
- 2026-12-29 — Streak side window live (PR #5, `5174f2c`); stale blurbs TODO dropped. 12-29
  handoff closed.
- 2026-12-15 — GitHub profile `README.md` live; dev notes → `docs/DEVELOPING.md`; headings renamed.
- 2026-12-10 — Substack link + blurb in Elsewhere; bio opening line.
- 2026-12-09 — Hugo + materia-ui rebuild shipped live; painting log (105); check-ins + streak;
  Visits counter; UTM tagging; `/daily` job E.

## Open questions
- Rogue Game Masters outreach (11-23 handoff): did it change anything for this site? (Matt)
- Where is `voice.md`? Not at `../hobbinomicon/voice.md`.
