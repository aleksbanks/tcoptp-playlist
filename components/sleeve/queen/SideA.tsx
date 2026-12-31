import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import Photograph from "@/components/sleeve/Photograph";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent } from "@/data/types";
import styles from "./SideA.module.css";

type SideAProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

/** Cream or black Queen gatefold: script titles, narrow columns, four small portraits. No lyrics. */
export default function QueenSideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, photographs, vinylRecords } = content;
  const record = vinylRecords[0];
  const portraits = photographs?.opening;
  const pageClassName = content.theme === "day-at-the-races" ? `${styles.page} ${styles.dark}` : styles.page;

  if (!record) return null;

  return (
    <article className={pageClassName}>
      <div className={styles.frame}>
        <header className={styles.header}>
          <SleeveNav />
          <p className={styles.artist}>{album.artist}</p>
          <h1 ref={headingRef} tabIndex={-1}>{album.title}</h1>
          <p className={styles.meta}>{content.label} {content.catalogueNumber} · {content.releasedOn}</p>
        </header>

        <div className={styles.sides}>
          {record.sides.map((side) => (
            <section key={side.number}>
              <h2>Side {side.number === 1 ? "One" : "Two"}</h2>
              <ol>
                {side.tracks.map((track) => (
                  <li key={track.title}>{track.title}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section className={styles.history} aria-label="About the album">
          {history.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {content.sleeveFact && <p className={styles.fact}>{content.sleeveFact}</p>}
        </section>

        {portraits && <Photograph className={styles.portraits} photograph={portraits} />}

        <section className={styles.credits} aria-label="Credits">
          <dl>
            {credits.map(({ role, name }) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className={styles.footer}>
          <p className={styles.links}>
            <span>Listen:</span>
            {listeningLinks.map((link) => (
              <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label}</a>
            ))}
          </p>
          <p className={styles.links}>
            <span>History checked against:</span>
            <a href={history.source.url} target="_blank" rel="noreferrer">{history.source.label}</a>
          </p>
          <FlipButton label="Turn over" description="Side B: the album in the story" onFlip={onFlip} />
        </footer>
      </div>
    </article>
  );
}
