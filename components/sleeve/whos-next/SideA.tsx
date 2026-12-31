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

/** Concrete, slag and a thin sky. The original cover photograph is not reproduced. */
export default function WhosNextSideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, photographs, vinylRecords } = content;
  const record = vinylRecords[0];
  const monolith = photographs?.opening;

  if (!record) return null;

  return (
    <article className={styles.page}>
      <div className={styles.navBar}>
        <SleeveNav />
      </div>
      <div className={styles.cover}>
        {monolith && (
          <figure className={styles.photo}>
            <Image
              src={monolith.src}
              alt={monolith.alt}
              width={monolith.width}
              height={monolith.height}
              loading="eager"
            />
            <figcaption className="visuallyHidden">{monolith.caption}{monolith.status ? ` ${monolith.status}` : ""}</figcaption>
          </figure>
        )}
        <header className={styles.header}>
          <p className={styles.kicker}>{album.artist}</p>
          <h1 ref={headingRef} tabIndex={-1}>Who’s next</h1>
          <p className={styles.tagline}>{content.tagline}</p>
          <p className={styles.meta}>{content.label} {content.catalogueNumber} · {content.releasedOn}</p>
        </header>
      </div>

      <div className={styles.sides}>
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

      <section className={styles.history} aria-label="About the album">
        {history.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {content.sleeveFact && <p className={styles.fact}>{content.sleeveFact}</p>}
      </section>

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
        {monolith?.status && <p className={styles.status}>{monolith.status}</p>}
        <FlipButton label="Turn over" description="Side B: the album in the story" onFlip={onFlip} />
      </footer>
    </article>
  );
}
