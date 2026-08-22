/**
 * Shared business data. Edit here once and it updates everywhere:
 * the nav's live "Open now" badge, the footer details, and the
 * schema.org markup in index.astro.
 */

export const site = {
  name: "Gold's Gym",
  tagline: "Strength isn't given. It's built here.",
  email: "hello@goldsgym.example",
  phone: "+00 000 000 0000",
  address: "14 Founders Walk, your city",
  /** Point this at the real booking tool (Calendly, WhatsApp, a form). */
  bookingUrl: "mailto:hello@goldsgym.example",
  social: [
    { label: "Instagram", href: "#top" },
    { label: "TikTok", href: "#top" },
  ],
};

/**
 * Opening hours, 24h "HH:MM", indexed by JS day number (0 = Sunday).
 * `null` means closed that day.
 */
export type DayHours = { open: string; close: string } | null;

export const hours: DayHours[] = [
  { open: "08:00", close: "14:00" }, // Sun
  { open: "06:00", close: "21:00" }, // Mon
  { open: "06:00", close: "21:00" }, // Tue
  { open: "06:00", close: "21:00" }, // Wed
  { open: "06:00", close: "21:00" }, // Thu
  { open: "06:00", close: "21:00" }, // Fri
  { open: "08:00", close: "14:00" }, // Sat
];

/** Human-readable summary for the footer. */
export const hoursSummary = [
  "Mon–Fri 06:00–21:00",
  "Sat–Sun 08:00–14:00",
];
