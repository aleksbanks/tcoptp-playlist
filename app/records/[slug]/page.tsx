import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Sleeve from "@/components/sleeve/Sleeve";
import { albums, findAlbum } from "@/data/albums";
import styles from "./page.module.css";

type RecordPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return albums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: RecordPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = findAlbum(slug);
  if (!album) return {};

  return { title: `${album.title} by ${album.artist} | The Records of Cadence` };
}

export default async function RecordPage({ params }: RecordPageProps) {
  const { slug } = await params;
  const album = findAlbum(slug);
  if (!album) notFound();

  if (album.sleeve) return <Sleeve album={album} content={album.sleeve} />;

  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>Record {album.number} / Permanent archive address</p>
      <h1>{album.title}</h1>
      <p className={styles.text}>{album.artist} / {album.year}</p>
      <div className={styles.rule} />
      <p className={styles.text}>This sleeve is reserved for the next verified editorial pass. No story text has been fabricated for the prototype.</p>
      <Link href="/">Return to the catalogue</Link>
    </main>
  );
}
