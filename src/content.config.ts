// Defines the content collections and the fields each entry must have.
// A missing or misspelled field fails the build with an error naming the file.
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file } from "astro/loaders";

const roles = defineCollection({
  loader: file("src/content/roles.yaml"),
  schema: z.object({
    // Shown first, e.g. "amazon pay".
    team: z.string(),
    // Shown after the team, in a muted color, e.g. "software engineer".
    title: z.string(),
    // Shown on the page as written.
    dates: z.string(),
    // Used only for ordering (most recent end first), e.g. "2026-04".
    end: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the format "YYYY-MM", e.g. "2026-04".'),
    // Not shown on the page right now (the wireframe has one line per role).
    summary: z.string().optional(),
  }),
});

const destinations = defineCollection({
  loader: file("src/content/destinations.yaml"),
  schema: z.object({
    // The city or place, e.g. "tokyo".
    city: z.string(),
    // The country, or for the US the state, e.g. "japan" or "colorado".
    // The page shows one row per group.
    group: z.string(),
    // Every visit, as a year (2026) or a year and month ("2026-03"). The month
    // is only used for sorting; the page shows years only. At least one, no repeats.
    visits: z
      .array(
        z.union([
          z.number().int(),
          z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use 2026 or 2026-03.'),
        ]),
      )
      .min(1)
      .refine((visits) => new Set(visits.map(String)).size === visits.length, "A visit is listed twice."),
  }),
});

export const collections = { roles, destinations };
