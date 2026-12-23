/** Flip to false to restore the regular site immediately. */
export const FESTIVE_ENABLED = true;

/** Inclusive festive window in India Standard Time. */
export const FESTIVE_START = new Date("2026-12-23T00:00:00+05:30");
export const FESTIVE_END = new Date("2027-01-02T23:59:59+05:30");

export type FestivePhase = "off" | "christmas" | "newyear";

export function isFestiveSeason(now = new Date()): boolean {
  if (!FESTIVE_ENABLED) return false;
  return now >= FESTIVE_START && now <= FESTIVE_END;
}

export function getFestivePhase(now = new Date()): FestivePhase {
  if (!isFestiveSeason(now)) return "off";
  const newYearStart = new Date("2027-01-01T00:00:00+05:30");
  return now >= newYearStart ? "newyear" : "christmas";
}
