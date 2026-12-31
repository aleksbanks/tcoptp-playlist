import Image from "next/image";
import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import SleeveNav from "@/components/sleeve/SleeveNav";
import { noteFont } from "@/components/sleeve/fonts";
import type { Album, SleeveContent } from "@/data/types";
import styles from "./SideA.module.css";

type SideAProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

const PRINTED_ROLES = new Set(["Producer", "Cover photograph", "Colouring", "Studio"]);

/** Original back cover: pale paper, a photograph, felt-tip tracklist. */
export default function HunkyDorySideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, photographs, vinylRecords } = content;
  const record = vinylRecords[0];
  const figure = photographs?.opening;
  const producer = credits.find((credit) => credit.role === "Producer");
  const musicians = credits.filter((credit) => !PRINTED_ROLES.has(credit.role));

  if (!record) return null;

  return (
    <article className={`${styles.page} ${noteFont.variable}`}>
      <div className={styles.backCover}>
        <SleeveNav />
        <header className={styles.printed}>
          <p className={styles.stereo}>{content.audioFormat} · {content.catalogueNumber}</p>
          <h1 ref={headingRef} tabIndex={-1}>
            <span>{album.title}</span>
            <span>{album.artist}</span>
          </h1>
        </header>

        {figure && (
          <figure className={styles.figure}>
            <Image
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              loading="eager"
            />
            <figcaption className="visuallyHidden">{figure.caption}{figure.status ? ` ${figure.status}` : ""}</figcaption>
          </figure>
        )}

        <div className={styles.hand}>
          {record.sides.map((side) => (
            <section key={side.number}>
              <h2>Side {side.number === 1 ? "One" : "Two"}</h2>
              <ol>
                {side.tracks.map((track) => (
                  <li key={track.title}>
                    <span>{track.title}</span>
                    {track.note && <small>({track.note})</small>}
                  </li>
                ))}
              </ol>
            </section>
          ))}

          {producer && (
            <p className={styles.produced}>
              This album was produced by {producer.name}
            </p>
          )}
        </div>

        <p className={styles.musicians}>
          The musicians on this record are:
          {musicians.map((credit) => ` ${credit.name}, ${credit.role.toLowerCase()}.`).join("")}
        </p>
      </div>

      <div className={styles.inner}>
        <p className={styles.bubble}>
          <span>David Bowie</span>
          <span>Hunky Dory</span>
        </p>
        <section className={styles.history} aria-label="About the album">
          {history.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {content.sleeveFact && <p className={styles.fact}>{content.sleeveFact}</p>}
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
          {figure?.status && <p className={styles.status}>{figure.status}</p>}
          <FlipButton label="Turn over" description="Side B: the album in the story" onFlip={onFlip} />
        </footer>
      </div>
    </article>
  );
}
