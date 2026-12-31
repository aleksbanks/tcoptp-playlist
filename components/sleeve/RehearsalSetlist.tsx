"use client";

import { useCallback, useId, useState } from "react";
import type { StoryReference, VinylSide } from "@/data/types";
import { getLayerLabel } from "@/utils/storyLayer";
import styles from "./RehearsalSetlist.module.css";

type RehearsalSetlistProps = {
  sides: VinylSide[];
  references: StoryReference[];
  artist: string;
  year: number;
  title: string;
};

type MarkedLineProps = {
  label: string;
  reference: StoryReference;
  isOpen: boolean;
  onToggle: (sourceId: string) => void;
};

type ChapterNoteProps = {
  id: string;
  reference: StoryReference;
  isOpen: boolean;
};

const WHOLE_ALBUM_LABEL = "The whole album";

/** Makes track spellings comparable across the sleeve and the story credits. */
function normalizeTitle(title: string): string {
  return title.toLowerCase().replace(/[’']/g, "").trim();
}

/** True when the story reference names this track. */
function isSameTrack(reference: StoryReference, trackTitle: string): boolean {
  return reference.track !== undefined && normalizeTitle(reference.track) === normalizeTitle(trackTitle);
}

/** Confirmed chapter facts, unfolded directly under the marked line. */
function ChapterNote({ id, reference, isOpen }: ChapterNoteProps) {
  const noteClassName = isOpen ? `${styles.note} ${styles.isOpen}` : styles.note;

  return (
    <div className={noteClassName} id={id} inert={!isOpen}>
      <div className={styles.noteInner}>
        <div className={styles.noteBody}>
          <p className={styles.layer}>{getLayerLabel(reference.layer)}</p>
          <h3 className={styles.chapterTitle}>{reference.chapterTitle}</h3>
          {reference.sceneNote && <p className={styles.scene}>{reference.sceneNote}</p>}
          <a className={styles.read} href={reference.ao3Url} target="_blank" rel="noreferrer">
            Read chapter {reference.chapter}
          </a>
        </div>
      </div>
    </div>
  );
}

/** A line marked in red pen with its chapter number. Tapping it unfolds the chapter note. */
function MarkedLine({ label, reference, isOpen, onToggle }: MarkedLineProps) {
  const noteId = useId();
  const handleClick = useCallback(() => onToggle(reference.sourceId), [onToggle, reference.sourceId]);
  const lineClassName = isOpen ? `${styles.marked} ${styles.isSelected}` : styles.marked;

  return (
    <>
      <button
        className={lineClassName}
        type="button"
        aria-expanded={isOpen}
        aria-controls={noteId}
        aria-label={`${label}, chapter ${reference.chapter}`}
        onClick={handleClick}
      >
        <span className={styles.markedLabel}>{label}</span>
        <span className={styles.chapterMark}>ch. {reference.chapter}</span>
      </button>
      <ChapterNote id={noteId} reference={reference} isOpen={isOpen} />
    </>
  );
}

/** A handwritten setlist where the songs found in the story are marked and open their chapters. */
export default function RehearsalSetlist({ sides, references, artist, year, title }: RehearsalSetlistProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const handleToggle = useCallback((sourceId: string) => {
    setOpenId((currentId) => (currentId === sourceId ? null : sourceId));
  }, []);

  const allTracks = sides.flatMap((side) => side.tracks);
  const unlistedReferences = references.filter(
    (reference) => !allTracks.some((track) => isSameTrack(reference, track.title)),
  );

  return (
    <section className={styles.setlist} aria-label={`${title} in the story`}>
      <p className={styles.hint}>Tap a marked song to find its chapter</p>
      <div className={styles.sheet}>
        <header className={styles.header}>
          <h2 className={styles.title}>Setlist</h2>
          <p className={styles.credit}>{artist} · {title} · {year}</p>
        </header>

        {unlistedReferences.length > 0 && (
          <ul className={`${styles.songs} ${styles.unlisted}`}>
            {unlistedReferences.map((reference) => (
              <li key={reference.sourceId}>
                <MarkedLine
                  label={reference.track ?? WHOLE_ALBUM_LABEL}
                  reference={reference}
                  isOpen={reference.sourceId === openId}
                  onToggle={handleToggle}
                />
              </li>
            ))}
          </ul>
        )}

        {sides.map((side) => (
          <div className={styles.side} key={side.number}>
            <p className={styles.sideLabel}>Side {side.number}</p>
            <ol className={styles.songs}>
              {side.tracks.map((track) => {
                const matches = references.filter((reference) => isSameTrack(reference, track.title));
                if (matches.length === 0) {
                  return <li className={styles.song} key={track.title}>{track.title}</li>;
                }
                return matches.map((reference) => (
                  <li key={reference.sourceId}>
                    <MarkedLine
                      label={track.title}
                      reference={reference}
                      isOpen={reference.sourceId === openId}
                      onToggle={handleToggle}
                    />
                  </li>
                ));
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
