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

/** Runs before paint so the festive campaign is visible on first load. */
export function getFestiveBootScript(): string {
  const newYearStart = new Date("2027-01-01T00:00:00+05:30").getTime();
  return `(function(){try{var on=${FESTIVE_ENABLED ? "true" : "false"}&&Date.now()>=${FESTIVE_START.getTime()}&&Date.now()<=${FESTIVE_END.getTime()};var phase=!on?"off":(Date.now()>=${newYearStart}?"newyear":"christmas");document.documentElement.dataset.festive=on?"on":"off";document.documentElement.dataset.festivePhase=phase;}catch(e){}})();`;
}
