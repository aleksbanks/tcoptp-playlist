export type PosterQuote = {
  id: string;
  lines: string[];
};

/** The three quotes printed at the bottom of the physical poster, in poster order. */
export const posterQuotes: PosterQuote[] = [
  {
    id: "part-time",
    lines: ["“And I... Well, I sort of missed having a poet for a boyfriend.”", "“I’m far from a poet.”", "“Part-time then.”"],
  },
  {
    id: "bloody-sky",
    lines: ["“Oh Moony,” Sirius sighed, “you’re the whole bloody sky.”"],
  },
  {
    id: "blue",
    lines: ["“What sort of blue?”", "“A very specific kind.”"],
  },
];
