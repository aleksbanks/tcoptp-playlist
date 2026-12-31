import RecordIcon from "@/components/sleeve/RecordIcon";
import type { SleeveSide } from "@/data/types";
import styles from "./RecordButton.module.css";

type RecordButtonProps = {
  visibleSide: SleeveSide;
  isHidden: boolean;
  onFlip: () => void;
};

/**
 * Record fixed in the corner of the screen. It spins under the pointer, turns over
 * with the page, and stays put while the sleeve scrolls. Its label names the side it leads to.
 */
export default function RecordButton({ visibleSide, isHidden, onFlip }: RecordButtonProps) {
  const isSideBVisible = visibleSide === "B";
  const label = `Turn to side ${isSideBVisible ? "A" : "B"}`;

  return (
    <button className={styles.button} type="button" aria-label={label} title={label} hidden={isHidden} onClick={onFlip}>
      <span className={`${styles.record} ${isSideBVisible ? styles.isTurned : ""}`}>
        <span className={styles.face}><RecordIcon side="B" /></span>
        <span className={`${styles.face} ${styles.back}`}><RecordIcon side="A" /></span>
      </span>
    </button>
  );
}
