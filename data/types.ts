export type SleeveSide = "A" | "B";

export type Track = {
  title: string;
  /** Printed under the title in the original booklet, such as a band member's theme. */
  note?: string;
};

/** One side of a vinyl record with its tracks in the original order. */
export type VinylSide = {
  number: number;
  tracks: Track[];
};

export type VinylRecord = {
  title: string;
  sides: VinylSide[];
};

export type SleevePhotograph = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Printed under the photograph. Omitted when the print has no caption. */
  caption?: string;
  /** Credit line, or a note that the image is a placeholder. Omitted when there is no user-facing note. */
  status?: string;
};

export type AlbumHistory = {
  paragraphs: string[];
  source: ExternalLink;
};

export type Credit = {
  role: string;
  name: string;
};

export type ExternalLink = {
  label: string;
  url: string;
};

/**
 * Where the music appears: in the chapter epigraph, in the narrative itself,
 * in both as a recurring refrain, or only in the author’s note.
 */
export type StoryLayer = "epigraph" | "in_scene" | "narrative_refrain" | "author_note";

/** A confirmed appearance of the album in the story. */
export type StoryReference = {
  /** Stable id of this reference, also used to attach objects and photographs to it. */
  sourceId: string;
  chapter: number;
  chapterTitle: string;
  /** Track spelling as credited in the story. Absent when the analysis names only the album. */
  track?: string;
  ao3Url: string;
  layer: StoryLayer;
  /** Year printed in the story credit, when it differs from the album year. */
  creditedYear?: number;
  /** One confirmed line, checked against the EPUB. Never invented. */
  sceneNote?: string;
};

export type SleeveTheme =
  | "quadrophenia"
  | "hunky-dory"
  | "diamond-dogs"
  | "heroes"
  | "night-at-the-opera"
  | "abbey-road"
  | "day-at-the-races"
  | "whos-next"
  | "freewheelin";

export type LiteraryQuote = {
  lines: string[];
  sourceLabel: string;
  note: string;
};

/** A short note typed on the folded sheet of Side B. The lines appear when it unfolds. */
export type ListeningNote = {
  label: string;
  title: string;
  lines: string[];
};

/** Everything printed on the two sides of an album's inner sleeve. */
export type SleeveContent = {
  theme: SleeveTheme;
  tagline: string;
  label: string;
  catalogueNumber: string;
  audioFormat: string;
  /** Printed UK release day, when it is settled enough to show. */
  releasedOn?: string;
  vinylRecords: VinylRecord[];
  history: AlbumHistory;
  credits: Credit[];
  photographs?: Partial<Record<"opening" | "middle" | "closing", SleevePhotograph>>;
  listeningLinks: ExternalLink[];
  /** Side B heading. */
  storyHeading: string;
  storyIntro: string;
  storyReferences: StoryReference[];
  /** A sourced sleeve fact, printed apart from the history. */
  sleeveFact?: string;
  quote?: LiteraryQuote;
  listeningNote?: ListeningNote;
  /** Drawings for the private side. Absent until that side is designed. */
  sideBPhotographs?: SideBPhotographs;
  /** Contact-sheet photographs keyed by story source id. */
  contactSheetPhotographs?: Record<string, Omit<SleevePhotograph, "caption" | "status">>;
};

export type SideBPhotographs = {
  train: SleevePhotograph;
  rain: SleevePhotograph;
  rehearsal: SleevePhotograph;
  beach: SleevePhotograph;
};

export type Album = {
  /** Number of the NFC tag behind the cover on the physical poster. */
  number: string;
  artist: string;
  title: string;
  year: number;
  chapters: number[];
  /** Permanent URL segment. It is written to an NFC tag, so it must not change. */
  slug: string;
  cover: string;
  /** Present only when the album page is ready. */
  sleeve?: SleeveContent;
};
