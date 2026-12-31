import Image from "next/image";
import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent } from "@/data/types";
import styles from "./SideA.module.css";

type SideAProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

/** Gatefold Hunger City: misted towers, small wordmark, tracklist laid over the lower city. */
export default function DiamondDogsSideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, photographs, vinylRecords } = content;
  const record = vinylRecords[0];
  const city = photographs?.opening;
  const legend = history.paragraphs[0];
  const rest = history.paragraphs.slice(1);

  if (!record) return null;

  return (
    <article className={styles.page}>
      <div className={styles.gatefold}>
        {city && (
          <figure className={styles.city}>
            <Image
              src={city.src}
              alt={city.alt}
              width={city.width}
              height={city.height}
              loading="eager"
            />
            <figcaption className="visuallyHidden">{city.caption}{city.status ? ` ${city.status}` : ""}</figcaption>
          </figure>
        )}
        <div className={styles.mist} />

        <header className={styles.header}>
          <SleeveNav />
          <p className={styles.wordmark}>{album.artist}</p>
          <h1 ref={headingRef} tabIndex={-1}>{album.title}</h1>
          <p className={styles.meta}>{content.label} {content.catalogueNumber} · {content.releasedOn}</p>
        </header>

        {legend && (
          <section className={styles.legend} aria-label="About the album">
            <p>{legend}</p>
          </section>
        )}

        <div className={styles.tracklist}>
          {record.sides.map((side) => (
            <section key={side.number}>
              <h2>Side {side.number}</h2>
              <ol>
                {side.tracks.map((track) => (
                  <li key={track.title}>{track.title}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>

      <section className={styles.lower} aria-label="Sleeve notes">
        {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {content.sleeveFact && <p className={styles.fact}>{content.sleeveFact}</p>}
        <dl>
          {credits.map(({ role, name }) => (
            <div key={role}>
              <dt>{role}</dt>
              <dd>{name}</dd>
            </div>
          ))}
        </dl>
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
          {city?.status && <p className={styles.status}>{city.status}</p>}
          <FlipButton label="Turn over" description="Side B: the album in the story" onFlip={onFlip} />
        </footer>
      </section>
    </article>
  );
}
