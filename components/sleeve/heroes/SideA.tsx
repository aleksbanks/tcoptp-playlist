import type { RefObject } from "react";
import FlipButton from "@/components/sleeve/FlipButton";
import SleeveNav from "@/components/sleeve/SleeveNav";
import type { Album, SleeveContent, Track } from "@/data/types";
import styles from "./SideA.module.css";

type SideAProps = {
  album: Album;
  content: SleeveContent;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFlip: () => void;
};

type SongBlock = {
  track: Track;
  columns: string[];
};

/**
 * Splits a paragraph into two short columns, the way the 1977 insert set lyrics.
 * History text stands in for lyrics, which we do not print.
 */
function splitColumns(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]*\s*/g);
  if (!sentences || sentences.length < 2) return [text];

  const mid = Math.ceil(sentences.length / 2);
  return [
    sentences.slice(0, mid).join("").trim(),
    sentences.slice(mid).join("").trim(),
  ].filter((column) => column.length > 0);
}

/** Builds one insert panel per song, filling the first titles with album history. */
function getSongBlocks(tracks: Track[], copy: string[]): SongBlock[] {
  return tracks.map((track, index) => {
    const paragraph = copy[index];
    return {
      track,
      columns: paragraph ? splitColumns(paragraph) : [],
    };
  });
}

/** Black 1977 lyric sheet: small header, centred titles, two columns of tiny type, thin rules. */
export default function HeroesSideA({ album, content, headingRef, onFlip }: SideAProps) {
  const { credits, history, listeningLinks, vinylRecords } = content;
  const record = vinylRecords[0];

  if (!record) return null;

  const copy = [...history.paragraphs];
  if (content.sleeveFact) copy.push(content.sleeveFact);
  const tracks = record.sides.flatMap((side) => side.tracks);
  const songs = getSongBlocks(tracks, copy);

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <SleeveNav />
        <h1 ref={headingRef} tabIndex={-1}>
          <span className={styles.quoted}>{album.title}</span>
          {" "}
          {album.artist}
        </h1>
        <p className={styles.meta}>{content.label} {content.catalogueNumber} · {content.releasedOn}</p>
      </header>

      <div className={styles.sheet}>
        {songs.map((song) => (
          <section className={styles.song} key={song.track.title}>
            <h2>{song.track.title}</h2>
            {song.columns.length > 0 && (
              <div className={styles.columns}>
                {song.columns.map((column) => (
                  <p key={column}>{column}</p>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      <section className={styles.credits} aria-label="Credits">
        <p>
          {credits.map((credit) => `${credit.name} · ${credit.role}`).join("  /  ")}
        </p>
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
    </article>
  );
}
