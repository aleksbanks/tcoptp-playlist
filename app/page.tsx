import Image from "next/image";
import Link from "next/link";
import { albums, getAlbumPath } from "@/data/albums";
import { posterQuotes } from "@/data/posterQuotes";
import styles from "./page.module.css";

/** Digital version of the physical poster: title, nine covers and three quotes. */
export default function Home() {
  return (
    <main className={styles.poster}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>A Musical Archive</p>
        <h1>The Records of Cadence</h1>
        <p className={styles.credit}>Inspired by The Cadence of <span>Part-Time Poets</span> by motswolo</p>
      </header>

      <ul className={styles.collection} aria-label="Nine records">
        {albums.map((album, index) => (
          <li key={album.slug}>
            <Link className={styles.record} href={getAlbumPath(album.slug)}>
              <Image src={album.cover} alt="" width={900} height={900} loading={index === 0 ? "eager" : "lazy"} />
              <span className={styles.metadata}>{album.artist} / {album.year}</span>
              <h2>{album.title}</h2>
              <span className={styles.metadata}>Ch. {album.chapters.join(", ")}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className={styles.quotes} aria-label="Quotes from the story">
        {posterQuotes.map((quote) => (
          <blockquote key={quote.id}>
            {quote.lines.map((line) => <p key={line}>{line}</p>)}
          </blockquote>
        ))}
      </section>
    </main>
  );
}
