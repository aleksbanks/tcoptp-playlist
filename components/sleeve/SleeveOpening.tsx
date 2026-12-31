import Image from "next/image";
import { useCallback } from "react";
import type { AnimationEvent } from "react";
import styles from "./SleeveOpening.module.css";

type SleeveOpeningProps = {
  cover: string;
  onEnd: () => void;
};

/** The insert slides out of its cover and grows until its paper fills the screen. */
export default function SleeveOpening({ cover, onEnd }: SleeveOpeningProps) {
  const handleAnimationEnd = useCallback((event: AnimationEvent<HTMLDivElement>) => {
    // The cover and the insert finish earlier and their events bubble up here.
    if (event.target === event.currentTarget) onEnd();
  }, [onEnd]);

  return (
    <div className={styles.opening} aria-hidden="true" onAnimationEnd={handleAnimationEnd}>
      <div className={styles.insert} />
      <Image className={styles.cover} src={cover} alt="" width={900} height={900} preload />
    </div>
  );
}
