import Image from "next/image";
import type { StoryReference } from "@/data/types";
import styles from "./PromoSleeve.module.css";

type PromoSleeveProps = {
  reference: StoryReference;
  cover: string;
};

/** A promotional sleeve. The real cover sits under a Not for Sale stamp and opens the confirmed chapter. */
export default function PromoSleeve({ reference, cover }: PromoSleeveProps) {
  return (
    <a
      className={styles.sleeve}
      href={reference.ao3Url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Read chapter ${reference.chapter}, ${reference.chapterTitle}, on AO3`}
    >
      <Image src={cover} alt="" width={900} height={900} />
      <span className={styles.stamp}>Not for Sale</span>
    </a>
  );
}
