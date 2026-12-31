const STORAGE_PREFIX = "cadence-sleeve-";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Runs in the browser only. */
export function getPrefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function getHasVisitedSleeve(albumSlug: string): boolean {
  try {
    return window.localStorage.getItem(STORAGE_PREFIX + albumSlug) !== null;
  } catch {
    // Without storage every visit would look like the first one, so skip the intro.
    return true;
  }
}

export function saveSleeveVisit(albumSlug: string): void {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + albumSlug, "seen");
  } catch {
    // The sleeve still opens if the visit cannot be saved.
  }
}

/**
 * Runs in <head> before the first paint. The opening is part of the static HTML,
 * so returning visitors would otherwise see its first frame before React removes it.
 */
export const sleeveIntroScript = `(function () {
  var match = location.pathname.match(/\\/records\\/([^/]+)/);
  if (!match) return;
  var canSkip = true;
  try {
    canSkip = matchMedia("${REDUCED_MOTION_QUERY}").matches || localStorage.getItem("${STORAGE_PREFIX}" + match[1]) !== null;
  } catch (err) {}
  if (canSkip) document.documentElement.dataset.sleeveIntro = "skip";
})();`;
