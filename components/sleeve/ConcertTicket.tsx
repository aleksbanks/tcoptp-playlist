"use client";

import { useCallback, useId, useState } from "react";
import type { StoryReference } from "@/data/types";
import styles from "./ConcertTicket.module.css";

type ConcertTicketProps = {
  reference: StoryReference;
  artist: string;
  year: number;
  title: string;
};

/** A drawn concert ticket. Unfolding it shows only the confirmed chapter facts. */
export default function ConcertTicket({ reference, artist, year, title }: ConcertTicketProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ticketId = useId();
  const handleToggle = useCallback(() => setIsOpen((wasOpen) => !wasOpen), []);
  const wrapClassName = isOpen ? `${styles.wrap} ${styles.isOpen}` : styles.wrap;
  const panelClassName = isOpen ? `${styles.panel} ${styles.isOpen}` : styles.panel;
  const chapterNumber = String(reference.chapter).padStart(2, "0");

  return (
    <div className={wrapClassName}>
      <button className={styles.ticket} type="button" aria-expanded={isOpen} aria-controls={ticketId} onClick={handleToggle}>
        <span className={styles.stub}>
          <span className={styles.stubLabel}>Chapter</span>
          <span className={styles.stubNumber}>{chapterNumber}</span>
        </span>
        <span className={styles.main}>
          <span className={styles.cue}>{isOpen ? "Fold" : "Unfold"}</span>
          <span className={styles.artist}>{artist}</span>
          <span className={styles.row}>
            <span className={styles.label}>Album</span>
            <span className={styles.value}>{title}</span>
          </span>
          <span className={styles.row}>
            <span className={styles.label}>Year</span>
            <span className={styles.value}>{year}</span>
          </span>
        </span>
      </button>
      <div className={panelClassName} id={ticketId} inert={!isOpen}>
        <div className={styles.inside}>
          <p>Chapter {reference.chapter}. {reference.chapterTitle}.</p>
          {reference.track && <p>“{reference.track}” — {artist}, {year}.</p>}
          {reference.sceneNote && <p>{reference.sceneNote}</p>}
          <a href={reference.ao3Url} target="_blank" rel="noreferrer">Read chapter {reference.chapter}</a>
        </div>
      </div>
    </div>
  );
}
