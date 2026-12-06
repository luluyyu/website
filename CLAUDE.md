# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

Personal website for **luluyu.me**, built with **Astro** (static output, no backend) and plain TypeScript, with no UI framework. The owner agreed to this stack; hosting has not been chosen yet. `.idea/` is the owner's JetBrains config; leave it alone.

## Commands

- `npm run dev`: local dev server at http://localhost:4321. It runs in the background; stop it with `npx astro dev stop`.
- `npm run build`: static build into `dist/`
- `npm run check`: type-check `.astro` and `.ts` files (also validates content types)

There are no tests or linter yet.

## Where things live

- `src/site.ts`: name, hero line, about paragraph, contact/resume links, footer tagline.
- `public/lulu-yu-resume.pdf`: the resume both resume links point to. Replace the file and keep its name to update it.
- `src/content/roles.yaml`: roles under 01 / Work, sorted by `end` (YYYY-MM, most recent first, ties by id); `dates` is display text only. Astro does NOT keep YAML file order (entries come back sorted by `id`), so any order on the page must come from an explicit sort.
- `src/content/destinations.yaml`: places under 02 / Play, one entry per city (`city`, `group` = country, or the state for the US, `visits` list of `2026` or `2026-03`). The page derives one row per group: cities in muted text, distinct years ascending. Rows sort by most recent visit year, then group name; cities by most recent visit, then name. Months are only for sorting; the page shows years only. Entry ids are meant to key a future photo gallery.
- `src/content.config.ts`: the required fields for each content type. A bad entry fails the build. After changing this file or renaming a content field, restart the dev server (`npx astro dev stop && npm run dev`): it can keep serving an empty collection and only logs a warning.
- `src/scripts/pixel-trail.ts`: the pixel trail, with its tuning constants at the top. `src/components/Hero.astro` attaches it to every `[data-pixel-trail]` element.
- `src/styles/global.css`: color and font CSS variables. Fonts are chosen (Newsreader for text, IBM Plex Mono for labels and dates, loaded from Google Fonts in `src/layouts/BaseLayout.astro`); the accent is still a placeholder.

Planned shape: a single page with anchor nav (hero → `01 / Work` → `02 / Play` → `03 / Contact` → footer), plus a separate photos page if needed. The hero is a bounded panel (thin border or slight tint), and it is the only place the pixel trail runs. The site may be mostly text: don't invent cards, tiles, or image placeholders to fill space.

## DESIGN.md is the source of truth

Read `DESIGN.md` in full before building or changing anything. Its decisions are deliberate; don't substitute defaults. The points most likely to be violated by habit:

- **Never write copy.** No bio text, job details, or project descriptions. Use clear `TODO:` placeholders instead.
- **Ask before picking tools.** Briefly explain any framework/tool choice to the owner and get agreement before committing to it. Prefer simple and static; the owner is not a frontend engineer and must be able to maintain it.
- **Content is data, not layout.** Adding a project or photo should mean adding a file or entry, not editing layout code. Design the structure around this.
- **Accent color is TBD** (owner picks). Use an obvious placeholder/CSS variable rather than choosing a final value. Typefaces are chosen: Newsreader + IBM Plex Mono. Background starts at `#f7f7f2`; text is near-black, not `#000`. At most 3–4 colors in total. The accent is only for the pixel trail and small details.
- **Section/nav conventions:** section labels use `01 / NAME`; nav labels are lowercase.
- **Avoid list:** no gradients, glassmorphism, glows, bento grids, per-card icons/emoji, fade-in-on-scroll everywhere, or Inter/system-font-everywhere.

## Signature effect: pixel trail (hero only, subtle)

The one non-trivial piece of front-end logic. The top priority is **not distracting**: people should notice it on a second look, not the first. Requirements (full spec in `DESIGN.md`):

- Used only once, in the hero panel. Scope it to an element marked with an attribute such as `data-pixel-trail` so it could be reused later, but don't apply it anywhere else.
- Square pixels snapped to a grid (~8–12px) and clipped to the panel bounds. Keep it toned down: low opacity (~20–35%), short fade (~300–500ms), short trail, a muted ink tint or soft accent. No glow, flying particles, or color cycling.
- The name must stay fully legible while the cursor moves over it. The trail must not block clicks or text selection (e.g. a `pointer-events: none` overlay).
- Put pixel size, opacity, fade duration, and color in easy-to-find constants so the owner can tune them by feel.
- Disabled under `prefers-reduced-motion: reduce` and on touch / no-hover devices.
- A single animation loop that stops entirely when the cursor isn't in the panel.
- If it still feels like too much, the agreed fallback is to remove the trail and keep the pixel nod only in small details (e.g. a pixel underline on link hover, a pixel favicon).

## Other requirements

- Strip EXIF/GPS metadata from photos at build time; every image needs alt text.
- Travel: show the year only, never the month or day (recent trips are fine; strip photo EXIF dates too). No identifiable home/work locations.
- Responsive, keyboard navigable, skip link, sufficient contrast on the off-white background.

## Universal Coding Standards
1. YAGNI: don't build it until you need it
2. DRY: Extract patterns after second duplication, not before
3. Fail Fast: explicit errors beat silent failures
4. Simple First: write the obvious solution, optimize only if needed
5. Delete Aggressively: less code = fewer bugs
6. Semantic Naming: always name variables, parameters, and API endpoints with verbose, self-documenting names that optimize for comprehension by both humans and LLMS, not brevity (e.g., `wait_until_obs_is_saved=true` vs `wait=true`)
