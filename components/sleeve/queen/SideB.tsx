import type { ReactNode, RefObject } from "react";
import ConcertTicket from "@/components/sleeve/ConcertTicket";
import FlipButton from "@/components/sleeve/FlipButton";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent, StoryReference } from "@/data/types";
import { getLayerLabel } from "@/utils/storyLayer";
import styles from "./SideB.module.css";

type SideBProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

type EntryProps = {
  reference: StoryReference;
  artist: string;
  year: number;
  children?: ReactNode;
};

/** Chapter facts stay visible beside the ticket, when there is one. */
function Entry({ reference, artist, year, children }: EntryProps) {
  return (
    <section className={styles.entry}>
      <p className={styles.layer}>{getLayerLabel(reference.layer)} · Chapter {String(reference.chapter).padStart(2, "0")}</p>
      <h2>{reference.chapterTitle}</h2>
      {reference.track && <p className={styles.track}>“{reference.track}” — {artist}, {year}</p>}
      {reference.sceneNote && <p>{reference.sceneNote}</p>}
      {children}
      <a className={styles.read} href={reference.ao3Url} target="_blank" rel="noreferrer">
        Read chapter {reference.chapter}
      </a>
    </section>
  );
}

/** Queen Side B. Opera hides a drawn ticket; Races keeps the chapters alone. */
export default function QueenSideB({ album, content, headingRef, onFlip }: SideBProps) {
  const ticket = content.theme === "night-at-the-opera"
    ? content.storyReferences.find((reference) => reference.sourceId === "S016")
    : undefined;
  const pageClassName = content.theme === "day-at-the-races" ? `${styles.page} ${styles.dark}` : styles.page;

  return (
    <article className={pageClassName}>
      <header className={styles.lead}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
        <p className={styles.intro}>{content.storyIntro}</p>
      </header>

      {content.storyReferences.map((reference) => (
        <Entry key={reference.sourceId} reference={reference} artist={album.artist} year={album.year}>
          {reference.sourceId === "S016" && ticket && (
            <ConcertTicket reference={ticket} artist={album.artist} year={album.year} title={album.title} />
          )}
        </Entry>
      ))}

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
