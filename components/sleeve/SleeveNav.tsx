import Link from "next/link";
import styles from "./SleeveNav.module.css";

/** One quiet line at the top of each side. The record button sits at its right end. */
export default function SleeveNav() {
  return (
    <nav className={styles.nav} aria-label="Collection">
      <Link href="/">The Records of Cadence</Link>
    </nav>
  );
}
