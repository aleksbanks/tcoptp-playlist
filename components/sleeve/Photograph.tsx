import Image from "next/image";
import type { SleevePhotograph } from "@/data/types";
import styles from "./Photograph.module.css";

type PhotographProps = {
  photograph: SleevePhotograph;
  className?: string;
  isEager?: boolean;
};

/** Uncropped-looking print. A caption is shown under it only when one is provided. */
export default function Photograph({ photograph, className = "", isEager = false }: PhotographProps) {
  const { src, alt, width, height, caption, status } = photograph;
  const hasCaption = Boolean(caption || status);

  return (
    <figure className={`${styles.photograph} ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} loading={isEager ? "eager" : "lazy"} />
      {hasCaption && (
        <figcaption>
          {caption}
          {status ? <span> {status}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
