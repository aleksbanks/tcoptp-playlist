import type { StoryLayer } from "@/data/types";

/** Short label that keeps epigraphs, scenes and author’s notes distinct. */
export function getLayerLabel(layer: StoryLayer): string {
  if (layer === "epigraph") return "Epigraph";
  if (layer === "narrative_refrain") return "Epigraph & in scene";
  if (layer === "author_note") return "Author’s note";
  return "In scene";
}
