import type { SleeveSide } from "@/data/types";
import styles from "./RecordIcon.module.css";

const GROOVE_RADII = [21, 18.5, 16, 13.5];

type RecordIconProps = {
  side: SleeveSide;
};

/** Miniature vinyl record with the side letter printed on its label. */
export default function RecordIcon({ side }: RecordIconProps) {
  return (
    <svg className={styles.record} viewBox="0 0 48 48" aria-hidden="true">
      <circle className={styles.vinyl} cx="24" cy="24" r="23.4" />
      {GROOVE_RADII.map((radius) => (
        <circle className={styles.groove} cx="24" cy="24" r={radius} key={radius} />
      ))}
      <path className={styles.shine} d="M24 24 6 9A23.5 23.5 0 0 1 15 2.3ZM24 24 42 39A23.5 23.5 0 0 1 33 45.7Z" />
      <circle className={styles.label} cx="24" cy="24" r="11" />
      <text className={styles.letter} x="24" y="24">{side}</text>
    </svg>
  );
}
