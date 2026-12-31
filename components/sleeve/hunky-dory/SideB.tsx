import type { ReactNode, RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import PoetryBehindPhoto from "@/components/sleeve/PoetryBehindPhoto";
import SleeveNav from "@/components/sleeve/SleeveNav";
import { noteFont } from "@/components/sleeve/fonts";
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

/** Chapter facts that stay visible even when the poetry is still folded. */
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

/** Warm paper, one photograph, poetry tucked behind it for the floor scene. */
export default function HunkyDorySideB({ album, content, headingRef, onFlip }: SideBProps) {
  const photograph = content.photographs?.middle;
  const epigraph = content.storyReferences.find((reference) => reference.sourceId === "E062");
  const scene = content.storyReferences.find((reference) => reference.sourceId === "S037");

  return (
    <article className={`${styles.page} ${noteFont.variable}`}>
      <header className={styles.lead}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
        <p className={styles.intro}>{content.storyIntro}</p>
      </header>

      {epigraph && <Entry reference={epigraph} artist={album.artist} year={album.year} />}

      {scene && (
        <Entry reference={scene} artist={album.artist} year={album.year}>
          {photograph && (
            <PoetryBehindPhoto photograph={photograph} reference={scene} artist={album.artist} year={album.year} />
          )}
        </Entry>
      )}

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
