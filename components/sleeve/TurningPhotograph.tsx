"use client";

import Image from "next/image";
import { useCallback, useId, useState } from "react";
import type { ReactNode } from "react";
import type { SleevePhotograph } from "@/data/types";
import styles from "./TurningPhotograph.module.css";

type TurningPhotographProps = {
  photograph: SleevePhotograph;
  /** Names the action. The reverse is hidden from assistive technology until the photograph is turned. */
  label: string;
  isTilted?: boolean;
  front?: ReactNode;
  children: ReactNode;
};

/** A print with a white border. Turning it over shows the note on the reverse. */
export default function TurningPhotograph({ photograph, label, isTilted = false, front, children }: TurningPhotographProps) {
  const [isTurned, setIsTurned] = useState(false);
  const reverseId = useId();
  const handleToggle = useCallback(() => setIsTurned((wasTurned) => !wasTurned), []);
  const frameClassName = isTilted ? `${styles.frame} ${styles.isTilted}` : styles.frame;
  const cardClassName = isTurned ? `${styles.card} ${styles.isTurned}` : styles.card;
  const hasCaption = Boolean(photograph.caption || photograph.status);

  return (
    <figure className={frameClassName}>
      <button className={styles.button} type="button" aria-pressed={isTurned} aria-controls={reverseId} onClick={handleToggle}>
        <span className="visuallyHidden">{isTurned ? "Photograph turned over." : label}</span>
        <span className={cardClassName}>
          <span className={styles.front} aria-hidden={isTurned}>
            <Image src={photograph.src} alt={photograph.alt} width={photograph.width} height={photograph.height} />
            {front}
          </span>
          <span className={styles.reverse} id={reverseId} aria-hidden={!isTurned}>
            {children}
          </span>
        </span>
      </button>
      {hasCaption && (
        <figcaption>
          {photograph.caption}
          {photograph.status ? <span> {photograph.status}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
