import type { RefObject } from "react";
import ContactSheet from "@/components/sleeve/ContactSheet";
import FlipButton from "@/components/sleeve/FlipButton";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent, StoryReference } from "@/data/types";
import styles from "./SideB.module.css";

type SideBProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

type ChapterLinkProps = {
  reference: StoryReference;
};

/** A plain chapter link that stays available beside the contact sheet. */
function ChapterLink({ reference }: ChapterLinkProps) {
  return (
    <a href={reference.ao3Url} target="_blank" rel="noreferrer">
      Chapter {reference.chapter}
    </a>
  );
}

/** Documentary Side B. The contact sheet opens one confirmed memory at a time. */
export default function AbbeyRoadSideB({ album, content, headingRef, onFlip }: SideBProps) {
  return (
    <article className={styles.page}>
      <header className={styles.lead}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
        <p className={styles.intro}>{content.storyIntro}</p>
      </header>

      <ContactSheet
        references={content.storyReferences}
        photographs={content.contactSheetPhotographs}
        artist={album.artist}
        year={album.year}
      />

      <nav className={styles.chapters} aria-label="From the pages">
        <p>From the pages</p>
        {content.storyReferences.map((reference, index) => (
          <span key={reference.sourceId}>
            {index > 0 && <span aria-hidden="true"> · </span>}
            <ChapterLink reference={reference} />
          </span>
        ))}
      </nav>

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
