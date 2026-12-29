# Session Log — mattglbrt.com

Append-only. **Newest entry first.**

---

## 2026-12-29 (Claude Code) — Streak side window live; year-end prep for Jan 1

**Context:** Opened on the orchestrator's 12-29 HANDOFF: Matt wants the site "done" for content
posting starting Jan 1; ask whether he wants anything else on it first.

**Decisions (Matt, 12-29):**
- Drop the stale "blurbs are drafts" TODO in `data/projects.yaml`: yes.
- Streak as a side window: yes, and "make it live now not on jan 1", so it shows 0000 before
  the first check-in (not hidden). Wording "Streak" / "days painting" OK'd ("1 is good").
- Visits counter: first said reset to 0, then "we dont have to reset the visits actually". Kept.
- First painting check-in: on Jan 1 via `/daily paint` (post stays draft until then).

**What happened:**
- New `layouts/_partials/streak.html`: streak math as a returning partial (dict: streak, latest,
  days), shared by the `progress-list` shortcode and the new `layouts/_partials/streak-window.html`
  (between Painted Minis and Visits in `baseof.html`; links to the post once it's published; hidden
  on ≤720px like the other stat windows). One script, run on DOMContentLoaded, re-checks every
  `[data-streak]` box against today's date. Tested: builds with no check-ins (0000) and two test
  days (0002 in window and post); visual check on a local `hugo server`. Test data reverted.
- PR #5 squash-merged (`5174f2c`); live check on mattglbrt.com shows the window at 0000.
- Local `main` had the unpushed 12-15 wrap commit (`2365627`); it rode in with PR #5, so the
  rebase dropped it as already upstream. Nothing lost.

**Handoff items addressed:** asked Matt about extras before Jan 1 (done: TODO, streak window,
visits decision); first check-in scheduled for Jan 1; `soon: true` stays until AITD/KDM URLs
arrive; STATUS item 4 (`/daily` → `docs/DEVELOPING.md`) left to the orchestrator as instructed.
HANDOFF.md deleted.

---

## 2026-12-15 (Claude Code, later) — profile README headings renamed

**What happened:** At Matt's request, renamed two `README.md` headings: "The doors out" →
"My fun projects", "On the YouTube" → "My YouTube Channels". Committed `ace4dd6` and pushed on
"commit and push" (the push also carried the earlier wrap commit `da2493d`). Site unaffected.

**Handoff items addressed:** none (no HANDOFF.md).

---

## 2026-12-15 (Claude Code) — GitHub profile README live; dev notes to docs/DEVELOPING.md

**Context:** Opened on the orchestrator's 12-15 HANDOFF: this repo is `mattglbrt/mattglbrt`, the
GitHub profile repo, so its README should be a landing page, not developer docs.

**What happened:**
- `git mv README docs/DEVELOPING.md` (history kept). Nothing in hugo.toml / netlify.toml /
  package.json referenced the old file. `pnpm build` still clean.
- New `README.md`: header "Matt Gilbert" + his tagline, shields.io link badges (mattglbrt.com,
  YouTube, Instagram, Substack, Discord), the bio verbatim, the four materia labels, "The doors
  out" table (Hobbinomicon, AITD, Yellow Imp, mattglbrt.com) and the three YouTube channels, all
  blurbs verbatim from `data/projects.yaml`.
- An ASCII castle banner was built and then removed at Matt's call: it was AI-generated, which
  clashes with his no-AI-art stance ("good point you can remove the banner actually").
- "What's in these repos" section cut: Matt wants only repos relevant to gamers. Of the public
  repos, only CrownAndSkull qualified, and Matt said there's no license to use that IP, so
  **`mattglbrt/CrownAndSkull` was made private** (0 forks, 0 stars) and left off the README.
- Committed `8d1b5a6`, pushed on Matt's "post it" (also carried unpushed `ac282b4`). GitHub
  reports `README.md` as the profile readme.

**Handoff items addressed:** all four (rename to README.md, dev docs moved, landing page written,
draft shown + build run + push approved). **For the orchestrator:** `/daily` step E should read
`docs/DEVELOPING.md` (was `README`).

---

## 2026-12-10 (Claude Code) — Substack link + blurb, bio opening line, all live

**Context:** Opened on the orchestrator's 12-10 HANDOFF: add Matt's Substack link
(`https://substack.com/@mattglbrt`) to `data/projects.yaml`, ask "post it?" before pushing to
`main`. Setting up Substack is Matt's #1 task on 12-10.

**What happened:**
- **Substack link** added to the Elsewhere window (between Instagram and Discord), id `substack`,
  blue (`support`) orb, URL exactly as given; the template adds the UTM tags. `1d26842`, pushed on
  Matt's "yesh push it" (the push also carried the unpushed 12-09 docs commit `ddd58fe`).
- **Bio opening line:** "Hobbying from the deep end of the dungeon." added verbatim as the first
  paragraph of `content/_index.md`, rest of the bio untouched. `6116579`, pushed on "push it live baby".
- **Substack blurb:** Matt's text was "If your stubstack is your think I post a variety of content
  from my website projects there too." Held it back from the push and asked about the two typos;
  Matt said "yes" to "If Substack is your thing I post a variety of content from my website
  projects there too." `6c6784f`, pushed.
- Matt confirmed the 4 remaining `projects.yaml` descriptions (AITD YouTube, KDM YouTube,
  Instagram, Discord) are already his: "i think you already have my descriptions in place". That
  Next item is dropped.
- Memory updated: paste Matt's copy verbatim, but ask about obvious typos before publishing.
- Ran `hugo server -D` locally for Matt's review, stopped at wrap.

**Handoff items addressed:** Substack link added, built, committed, and pushed with Matt's go. All done.

**Still open:** the stale header comment in `data/projects.yaml` ("TODO(Matt): blurbs are drafts")
was left as is; Matt didn't say. Live pages weren't checked after these pushes (build output only).

---

## 2026-12-09 (Claude Code) — Love letter scrapped; Hugo + materia-ui bio site built and LIVE; painting log, check-ins, counter

**Context:** Opened on the orchestrator's 11-23 HANDOFF (finish the site that week; Matt to talk to
Rogue Game Masters first; don't lock templates until he reports back). Matt instead scrapped the
existing direction: "lets scrape what we have now i have a new idea" — a Hugo site using
materia-ui.com for the UI.

**What happened:**
- **PR #3 merged** (Warmachine banner off the live Astro site, verified on mattglbrt.com).
- Found materia-ui is a React library, but it ships a framework-free CSS package,
  `@bruceblay/materia-ui-css` (MIT, pinned 0.1.3) — used that, no React. Reactor7 font in it is
  CC BY-NC-SA: site must stay non-commercial; credited in the footer with an FF7 fan-styling note.
- Rounds 1–4 mocks, BUILD-PLAN.md, CONTENT-PACK.md, gallery seed → `mocks/archive/`. Astro code
  deleted; post photos kept in `assets/images/`. Installed Hugo 0.172 (Homebrew).
- Built on `hugo-rebuild`, iterated with Matt in the local preview, then **PR #4 squash-merged
  (`819d527`) — new site live on mattglbrt.com**, deploy preview + production smoke-tested
  (pages, `/api/hits`, `/commissions` 301, www → apex). Follow-up `5c8c6b7` (phone glove) pushed
  on Matt's "push i".
- Site contents: bio window (portrait cropped from a family photo to Matt only; materia line
  Painter · Game master · Sculptor · Seeker; Matt's own bio text verbatim); Projects
  (hobbinomicon.com, aloneinthedungeon.com, yellowimp.com) and Elsewhere (YouTube @Hobbinomicon,
  @aloneinthedungeon and @AITD-KDM — both AITD channels linked with a Soon badge — Instagram,
  Discord); side windows Menu · Time · Painted Minis · Visits.
- **UTM tags** on every outbound link (`utm_source=mattglbrt&utm_medium=referral&utm_campaign=bio
  &utm_content=<id>`), added by template; `/commissions` redirect tagged too.
- **Visits counter:** Netlify Function `/api/hits` + Netlify Blobs, one count per browser session;
  starts at 4 (preview/production share the store).
- **Painting log:** imported Matt's "Painting Log - Sheet1.csv" → `data/painted.yaml` (105 minis
  since Sep 2025; `xN` → qty, repeats merged, typos fixed on Matt's say-so). Drives the
  Finished miniatures post and the Painted Minis window. Matt: the YAML is now the log of record,
  the sheet is retired.
- **Daily check-ins:** `data/progress.yaml` → Painting progress post with a streak (consecutive
  days; resets to 0 client-side after a missed day). Post is a draft until the first entry.
  Added **job E (painting check-in)** to the dev-root `/daily` command
  (`~/Documents/dev/.claude/commands/daily.md`; not in git — backup was in the session scratchpad).
- Menu glove fixes (Projects scroll-spy; one glove at a time); on phones the glove follows the
  scroll down the link rows.
- README rewritten for Hugo, incl. how to update the painting log and check-ins.

**Decisions (Matt):** scrap the love letter/portal mocks; Hugo + materia-ui; bio site + project
links + occasional log; exact link list (above); AITD + KDM YouTube "soon" but linked; brand orb
colours (Hobbinomicon red, AITD purple, Yellow Imp yellow); Writer removed from materia; paste his
copy verbatim (saved as a feedback memory); Painted Minis label on two lines, between Time and
Visits; push live.

**Handoff items addressed (11-23):** "done this week" — site shipped 12-09. Rogue Game Masters
outreach: not mentioned this session; the new direction went ahead without it. PR #3 merged.
HANDOFF.md deleted.

**Artifacts:** `hugo.toml` · `layouts/` · `assets/css/site.css` · `content/_index.md` ·
`content/log/finished-miniatures.md` · `content/log/painting-progress.md` · `data/projects.yaml`
· `data/painted.yaml` · `data/progress.yaml` · `netlify/functions/hits.mjs` ·
`static/images/portrait.jpg` · `mocks/archive/` · PR #4 (https://github.com/mattglbrt/mattglbrt/pull/4).

**Open:** four Elsewhere descriptions still Claude's draft (AITD YouTube, KDM YouTube, Instagram,
Discord); first check-in will un-draft Painting progress; whether to reset Visits to 0.

---

## 2026-11-17 (Claude Code) — Portal scope taken on; banner removal in PR #3; round-4 mock + build plan drafted

**Context:** Started from the orchestrator's HANDOFF (11-09 planner note plus the
11-17 strategy-session scope): mattglbrt.com becomes Matt's personal brand page
and the portal out to his projects; Warmachine is dropped; commissions are closed
and live at Yellow Imp.

**What happened:** Matt answered the handoff's opening questions, then asked for
the banner to come down. I reverted `be65160` on `fix/remove-warmachine-banner`
(layout markup + CSS), `pnpm build` passed, no `warmachine` or `site-cta` strings
left in `dist/`, and opened PR #3. **The merge was blocked by the permission
classifier, so PR #3 is still open and the banner is still live.** On Matt's "yes"
I then wrote a portal-first home mock on the round-3 Fantasy chassis and a draft
build plan, both on branch `docs/portal-plan`, uncommitted. The mock was opened in
Matt's browser; I did not review it rendered. Matt has not approved or redlined
either yet.

**Decisions (Matt, 2026-11-17):**
- "resume hugo redisign and meet it there": the portal scope is met in the Hugo
  rebuild, not on the Astro site.
- KDM channel is "Alone in the Dungeon: KDM",
  https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g.
- Tables Edge and MiniTrukk: "nothing". No Everyway link.
- "This site should be a portal page first with not much writing."
- "No gallery work yet."

**Decisions (mine, in the drafts, for Matt to confirm):** the doors reuse the
round-3 feature-teaser grid with catalog icons and a legend; promo slot, product
box, gallery/Chronicle teasers and hand-fed caps boxes are removed because they
sell, go stale or point at dropped things; latest upload per channel comes from
RSS so nothing needs feeding; guestbook + counter are phase 2; `/work` waits on
photography; Chronicle is cut.

**Artifacts:** `mocks/round4-portal-home.html` · `BUILD-PLAN.md` · PR #3
(https://github.com/mattglbrt/mattglbrt/pull/3).

**Handoff items addressed:** §4.1 banner: done in PR #3, not merged. §5 questions
1–4 and 6 answered (above); question 5 (writing split with Alone in the Dungeon)
answered only as "not much writing" here. "A short build plan agreed with Matt":
drafted, not yet agreed. §4.2–4.6 (audit, landing, videos channel list,
`/commissions` redirect) are carried in BUILD-PLAN.md and not built. HANDOFF.md
deleted; what remains is in STATUS.md and BUILD-PLAN.md.

**Open:** Merge PR #3. Matt's redline of the mock and plan. Buzzard's Trading
Post eBay URL. Confirm the other URLs in the mock (none from a verified list).
`../hobbinomicon/voice.md` was not at that path, so the draft copy follows
claude.md §6 only. `claude.md` §1/§4/§5/§7 and `CONTENT-PACK.md` are out of date
against the new scope and get updated once the plan is approved.
`mdggrowth/PROJECTS.md` still does not exist, so no board row was updated.

---

## 2026-11-04 (Claude Code) — Warmachine channel CTA shipped; first Mac session

**Context:** First session on the Mac, starting from the orchestrator's 10-31
migration HANDOFF (install deps, check secrets, fix Windows leftovers, smoke test).

**What happened:** Matt first asked to drop the redesign and ship a single landing
page linking Instagram/YouTube/hobbinomicon.com ASAP. I built it as static
`site/index.html` + `_redirects` with no build step (PR #1). Matt then changed
course: keep the current Astro site as it is and put a CTA at the top. I added a
site-wide banner to `src/layouts/textmode/TextmodeLayout.astro` (styles in
`src/styles/modules/footer.css`): "Warmachine-focused hobby channel coming this
month · [ go sub ]" linking to https://www.youtube.com/@TheHobbinomiconWarmachine.
`pnpm build` passed. Squash-merged as PR #2 (`be65160`) on Matt's "deploy it", and
it was live on mattglbrt.com about 45s later (I checked the live HTML, not a browser).
PR #1 was closed unmerged and its branch deleted.

**Decisions:** Keep the existing Astro site live (Matt). The banner goes in the
shared layout so it shows on every page. I used the existing textmode palette
(yellow) so it matches the site.

**Handoff items addressed:** (1) Deps: pnpm installed via Homebrew, `pnpm install`
done. (2) Secrets: there are no `.env` files in the repo and the build needs none.
`BUILD_HOOK_URL` lives in the Netlify UI. (3) Windows leftovers: none found
(searched for `powershell` and `C:\`). (4) Smoke test: `pnpm build` passes on the
Mac (warning: collection "philes" is empty; harmless). HANDOFF.md deleted.

**Open:** Whether the Hugo "love letter" redesign is paused or just deferred
(inferred paused; not confirmed). The banner says "coming this month", so update or
remove it once the channel launches. `mdggrowth/PROJECTS.md` is missing on the Mac,
so there was no board row to update.

---

## 2026-10-21 (Claude Code) — Orient + handoff close-out; rebuild confirmed

**Context:** Started from the orchestrator's HANDOFF ("Wake: content session",
planned Thu 10-29; commissions-moved-to-Yellow-Imp question).

**What happened:** Orient flagged that STATUS/claude.md had drifted from git:
`35e7c7f` (07-15) had already retired the on-site Log and consolidated to one
Hobbinomicon channel. Matt said he wants to rebuild the site from the ground
up; the vision is still being finished. No code changed in this session.
Proposed safety plan for the rebuild: tag the Astro site before removal, build on
a branch, keep `main` serving until approval. The brief (claude.md) has since
been rewritten (Cowork session below) and already covers that.

**Handoff items addressed:** (1) Commissions: answered by the new brief. External
link to Yellow Imp, plus a 301 from `/commissions`. (2) Content session (channel
IDs, bio, links, Log entries): replaced by the redesign. The Log is retired, and
content asks are now Next #4–5 of the Hugo plan. HANDOFF.md deleted.

**Open:** Uncommitted round-3 mock edits plus `mocks/wordmark-test.html` are Matt's
in-progress work and were left uncommitted. Suggest a `v1-entropic` tag before
the Astro code is removed.

---

## 2026-10-21 — The love letter: full redesign direction + Hugo decision

**Context:** Matt rejected the textmode direction entirely (all four problems: no
art, tired of the terminal vibe, rough execution, template feel) and three fresh
concepts (Plinth/Cabinet/Workbench). What he actually wants: a sincere love letter
to the early-2000s fantasy-gaming web — games-workshop.com, mageknight.com,
worldofwarcraft.com — responsive, with image-free procedural CSS textures.

**What happened:** Three mock rounds in Cowork chat, driven by Matt's Wayback
screenshots: round 1 (WoW-ish gold/stone keep), round 2 (40K teal-weave skin, built
to the 2007 40K capture), round 3 (Fantasy skin — parchment + torn ribbons, maroon
bar, chrome wordmark — built to the 2006 Warhammer captures, plus the Gallery as a
GW "Miniature Range" catalog page with Lords and Heroes/Core/Special/Rare sections
and an icon legend, built to the Orcs & Goblins catalog capture). All committed to
`mocks/`. Brief (claude.md) rewritten top to bottom; STATUS refreshed.

**Decisions:** Build target moves **Astro → Hugo** (Matt wants to learn it; scaffold
on `hugo-rebuild`, Astro serves until the port ships). Design workflow is
**mocks-first**: plain HTML in `mocks/` until Matt approves, then port — never
design in templates. Fantasy skin is the leading master skin. Era furniture is in
(ticker, NEW! burst, working visitor counter, guestbook, 1024×768 gag); counter +
guestbook ship as Netlify Functions + Blobs. Commissions stay at Yellow Imp; old
/commissions will 301.

**Open:** Chronicle cut-or-revive (retired in `35e7c7f`, still in mock nav);
channel list for the videos feed post-consolidation; photography (after Oct 30);
final link list; teal-skin usage.

**Next session:** iterate round 3 with Matt's feedback → approval → Hugo scaffold.

---

## 2026-07-21 — Everyway organization standard installed

STATUS.md, this log, `/wrap` `/orient` commands added; standard footer appended to claude.md. Git conventions unchanged (AGENTS.md: feat/fix branches, squash-merge PRs to main, Conventional Commits).
