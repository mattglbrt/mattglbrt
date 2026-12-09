mattglbrt.com
=============

Matt Gilbert's bio site: a short back-of-the-book bio, the doors out to every
project, and an occasional log post. Built with Hugo, skinned with
@bruceblay/materia-ui-css (framework-free CSS, no React). Deployed on Netlify.


Quick start
-----------

    brew install hugo      # Hugo extended, 0.172+
    pnpm install           # pulls materia-ui-css into node_modules
    pnpm dev               # hugo server -D  -> http://localhost:1313
    pnpm build             # hugo --gc --minify -> public/


Where things live
-----------------

    content/_index.md        the bio (front matter: portrait, materia line)
    content/log/*.md         log posts; file name = URL (/log/<file-name>/)
    data/projects.yaml       the links: Projects + Elsewhere windows (UTM tags
                             are added automatically; `soon: true` adds a badge)
    data/painted.yaml        the painting log (see below)
    data/progress.yaml       daily painting check-ins (see below)
    hugo.toml                site title, menu, theme color, npm mount
    layouts/                 templates (baseof, home, section, page, 404,
                             _partials/, _shortcodes/)
    assets/css/site.css      layout on top of mako.css
    static/images/           portrait.jpg and any post images
    netlify/functions/       hits.mjs, the Visits counter (Netlify Blobs)


Writing a post
--------------

    hugo new content log/my-post.md

Set `draft: false` (or delete the line) when it is ready. Drafts show only in
`pnpm dev`.


Updating the painting log
-------------------------

The "Painted Minis" window and the "Finished miniatures" post
(/log/finished-miniatures/) both read data/painted.yaml. Add to that file and
both update; nothing else to edit.

Add one entry per finished model. Order doesn't matter; the post sorts by month.

    - date: "2026-12"
      name: "Goblin Shaman"

A batch or several of the same model: add qty.

    - date: "2026-12"
      name: "Night Goblins"
      qty: 10

Optional note, shown after the name:

    - date: "2026-12"
      name: "Night Goblins"
      qty: 10
      note: "commission"

Rules:
  - date is "YYYY-MM" in quotes (a full "YYYY-MM-DD" also works).
  - Leave qty off for a single model. Two of the same model in a month:
    one entry with qty: 2, not two entries.
  - Keep the quotes around names (apostrophes like Goobin's are fine inside).
  - Indent with two spaces, no tabs.

Check it with `pnpm dev`, then commit and push. The total is the sum of every
qty (1 when left off). "since Sep 2025" comes from hugo.toml ->
[params.painted] since.

data/painted.yaml is the log of record. It was imported once from Matt's
"Painting Log - Sheet1.csv" (2026-12-09); the sheet is retired, so update
this file, not the sheet.


Daily painting check-ins
------------------------

data/progress.yaml feeds the "Painting progress" post
(/log/painting-progress/): one entry per check-in, shown newest first, with a
streak (days in a row with a check-in) and a count of days logged.

    - date: "2026-12-10"
      on: "Night Goblins"
      text: |
        Basecoated the skin, first wash on the cloth.
      image: /images/progress/2026-12-10.jpg

Only date and text are needed. `on` is what's on the desk; `image` is an
optional photo saved in static/images/progress/. text takes markdown and can
run several lines (keep them indented under `text: |`).

The streak counts back from the newest check-in, one day at a time. Two
check-ins on the same day count as one day. Miss a day and it shows 0 (the
page checks against today's date, so it resets even before the next deploy).
A finished mini also goes in data/painted.yaml; that's what the Painted Minis
count reads.

The post is a draft until the first check-in: after adding it, set
`draft: false` in content/log/painting-progress.md.


Changing the window color
-------------------------

hugo.toml -> [params] theme = "" | "mako" | "crimson" | "amethyst" |
"midnight" | "gold".


Credits
-------

materia-ui-css (MIT, Bruce Blay). Reactor7 font by Caveras, CC BY-NC-SA 3.0:
non-commercial use with attribution, so the site must stay non-commercial
or swap that font.
