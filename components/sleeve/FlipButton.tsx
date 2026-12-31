import styles from "./FlipButton.module.css";

type FlipButtonProps = {
  label: string;
  description: string;
  onFlip: () => void;
};

/** Main control at the end of a side, set like a printed line rather than a button. */
export default function FlipButton({ label, description, onFlip }: FlipButtonProps) {
  return (
    <button className={styles.flipButton} type="button" onClick={onFlip}>
      <span className={styles.label}>{label}</span>
      <span>{description}</span>
    </button>
  );
}
