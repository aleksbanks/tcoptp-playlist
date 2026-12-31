"use client";

import { useCallback, useId, useState } from "react";
import type { StoryReference } from "@/data/types";
import styles from "./FoldedNote.module.css";

type FoldedNoteProps = {
  reference: StoryReference;
  artist: string;
  year: number;
};

/** A folded sheet of writing paper. Opening it shows the confirmed chapter facts in handwriting. */
export default function FoldedNote({ reference, artist, year }: FoldedNoteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const noteId = useId();
  const handleToggle = useCallback(() => setIsOpen((wasOpen) => !wasOpen), []);
  const noteClassName = isOpen ? `${styles.note} ${styles.isOpen}` : styles.note;
  const letterClassName = isOpen ? `${styles.letter} ${styles.isOpen}` : styles.letter;

  return (
    <div className={noteClassName}>
      <span className={styles.underSheet} aria-hidden="true" />
      <div className={styles.paper}>
        <span className={styles.dogEar} aria-hidden="true" />
        <button className={styles.toggle} type="button" aria-expanded={isOpen} aria-controls={noteId} onClick={handleToggle}>
          {isOpen ? "Fold" : "Unfold"}
        </button>
        <span className={styles.crease} aria-hidden="true" />
        <div className={letterClassName} id={noteId} inert={!isOpen}>
          <div className={styles.inside}>
            <p>Chapter {reference.chapter}. {reference.chapterTitle}.</p>
            {reference.track && <p>“{reference.track}” — {artist}, {year}.</p>}
            {reference.sceneNote && <p>{reference.sceneNote}</p>}
            <a href={reference.ao3Url} target="_blank" rel="noreferrer">
              Read chapter {reference.chapter}
            </a>
          </div>
        </div>
        <span className={styles.edge} aria-hidden="true" />
      </div>
    </div>
  );
}
