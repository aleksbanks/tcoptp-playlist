import { Baskervville, Great_Vibes, Patrick_Hand } from "next/font/google";

/** Close to the lettering of the original Quadrophenia booklet. Loaded on album pages only. */
export const bookletFont = Baskervville({
  subsets: ["latin"],
  variable: "--font-booklet",
});

/** Ballpoint handwriting for short notes on side B. */
export const noteFont = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-note",
});

/** Script titles close to the Queen gatefold lettering. Loaded on album pages only. */
export const scriptFont = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});
