import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import FoldedPoem from "@/components/sleeve/FoldedPoem";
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
};

/** Chapter facts stay visible beside the folded sheet. */
function Entry({ reference, artist, year }: EntryProps) {
  return (
    <section className={styles.entry}>
      <p className={styles.layer}>{getLayerLabel(reference.layer)} · Chapter {String(reference.chapter).padStart(2, "0")}</p>
      <h2>{reference.chapterTitle}</h2>
      {reference.track && <p className={styles.track}>“{reference.track}” — {artist}, {year}</p>}
      {reference.sceneNote && <p>{reference.sceneNote}</p>}
      <a className={styles.read} href={reference.ao3Url} target="_blank" rel="noreferrer">
        Read chapter {reference.chapter}
      </a>
    </section>
  );
}

/** Quiet archive. The folded sheet opens a listening note about both scenes. */
export default function FreewheelinSideB({ album, content, headingRef, onFlip }: SideBProps) {
  return (
    <article className={styles.page}>
      <header className={styles.lead}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
        <p className={styles.intro}>{content.storyIntro}</p>
      </header>

      {content.storyReferences.map((reference) => (
        <Entry
          key={reference.sourceId}
          reference={reference}
          artist={album.artist}
          year={album.year}
        />
      ))}

      {content.listeningNote && <FoldedPoem note={content.listeningNote} />}

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
