"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { AnimationEvent, RefObject } from "react";
import RecordButton from "@/components/sleeve/RecordButton";
import AbbeyRoadSideA from "@/components/sleeve/abbey-road/SideA";
import AbbeyRoadSideB from "@/components/sleeve/abbey-road/SideB";
import DiamondDogsSideA from "@/components/sleeve/diamond-dogs/SideA";
import DiamondDogsSideB from "@/components/sleeve/diamond-dogs/SideB";
import FreewheelinSideA from "@/components/sleeve/freewheelin/SideA";
import FreewheelinSideB from "@/components/sleeve/freewheelin/SideB";
import HeroesSideA from "@/components/sleeve/heroes/SideA";
import HeroesSideB from "@/components/sleeve/heroes/SideB";
import HunkyDorySideA from "@/components/sleeve/hunky-dory/SideA";
import HunkyDorySideB from "@/components/sleeve/hunky-dory/SideB";
import QueenSideA from "@/components/sleeve/queen/SideA";
import QueenSideB from "@/components/sleeve/queen/SideB";
import SideA from "@/components/sleeve/SideA";
import SideB from "@/components/sleeve/SideB";
import SleeveOpening from "@/components/sleeve/SleeveOpening";
import WhosNextSideA from "@/components/sleeve/whos-next/SideA";
import WhosNextSideB from "@/components/sleeve/whos-next/SideB";
import { bookletFont, noteFont, scriptFont } from "@/components/sleeve/fonts";
import type { Album, SleeveContent, SleeveSide } from "@/data/types";
import { useSleeveIntro } from "@/hooks/useSleeveIntro";
import { getPrefersReducedMotion } from "@/utils/sleeveIntro";
import styles from "./Sleeve.module.css";

type SleeveProps = {
  album: Album;
  content: SleeveContent;
};

type ThemedSideProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

/** Picks the insert that belongs to this album. Each record keeps its own paper. */
function ThemedSideA({ album, content, headingRef, onFlip }: ThemedSideProps) {
  if (content.theme === "hunky-dory") return <HunkyDorySideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "diamond-dogs") return <DiamondDogsSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "heroes") return <HeroesSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "abbey-road") return <AbbeyRoadSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "night-at-the-opera" || content.theme === "day-at-the-races") {
    return <QueenSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  }
  if (content.theme === "whos-next") return <WhosNextSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "freewheelin") return <FreewheelinSideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  return <SideA album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
}

/** Private side of the same insert. */
function ThemedSideB({ album, content, headingRef, onFlip }: ThemedSideProps) {
  if (content.theme === "hunky-dory") return <HunkyDorySideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "diamond-dogs") return <DiamondDogsSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "heroes") return <HeroesSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "abbey-road") return <AbbeyRoadSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "night-at-the-opera" || content.theme === "day-at-the-races") {
    return <QueenSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  }
  if (content.theme === "whos-next") return <WhosNextSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  if (content.theme === "freewheelin") return <FreewheelinSideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
  return <SideB album={album} content={content} headingRef={headingRef} onFlip={onFlip} />;
}

/**
 * Two-sided record insert. At rest only the visible side is on the page, at its own height.
 * While turning, both sides become screen-sized windows onto their reading positions.
 */
export default function Sleeve({ album, content }: SleeveProps) {
  const [visibleSide, setVisibleSide] = useState<SleeveSide>("A");
  const [isTurning, setIsTurning] = useState(false);
  const { isIntroPlaying, endIntro } = useSleeveIntro(album.slug);
  const faceARef = useRef<HTMLDivElement>(null);
  const faceBRef = useRef<HTMLDivElement>(null);
  const headingARef = useRef<HTMLHeadingElement>(null);
  const headingBRef = useRef<HTMLHeadingElement>(null);
  const scrollPositionsRef = useRef<Record<SleeveSide, number>>({ A: 0, B: 0 });
  const hasTurnedRef = useRef(false);

  useLayoutEffect(() => {
    if (!hasTurnedRef.current) return;
    const scrollPositions = scrollPositionsRef.current;

    if (isTurning) {
      faceARef.current?.scrollTo({ top: scrollPositions.A, behavior: "instant" });
      faceBRef.current?.scrollTo({ top: scrollPositions.B, behavior: "instant" });
      return;
    }

    window.scrollTo({ top: scrollPositions[visibleSide], behavior: "instant" });
    const headingRef = visibleSide === "A" ? headingARef : headingBRef;
    headingRef.current?.focus({ preventScroll: true });
  }, [isTurning, visibleSide]);

  const handleFlip = useCallback(() => {
    if (isTurning) return;

    hasTurnedRef.current = true;
    scrollPositionsRef.current[visibleSide] = window.scrollY;
    setVisibleSide(visibleSide === "A" ? "B" : "A");
    setIsTurning(!getPrefersReducedMotion());
  }, [isTurning, visibleSide]);

  const handleTurnEnd = useCallback((event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setIsTurning(false);
  }, []);

  const isSideAVisible = visibleSide === "A";
  const turnClassName = isSideAVisible ? styles.turningToA : styles.turningToB;

  return (
    <main className={`${styles.stage} ${bookletFont.variable} ${noteFont.variable} ${scriptFont.variable} ${isTurning ? turnClassName : ""}`} data-theme={content.theme} data-side={visibleSide}>
      {isIntroPlaying && <SleeveOpening cover={album.cover} onEnd={endIntro} />}
      <RecordButton visibleSide={visibleSide} isHidden={isIntroPlaying} onFlip={handleFlip} />
      <div className={styles.insert} onAnimationEnd={handleTurnEnd}>
        <div className={styles.face} ref={faceARef} hidden={!isSideAVisible && !isTurning} inert={!isSideAVisible}>
          <ThemedSideA album={album} content={content} headingRef={headingARef} onFlip={handleFlip} />
        </div>
        <div className={`${styles.face} ${styles.faceB}`} ref={faceBRef} hidden={isSideAVisible && !isTurning} inert={isSideAVisible}>
          <ThemedSideB album={album} content={content} headingRef={headingBRef} onFlip={handleFlip} />
        </div>
      </div>
    </main>
  );
}
