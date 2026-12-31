"use client";

import { useCallback, useId, useState } from "react";
import type { ListeningNote } from "@/data/types";
import styles from "./FoldedPoem.module.css";

type FoldedPoemProps = {
  note: ListeningNote;
};

type PanelProps = {
  lines: string[];
  /** The next panel, hinged to the bottom edge of this one. */
  nextLines?: string[];
};

/** Splits the lines between two folds of the sheet. */
function splitIntoFolds(lines: string[]): [string[], string[]] {
  if (lines.length < 2) return [lines, []];
  const splitAt = Math.ceil(lines.length / 2);
  return [lines.slice(0, splitAt), lines.slice(splitAt)];
}

/** One hinged fold of the sheet. Later folds hang from it and move with it. */
function Panel({ lines, nextLines = [] }: PanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.fold}>
        <div className={styles.lines}>
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <span className={styles.back} aria-hidden="true" />
      </div>
      {nextLines.length > 0 && <Panel lines={nextLines} />}
    </div>
  );
}

/** A folded typewritten sheet. Pressing the sheet itself unfolds the lines of the listening note. */
export default function FoldedPoem({ note }: FoldedPoemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const sheetId = useId();
  const handleToggle = useCallback(() => setIsOpen((wasOpen) => !wasOpen), []);
  const wrapClassName = isOpen ? `${styles.wrap} ${styles.isOpen}` : styles.wrap;
  const [firstFold, secondFold] = splitIntoFolds(note.lines);

  return (
    <div className={wrapClassName}>
      <div className={styles.sheet}>
        <div className={styles.face}>
          <span className={styles.underFold} aria-hidden="true" />
          <span className={styles.corner} aria-hidden="true" />
          <p className={styles.kicker}>{note.label}</p>
          <h2 className={styles.title}>{note.title}</h2>
        </div>
        <div className={styles.inside} id={sheetId} inert={!isOpen}>
          <div className={styles.track}>
            <Panel lines={firstFold} nextLines={secondFold} />
          </div>
        </div>
      </div>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={isOpen}
        aria-controls={sheetId}
        aria-label={`${note.label}: ${note.title}`}
        onClick={handleToggle}
      />
    </div>
  );
}
