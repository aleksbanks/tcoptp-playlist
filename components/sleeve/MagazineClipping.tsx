"use client";

import { useCallback, useId, useState } from "react";
import type { StoryReference } from "@/data/types";
import styles from "./MagazineClipping.module.css";

type MagazineClippingProps = {
  reference: StoryReference;
  artist: string;
  year: number;
};

/** A torn music-paper cutting. Turning it over shows the confirmed chapter note. */
export default function MagazineClipping({ reference, artist, year }: MagazineClippingProps) {
  const [isTurned, setIsTurned] = useState(false);
  const reverseId = useId();
  const handleToggle = useCallback(() => setIsTurned((wasTurned) => !wasTurned), []);
  const cardClassName = isTurned ? `${styles.card} ${styles.isTurned}` : styles.card;
  const tracks = reference.track?.split(";").map((part) => part.trim()).filter(Boolean) ?? [];
  const headline = tracks[tracks.length - 1] ?? reference.chapterTitle;
  const otherTracks = tracks.slice(0, -1);

  return (
    <button
      className={styles.clipping}
      type="button"
      aria-pressed={isTurned}
      aria-controls={reverseId}
      onClick={handleToggle}
    >
      <span className="visuallyHidden">{isTurned ? "Clipping turned over." : "Turn the clipping over"}</span>
      <span className={cardClassName}>
        <span className={styles.front} aria-hidden={isTurned}>
          <span className={styles.kicker}>{artist} / {year}</span>
          <span className={styles.rule} />
          <span className={styles.headline}>{headline}</span>
          {otherTracks.map((track) => (
            <span className={styles.subhead} key={track}>{track}</span>
          ))}
          <span className={styles.rule} />
          <span className={styles.cue}>Turn the clipping over</span>
        </span>
        <span className={styles.reverse} id={reverseId} aria-hidden={!isTurned}>
          <span>Chapter {reference.chapter}. {reference.chapterTitle}.</span>
          {reference.track && <span>“{reference.track}” — {artist}, {year}.</span>}
          {reference.sceneNote && <span>{reference.sceneNote}</span>}
          <span className={styles.cue}>Turn the clipping back</span>
        </span>
      </span>
    </button>
  );
}
