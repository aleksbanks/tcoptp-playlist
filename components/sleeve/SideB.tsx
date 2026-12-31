import type { ReactNode, RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import Photograph from "@/components/sleeve/Photograph";
import SleeveNav from "@/components/sleeve/SleeveNav";
import TrainTicket from "@/components/sleeve/TrainTicket";
import TurningPhotograph from "@/components/sleeve/TurningPhotograph";
import type { Album, SleeveContent, StoryReference } from "@/data/types";
import { getLayerLabel } from "@/utils/storyLayer";
import styles from "./SideB.module.css";

type SideBProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

type MemoryProps = {
  reference: StoryReference;
  artist: string;
  year: number;
  children: ReactNode;
};

/** One confirmed epigraph, the memory beside it, and a chapter link that is never hidden inside an object. */
function Memory({ reference, artist, year, children }: MemoryProps) {
  return (
    <section className={styles.memory}>
      <p className={styles.chapter}>{getLayerLabel(reference.layer)} · Chapter {String(reference.chapter).padStart(2, "0")}</p>
      <h2>{reference.chapterTitle}</h2>
      <p className={styles.epigraph}>“{reference.track}” — {artist}, {year}</p>
      {children}
      <a className={styles.read} href={reference.ao3Url} target="_blank" rel="noreferrer">
        Read chapter {reference.chapter}
      </a>
    </section>
  );
}

/** The private side: three memories and the poster’s question in the last sky. */
export default function SideB({ album, content, headingRef, onFlip }: SideBProps) {
  const { quote, sideBPhotographs, storyIntro, storyReferences } = content;
  const train = storyReferences[0];
  const rain = storyReferences[1];
  const rehearsal = storyReferences[2];
  const question = quote?.lines[0];
  const answer = quote?.lines[1];

  if (!train || !rain || !rehearsal || !sideBPhotographs || !question || !answer) {
    return (
      <article className={styles.page}>
        <SleeveNav />
        <p className={styles.intro}>{storyIntro}</p>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </article>
    );
  }

  return (
    <article className={styles.page}>
      <header className={styles.lead}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{content.storyHeading}</h1>
        <p className={styles.intro}>{storyIntro}</p>
      </header>

      <Memory reference={train} artist={album.artist} year={album.year}>
        <Photograph className={styles.bleedRight} photograph={sideBPhotographs.train} />
        <TrainTicket reference={train} artist={album.artist} year={album.year} />
      </Memory>

      <Memory reference={rain} artist={album.artist} year={album.year}>
        <TurningPhotograph photograph={sideBPhotographs.rain} label="Turn the photograph over" isTilted>
          <p className={styles.reverseNote}>
            Chapter {rain.chapter}, {rain.chapterTitle}. The epigraph is “{rain.track}”, {album.artist}, {album.year}.
          </p>
        </TurningPhotograph>
      </Memory>

      <Memory reference={rehearsal} artist={album.artist} year={album.year}>
        <Photograph className={styles.rehearsalPrint} photograph={sideBPhotographs.rehearsal} />
      </Memory>

      <TurningPhotograph
        photograph={sideBPhotographs.beach}
        label="Turn the photograph over"
        front={<p className={styles.question}>{question}</p>}
      >
        <p className={styles.answer}>{answer}</p>
        <p className={styles.source}>{quote.sourceLabel}. {quote.note}</p>
      </TurningPhotograph>

      <footer className={styles.footer}>
        <FlipButton label="Turn over" description="Side A: the music" onFlip={onFlip} />
      </footer>
    </article>
  );
}
