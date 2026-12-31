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

/** The music, laid out as the pages of the original booklet. */
export default function SideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, photographs, vinylRecords } = content;
  if (!photographs?.opening || !photographs.middle || !photographs.closing) return null;

  return (
    <article className={styles.booklet}>
      <header className={styles.opening}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>{album.title}</h1>
        <Photograph className={styles.openingPhotograph} photograph={photographs.opening} isEager />
      </header>

      <div className={styles.text}>
        <section className={styles.history} aria-label="About the album">
          {history.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className={styles.credits} aria-label="Credits">
          <p className={styles.release}>
            {album.artist}<br />
            {content.tagline}<br />
            {content.label} {content.catalogueNumber}<br />
            {content.audioFormat}, {album.year}
          </p>
          <dl>
            {credits.map(({ role, name }) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Photograph className={styles.middlePhotograph} photograph={photographs.middle} />

      <div className={styles.records}>
        {vinylRecords.map((vinylRecord) => (
          <section className={styles.record} key={vinylRecord.title}>
            <h2>{vinylRecord.title}</h2>
            {vinylRecord.sides.map((side) => (
              <div className={styles.side} key={side.number}>
                <h3><span className="visuallyHidden">Side </span>{side.number}</h3>
                <ol>
                  {side.tracks.map((track) => (
                    <li key={track.title}>
                      {track.title}
                      {track.note && <small>({track.note})</small>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </section>
        ))}
      </div>

      <Photograph className={styles.closingPhotograph} photograph={photographs.closing} />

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
    </article>
  );
}
