"use client";

import Photograph from "@/components/sleeve/Photograph";
import FoldedNote from "@/components/sleeve/FoldedNote";
import type { SleevePhotograph, StoryReference } from "@/data/types";
import styles from "./PoetryBehindPhoto.module.css";

type PoetryBehindPhotoProps = {
  photograph: SleevePhotograph;
  reference: StoryReference;
  artist: string;
  year: number;
};

/** A print with a folded sheet laid over its lower corner. Unfolding the sheet shows the confirmed chapter note. */
export default function PoetryBehindPhoto({ photograph, reference, artist, year }: PoetryBehindPhotoProps) {
  return (
    <div className={styles.stack}>
      <Photograph className={styles.print} photograph={photograph} />
      <div className={styles.sheet}>
        <FoldedNote reference={reference} artist={artist} year={year} />
      </div>
    </div>
  );
}
