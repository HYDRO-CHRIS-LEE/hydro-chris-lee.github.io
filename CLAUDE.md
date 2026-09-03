# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Chris (Jonghyeok) Lee's personal research website, served by GitHub Pages at https://hydro-chris-lee.github.io from the `main` branch. Static HTML, no build step, no package manager, no tests. Pushing to `main` deploys.

Rebuilt in September 2026 as a multi-page site. The visual system (black/white, one lime accent, Archivo display + Instrument Serif italic flourish, light-mode toggle) is documented in the original design project's `brand-spec.md`; keep to the CSS tokens in `assets/site.css` and do not introduce raw hex values.

## Pages

- `index.html` — home: full-viewport hero, About (bio + portrait), Now (RAFTS summary + pipeline), Archive list, contact CTA.
- `research.html` — RAFTS long-form (overview, satellite inputs, pipeline, flood-event tabs, outputs), Quantum ML thread, Yonsei archive projects with figures, more-archive rows, funded projects. Figure placeholders use `.slot`; replace each with a `<figure class="fig fig-plot"><img …>` carrying real `width`/`height`.
- `publications.html` — rendered by JS from `assets/publications.js` (articles, presentations, awards). Same-year rows are grouped without dividers.
- `moments.html` — timeline rendered from `assets/moments.js`, grouped by year (year once, month once per month, newest first; text-only entries allowed).

Nav is Home / Research / Publications / Moments and is duplicated in each page's `<header>` and `.mobile-menu`; keep them in sync.

## Shared assets

- `assets/site.css` — tokens (`:root` dark, `html.light` light), layout, components, timeline, RAFTS blocks. Scientific figures (`.fig-plot`) are inverted in dark mode; photos are not.
- `assets/site.js` — theme toggle (localStorage `jl-theme`), Irvine clock, mobile menu, publications + timeline renderers, lightbox, research filters, event tabs, subnav scroll-spy.
- `assets/img/` — localized images (`rsch*.png` research figures, `moment-*.jpg` photos, `portrait.jpg`, `adjacency-demo.mp4`). Files use real intrinsic dimensions in `width`/`height` attributes.
- `CV_Jonghyeok_LEE.pdf` — linked from the site as the CV.

## Leftovers from the previous site (safe to delete)

`assets/css/`, `assets/js/`, `assets/fonts/` belong to the old particles.js template and are no longer referenced. (`README.md` and `My-Alternate-Portfolio-Website.jpg` have already been deleted. `assets/img/jpg/` and `assets/img/webp/` still hold the original-resolution sources that `assets/img/` was localized from, so check before removing them.) `google58bd251f5c47639c.html` is the Search Console verification file and must stay.

## Conventions

- Add publications and moments by editing the data files; never invent entries or dates.
- Keep the accent (`--accent`) to at most two uses per screen.
- Commits go directly on `main`.
