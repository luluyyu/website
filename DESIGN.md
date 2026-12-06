# luluyu.me — Design Brief

Read this before building or changing anything. These are deliberate decisions; don't substitute defaults.

## Goal
A personal site that's up to date, quiet, and clearly mine. Professional info is easy to find, and there's room for a creative side to grow. It should feel curated and editorial, not like a template or a SaaS landing page.

## Inspirations
- **chenyang21.xyz**: numbered editorial sections, warm off-white background, spare copy, split between main work and "explorations"
- **poetic.com**: square pixel cursor trail, scoped to a bounded area (see Signature Effect)

## Structure
Single page with anchor navigation, plus a separate page for photos if needed.

- **Hero**: name and one short line inside a bounded panel (thin border or very slight tint). This panel is the only place the pixel trail appears. No "Hi I'm 👋", no typing animation.
- **01 / Work**: short about paragraph (2–3 sentences, written by me), then a plain list of roles: company, title, dates, one line each. Resume link.
- **02 / Play**: a list of places I've traveled to, each place once with every year visited (years only). May grow into a travel photo gallery later.
- **03 / Contact**: email, LinkedIn. (No GitHub: I don't use it.)
- **Footer**: tagline like "Software & other explorations", back to top.

Nav labels are lowercase. Section labels use the `01 / NAME` format.

Copy: I write all the copy. Use clear `TODO:` placeholders and don't invent bio text, job details, or project descriptions.

## Visual direction
- **Background**: warm off-white (start with `#f7f7f2`), not pure white
- **Text**: near-black, not `#000`
- **Palette**: off-white, ink, one accent color (TBD, used only for the pixel trail and small details). Max 3–4 colors total.
- **Type** (TBD, I'll pick): one typeface for text/headings plus a monospace for section numbers, labels, and dates. The mono is a subtle pixel/arcade nod.
- **Layout**: generous whitespace, a clear grid, left-aligned text. Small content should look intentional, not stretched to fill space.
- **Content without images is fine**: the site may be mostly text. Don't invent cards or image placeholders to fill space.

## Avoid
- Gradients, glassmorphism, glows, neon dark mode
- Bento grids, emoji or icon-library icons on every card
- Fade-in-on-scroll on everything
- Default system/Inter-everywhere typography
- Filler projects or padded descriptions

## Signature effect: scoped pixel trail (hero only, subtle)
Top priority: **not distracting.** It should be something people notice on the second look, not the first.

- Lives **only in the hero panel**. Nowhere else on the page. (Implement it scoped to an element marked e.g. `data-pixel-trail`, so it could be reused later, but use it once.)
- Square pixels appear along the cursor's path and fade out; clipped to the panel's bounds, never spilling outside.
- Pixels snap to a grid (start around 8–12px squares) so they look like pixels, not dots.
- **Toned down**: low opacity (start ~20–35%), short fade (start ~300–500ms), short trail, a muted ink tint or a soft version of the accent. No glow, no particles flying, no color cycling.
- Must never sit on top of the text in a way that hurts readability; the name stays fully legible while the cursor moves over it.
- Should not block clicks or text selection.
- Make the key values (pixel size, opacity, fade duration, color) easy-to-find constants so I can tune them by feel.
- **Disabled** when `prefers-reduced-motion: reduce` is set, and on touch devices / no hover.
- Performance: one animation loop, nothing running when the cursor isn't in the panel.
- **Fallback if it still feels like too much**: remove the trail and keep the pixel nod in small details only (e.g. a pixel underline on link hover, a pixel favicon/logo).

## Accessibility & basics
- Responsive (works well on mobile without the effect)
- Sufficient text contrast against the off-white
- Alt text on all images; strip location metadata (EXIF/GPS) from photos at build time
- Keyboard navigable; skip link

## Tech
- Keep it simple and static: something I can maintain without being a frontend engineer.
- Adding a project or photo should mean adding a file or entry, not editing layout code.
- Explain any framework or tool choice to me briefly before committing to it.

## Privacy
- Travel: year only. Never show the month or day of a trip (recent trips are fine). No identifying home/work locations.