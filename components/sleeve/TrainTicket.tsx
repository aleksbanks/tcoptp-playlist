import type { StoryReference } from "@/data/types";
import { getLayerLabel } from "@/utils/storyLayer";
import styles from "./TrainTicket.module.css";

type TrainTicketProps = {
  reference: StoryReference;
  artist: string;
  year: number;
};

/** A drawn ticket. Its serial number is the chapter, and the whole ticket opens that chapter. */
export default function TrainTicket({ reference, artist, year }: TrainTicketProps) {
  const serial = String(reference.chapter).padStart(4, "0");
  const label = `Read chapter ${reference.chapter}, ${reference.chapterTitle}, on AO3`;

  return (
    <a className={styles.ticket} href={reference.ao3Url} target="_blank" rel="noreferrer" aria-label={label}>
      <span className={styles.serial} aria-hidden="true">{serial}</span>
      <span className={styles.body}>
        <span className={styles.kind}>{getLayerLabel(reference.layer)} · Chapter {reference.chapter}</span>
        <strong>{reference.chapterTitle}</strong>
        <span>“{reference.track}”</span>
        <span>{artist}, {year}</span>
        <span className={styles.action}>Read chapter {reference.chapter}</span>
      </span>
      <span className={styles.serial} aria-hidden="true">{serial}</span>
    </a>
  );
}
