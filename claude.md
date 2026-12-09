# CLAUDE.md — mattglbrt.com · the bio site

Project scope and build instructions for **mattglbrt.com**, Matt Gilbert's
personal site. **Rewritten 2026-12-09:** the "love letter" (GW-era Fantasy skin)
and the round-4 portal mock are retired (archived in `mocks/archive/`). The site
is now a Hugo bio site skinned with **materia-ui-css**.

---

## 1. What this site is
The one link Matt gives people: a short **back-of-the-book bio panel**, then
the **doors out** to every project, plus an **occasional log post**. It sells
nothing and collects no email. Commissions and commerce live at Yellow Imp.

## 2. The design: materia-ui-css
- `@bruceblay/materia-ui-css` (pinned exact, MIT) recreates the 1997 FF7 menu
  look: bevelled blue windows, hand cursor, materia orbs, pixel fonts. It is
  **framework-free CSS**. Do not add the React package (`@bruceblay/materia-ui`)
  or any JS framework.
- Page chassis: content windows on the left, the command menu (Bio · Projects ·
  Log) and a Time window on the right. On ≤720px the menu goes on top and
  everything stacks.
- Use the library's classes (`mako-window`, `mako-list`, `mako-list-item`,
  `mako-label`, `mako-materia-orb--*`, `mako-num`, `mako-divider`...). Our own
  CSS (`assets/css/site.css`) does layout only.
- Window color: `hugo.toml` → `params.theme` (blank = classic blue).
- Keep FF7 names, characters and logos out of the copy. The styling is credited
  in the footer as unofficial fan styling.

## 3. Build: Hugo
- Hugo 0.172 (new template layout: `layouts/home.html`, `page.html`,
  `section.html`, `_partials/`). Matt is learning Hugo, so explain non-obvious
  Hugo-isms in comments and in chat.
- The npm package is mounted into `static/materia/` via `[module.mounts]` in
  `hugo.toml`. `pnpm install` must run before `hugo`.
- Content: bio = `content/_index.md`; posts = `content/log/*.md`
  (URL = file name); project links = `data/projects.yaml` (read as
  `hugo.Data.projects`; `site.Data` was removed in Hugo 0.156).
- Deploy: Netlify, `hugo --gc --minify` → `public/`, `HUGO_VERSION` set in
  `netlify.toml`. `/commissions` 301s to yellowimp.com/commissions.

## 4. Voice & honesty
Personal, wry, craftsman's pride. The footer line **"All artwork and creative
content by Matt Gilbert — no AI-generated art"** must stay present and true.
No fabricated work, availability, stats or testimonials. Placeholder copy and
links are marked `TODO(Matt)`.
- Never on the site: Warmachine channel, Brickmancy, Tables Edge, MiniTrukk,
  Everyway, any claim that commissions are open.
- Reactor7 font is CC BY-NC-SA: the site must stay non-commercial (it is), and
  the footer credit stays.

## 5. Open items for Matt
- The real link list (he will supply it; `data/projects.yaml` is placeholder).
- Bio copy, tagline and the three materia labels in `content/_index.md`.
- Portrait image → `static/images/` + `portrait:` in `content/_index.md`.
- Window color theme.

---

## Session workflow (Everyway standard)
This repo follows `~/Documents/dev/_system/PLAYBOOK.md` (venture context in
`../CLAUDE.md`). **Start:** `/orient` — read `STATUS.md`. **End:** `/wrap` —
`SESSION_LOG.md` entry (newest first), refresh STATUS.md. Git per `AGENTS.md`
(squash-merge PRs).
