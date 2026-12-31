import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { getHasVisitedSleeve, getPrefersReducedMotion, saveSleeveVisit } from "@/utils/sleeveIntro";

const SKIP_EVENTS = ["pointerdown", "wheel", "touchmove", "keydown"] as const;

type SleeveIntro = {
  isIntroPlaying: boolean;
  endIntro: () => void;
};

/** Plays the sleeve opening once per album. Any tap, scroll or key press skips it. */
export function useSleeveIntro(albumSlug: string): SleeveIntro {
  const [isIntroPlaying, setIsIntroPlaying] = useState(true);

  const endIntro = useCallback(() => {
    saveSleeveVisit(albumSlug);
    setIsIntroPlaying(false);
  }, [albumSlug]);

  // Before the first paint, take over from the script in <head>.
  useLayoutEffect(() => {
    if (getHasVisitedSleeve(albumSlug) || getPrefersReducedMotion()) setIsIntroPlaying(false);
    delete document.documentElement.dataset.sleeveIntro;
  }, [albumSlug]);

  useEffect(() => {
    if (!isIntroPlaying) return;

    SKIP_EVENTS.forEach((eventName) => window.addEventListener(eventName, endIntro, { passive: true }));
    return () => SKIP_EVENTS.forEach((eventName) => window.removeEventListener(eventName, endIntro));
  }, [isIntroPlaying, endIntro]);

  return { isIntroPlaying, endIntro };
}
