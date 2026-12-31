"use client";

import Image from "next/image";
import { useCallback, useId, useState } from "react";
import type { SleevePhotograph, StoryReference } from "@/data/types";
import { getLayerLabel } from "@/utils/storyLayer";
import styles from "./ContactSheet.module.css";

type ContactSheetProps = {
  references: StoryReference[];
  /** Photographs keyed by story source id. */
  photographs?: Record<string, SleevePhotograph>;
  artist: string;
  year: number;
};

type FrameTone = "toneA" | "toneB" | "toneC" | "toneD" | "toneE";

const FRAME_TONES: FrameTone[] = ["toneA", "toneB", "toneC", "toneD", "toneE"];

type FrameProps = {
  reference: StoryReference;
  photograph?: SleevePhotograph;
  tone: FrameTone;
  isSelected: boolean;
  printId: string;
  onSelect: (sourceId: string) => void;
};

/** One numbered frame. Selecting it opens only that chapter’s confirmed facts. */
function Frame({ reference, photograph, tone, isSelected, printId, onSelect }: FrameProps) {
  const handleClick = useCallback(() => onSelect(reference.sourceId), [onSelect, reference.sourceId]);
  const frameClassName = isSelected ? `${styles.frame} ${styles.isSelected}` : styles.frame;
  const exposureClassName = photograph ? styles.exposure : `${styles.exposure} ${styles[tone]}`;
  const chapterNumber = String(reference.chapter).padStart(2, "0");

  return (
    <button
      className={frameClassName}
      type="button"
      aria-pressed={isSelected}
      aria-controls={printId}
      aria-label={`Chapter ${reference.chapter}. ${reference.chapterTitle}`}
      onClick={handleClick}
    >
      <span className={exposureClassName} aria-hidden="true">
        {photograph && (
          <Image className={styles.frameImage} src={photograph.src} alt="" fill sizes="(min-width: 640px) 18vw, 42vw" />
        )}
        <span className={styles.rebate}>{chapterNumber}</span>
      </span>
      <span className={styles.caption}>{reference.chapterTitle}</span>
    </button>
  );
}

/** A contact sheet of the confirmed chapters. One frame is enlarged at a time, without a caption on the print. */
export default function ContactSheet({ references, photographs, artist, year }: ContactSheetProps) {
  const printId = useId();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedIndex = references.findIndex((reference) => reference.sourceId === selectedId);
  const selected = selectedIndex >= 0 ? references[selectedIndex] : undefined;
  const selectedPhotograph = selected ? photographs?.[selected.sourceId] : undefined;
  const selectedTone = selectedIndex >= 0 ? FRAME_TONES[selectedIndex % FRAME_TONES.length] : "toneA";
  const handleSelect = useCallback((sourceId: string) => {
    setSelectedId((current) => (current === sourceId ? null : sourceId));
  }, []);
  const printClassName = selected ? `${styles.print} ${styles.isOpen}` : styles.print;
  const chapterNumber = selected ? String(selected.chapter).padStart(2, "0") : "";

  return (
    <div className={styles.sheet}>
      <p className={styles.kicker}>Contact sheet</p>
      <p className={styles.hint}>
        <span className={styles.hintSwipe}>Swipe to choose a frame</span>
        <span className={styles.hintChoose}>Choose a frame</span>
      </p>
      <div className={styles.strip}>
        <span className={styles.sprockets} aria-hidden="true" />
        <div className={styles.frames}>
          {references.map((reference, index) => (
            <Frame
              key={reference.sourceId}
              reference={reference}
              photograph={photographs?.[reference.sourceId]}
              tone={FRAME_TONES[index % FRAME_TONES.length]}
              isSelected={reference.sourceId === selectedId}
              printId={printId}
              onSelect={handleSelect}
            />
          ))}
          <span className={styles.blank} aria-hidden="true">
            <span className={`${styles.exposure} ${styles.unexposed}`} />
          </span>
        </div>
        <span className={styles.sprockets} aria-hidden="true" />
      </div>
      <div className={printClassName} id={printId} inert={!selected}>
        <div className={styles.printInner}>
          {selected && (
            <>
              <span className={styles.printMount}>
                {selectedPhotograph ? (
                  <Image
                    className={styles.printPhoto}
                    src={selectedPhotograph.src}
                    alt={selectedPhotograph.alt}
                    width={selectedPhotograph.width}
                    height={selectedPhotograph.height}
                  />
                ) : (
                  <span className={`${styles.exposure} ${styles.printExposure} ${styles[selectedTone]}`} aria-hidden="true">
                    <span className={styles.rebate}>{chapterNumber}</span>
                  </span>
                )}
              </span>
              <div className={styles.memory} aria-live="polite">
                <p className={styles.layer}>{getLayerLabel(selected.layer)} · Chapter {chapterNumber}</p>
                <h2>{selected.chapterTitle}</h2>
                {selected.track && <p className={styles.track}>“{selected.track}” — {artist}, {year}</p>}
                {selected.sceneNote && <p>{selected.sceneNote}</p>}
                <a className={styles.read} href={selected.ao3Url} target="_blank" rel="noreferrer">
                  Read chapter {selected.chapter}
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
