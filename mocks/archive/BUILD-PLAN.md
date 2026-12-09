# BUILD PLAN — mattglbrt.com as the portal · drafted 2026-11-17

**Status: DRAFT, waiting on Matt's approval.** Nothing in Hugo gets built until the
round-4 mock and this plan are approved (claude.md §3: mocks first, templates second).

Scope source: `HANDOFF.md` (2026-11-17) and `../strategy/brands/mattglbrt.md`.

## Decisions (Matt, 2026-11-17, this session)

- **Build:** resume the Hugo redesign and meet the portal scope there.
- **Shape:** "a portal page first with not much writing."
- **Gallery:** "No gallery work yet." `/work` is not part of this build.
- **KDM channel:** "Alone in the Dungeon: KDM",
  `https://www.youtube.com/channel/UC8605grw5cw-xlThSBW304g`.
- **Tables Edge, MiniTrukk:** not mentioned anywhere on the site.
- **Everyway:** no link.
- **Warmachine banner:** removed from the Astro site in PR #3.

## What "done" means

1. A stranger arriving from a "By Matt Gilbert" byline can tell who Matt is and what
   he makes from the first screen of the home page.
2. Every active door is one click from the home page: The Hobbinomicon (site,
   YouTube, Instagram), Alone in the Dungeon (site, YouTube), Alone in the Dungeon:
   KDM, Yellow Imp, Buzzard's Trading Post.
3. Nothing on the site mentions Warmachine, Brickmancy, Tables Edge, MiniTrukk or
   Everyway, promotes a @mattglbrt feed, or says commissions are available.
4. `/commissions` 301s to `yellowimp.com/commissions`. Old Astro routes redirect.
5. Nothing sells, nothing collects email, and no page needs editing by hand to stay
   true. The only moving content is the YouTube RSS, refreshed by the daily build.
6. The Hugo site is live on Netlify and the Astro code is removed.

## Pages

| Page | In this build | Notes |
|---|---|---|
| **Home** | yes | `mocks/round4-portal-home.html`. Welcome row, the doors, latest upload per channel. |
| **/about** | yes | Short. One portrait, about 100 words, the doors again as a plain list. Needs a new draft: the CONTENT-PACK draft says "three channels" and invites commissions, both now wrong. |
| **/videos** | yes | Three channels' RSS merged and sorted by date. |
| **404** | yes | CONTENT-PACK §7 draft, minus the gallery link. |
| **Redirects** | yes | `/commissions` → Yellow Imp (301). `/volume/*` and `/log` → home. |
| **/guestbook** + visitor counter | phase 2 | Netlify Functions + Blobs. Ships after the portal is live, so it can't hold the portal up. Moderation call still open. |
| **/work** (the catalog) | later | Waits on photography. `mocks/round3-fantasy-gallery.html` and `data/gallery.yaml` stay as they are. |
| Chronicle / on-site log | cut | "Not much writing." Writing lives on Alone in the Dungeon and Substack. |

## What changed from the round-3 home mock

- **Removed:** the orange promo slot (needed feeding by hand, and said "store opens
  Oct 31"), the product box with a price, the four gallery/Chronicle teasers, the
  "Painting Studio" and "On the Bench" caps boxes, and sidebar entries for the
  Warmachine channel, the gallery, Chronicle, Minitrukk, The Table's Edge, Discord,
  Threads and Substack.
- **Added:** "The Doors Out", five doors in the teaser grid with catalog-style icons
  and a legend. "Fresh from the Channels", three caps boxes filled from RSS.
- **Changed:** on phones the doors come before the sidebar.
- **Kept:** chassis, wordmark, subtitle, icon strip, footer legal line, counter gag.

## Order of work

1. **Matt approves or redlines** `mocks/round4-portal-home.html` and this plan.
2. **Mocks for /about and /videos** on the same chassis. Small, since the chrome is
   settled. Matt approves.
3. **Hugo scaffold** on branch `hugo-rebuild`: base layout and partials (topbar,
   sidebar, footer) ported from the mock, CSS as one file, doors and channels as
   data files (`data/doors.yaml`, `data/channels.yaml`) so a link change is a
   one-line edit.
4. **Home, /about, 404** as templates and content.
5. **/videos** and the home "Fresh from the Channels" row from YouTube RSS
   (`resources.GetRemote`), with a build that still succeeds if a feed is down.
6. **Netlify:** `netlify.toml` to the Hugo build, redirects, keep the daily build hook.
7. **Check against "done"**, Matt reviews the deploy preview, merge, remove Astro code.
8. **Phase 2:** counter and guestbook.

## Still needed from Matt

Blocking the home page going live:

- **Buzzard's Trading Post eBay URL.** The door has no link without it (or it is
  left off until there is one).
- **Confirm URLs** used in the mock, none of which are from a verified list:
  `hobbinomicon.com`, `aloneinthedungeon.com`, `yellowimp.com`,
  `youtube.com/@Hobbinomicon`, `youtube.com/@AloneInTheDungeon`,
  `instagram.com/hobbinomicon`.
- **Redline the welcome copy and the five door blurbs.** They are drafts.
  `../hobbinomicon/voice.md` was not found at that path, so they were written to
  claude.md §6 only.

Not blocking (placeholders ship honestly without them):

- A portrait photo (3:4). Until then the welcome row runs without a portrait.
- A thumbnail image or logo per door. Until then, the tinted placeholder tiles.
- Substack: add as a sixth door when the `mattglbrt` profile exists.
- Guestbook moderation and counter seed (phase 2).
- A date. `../strategy/SEQUENCE.md` proposes 2026-12-31. Matt has not set one.

## Docs to bring in line once the plan is approved

- `claude.md` §1 (cites the grind-board repo), §4 (channel list), §5 (structure:
  `/work` is "the heart of the site", Chronicle open question), §7 (open items).
- `CONTENT-PACK.md`: mostly superseded by this plan.
- `STATUS.md` says "rebuild" with a 12-31 date. The date is a proposal.
