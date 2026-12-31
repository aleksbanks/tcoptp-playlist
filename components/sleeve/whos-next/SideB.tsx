import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import RehearsalSetlist from "@/components/sleeve/RehearsalSetlist";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent } from "@/data/types";
import styles from "./SideB.module.css";

type SideBProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

/** Industrial Side B. Songs marked on the setlist open their chapters. */
export default function WhosNextSideB({ album, content, headingRef, onFlip }: SideBProps) {
  const sides = content.vinylRecords[0]?.sides ?? [];

  return (
    <article className={styles.page}>
      <div className={styles.spread}>
        <header className={styles.lead}>
          <SleeveNav />
          <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
          <p className={styles.intro}>{content.storyIntro}</p>
        </header>

        <div className={styles.memory}>
          <RehearsalSetlist
            sides={sides}
            references={content.storyReferences}
            artist={album.artist}
            year={album.year}
            title={album.title}
          />

          <nav className={styles.chapters} aria-label="From the pages">
            <p>From the pages</p>
            <ul>
              {content.storyReferences.map((reference) => (
                <li key={reference.sourceId}>
                  <a href={reference.ao3Url} target="_blank" rel="noreferrer">Chapter {reference.chapter}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
