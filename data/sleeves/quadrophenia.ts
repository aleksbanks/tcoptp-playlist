import type { SleeveContent } from "@/data/types";

export const quadropheniaSleeve: SleeveContent = {
  theme: "quadrophenia",
  tagline: "A rock opera by Pete Townshend",
  label: "Track Record",
  catalogueNumber: "2657 013",
  audioFormat: "Stereo",
  vinylRecords: [
    {
      title: "Record one",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "I Am the Sea" },
            { title: "The Real Me" },
            { title: "Quadrophenia" },
            { title: "Cut My Hair" },
            { title: "The Punk and the Godfather" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "I’m One" },
            { title: "The Dirty Jobs" },
            { title: "Helpless Dancer", note: "Roger’s theme" },
            { title: "Is It in My Head?" },
            { title: "I’ve Had Enough" },
          ],
        },
      ],
    },
    {
      title: "Record two",
      sides: [
        {
          number: 3,
          tracks: [
            { title: "5:15" },
            { title: "Sea and Sand" },
            { title: "Drowned" },
            { title: "Bell Boy", note: "Keith’s theme" },
          ],
        },
        {
          number: 4,
          tracks: [
            { title: "Doctor Jimmy", note: "Including John’s theme, “Is It Me?”" },
            { title: "The Rock" },
            { title: "Love, Reign o’er Me", note: "Pete’s theme" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Quadrophenia is the sixth studio album by The Who and the only one written entirely by Pete Townshend. Track Record released it in October 1973 as two LPs in a gatefold sleeve, with a booklet of lyrics and photographs by Ethan Russell.",
      "The story is set in London and Brighton in 1965. Jimmy is a young mod with a personality split four ways. He clashes with his parents, cannot settle in a job and loses his girlfriend to his best friend. He takes the train to Brighton, where he had once been happy, and finds the mod he looked up to working as a hotel bellboy. The record leaves him on a rock in the sea, in the rain, and does not say what happens next.",
      "Townshend drew Jimmy from six early followers of the band and gave each side of him a theme that also stood for one member of The Who. “Helpless Dancer” is Roger Daltrey’s, “Is It Me?” John Entwistle’s, “Bell Boy” Keith Moon’s and “Love, Reign o’er Me” his own. The title track and “The Rock” bring all four together.",
      "The band began building a studio in Battersea for the record, but it was not ready in time. They borrowed a mobile studio from Ronnie Lane of the Faces instead. Townshend went out with a portable tape recorder and brought back waves from a Cornish beach and the whistle of a diesel train near his home in Goring-on-Thames. At one point “I Am the Sea” needed nine tape machines running at once.",
      "“5:15” came out first, as a single, and reached number 20. The album climbed to number two in Britain, held off the top by David Bowie’s Pin Ups. A vinyl shortage caused by the oil embargo made it hard to find a copy.",
    ],
    source: { label: "Wikipedia, Quadrophenia", url: "https://en.wikipedia.org/wiki/Quadrophenia" },
  },
  credits: [
    { role: "Guitar, synthesizers, voice", name: "Pete Townshend" },
    { role: "Voice", name: "Roger Daltrey" },
    { role: "Bass, horns", name: "John Entwistle" },
    { role: "Drums, voice", name: "Keith Moon" },
    { role: "Piano on three songs", name: "Chris Stainton" },
    { role: "Producer", name: "The Who" },
    { role: "Engineer", name: "Ron Nevison" },
    { role: "Front cover", name: "Graham Hughes" },
    { role: "Booklet photographs", name: "Ethan Russell" },
  ],
  photographs: {
    opening: {
      src: "/placeholders/terrace.svg",
      width: 1200,
      height: 900,
      alt: "Drawing of a brick terrace under an empty sky",
    },
    middle: {
      src: "/placeholders/power-station.svg",
      width: 1200,
      height: 900,
      alt: "Drawing of a power station with four chimneys at the end of a street",
    },
    closing: {
      src: "/placeholders/rock.svg",
      width: 1200,
      height: 800,
      alt: "Drawing of a dark rock in a pale sea",
    },
  },
  listeningLinks: [
    { label: "Spotify", url: "https://open.spotify.com/album/2miMVTH3qNA49YD2BUaIWK" },
    { label: "Apple Music", url: "https://music.apple.com/us/album/quadrophenia-2013-remaster/1440824353" },
    { label: "The Who archive", url: "https://www.thewho.com/music/quadrophenia-the-directors-cut-deluxe-edition/" },
  ],
  storyHeading: "In the pages of Cadence",
  storyIntro: "Three tracks from Quadrophenia appear in the chapter epigraphs. The train, the rain and the rehearsal room are here for atmosphere, drawn from the world of the songs.",
  storyReferences: [
    { sourceId: "E001", chapter: 1, chapterTitle: "Tomny and His Boys", track: "5.15", ao3Url: "https://archiveofourown.org/works/30652973/chapters/75627176", layer: "epigraph" },
    { sourceId: "E053", chapter: 53, chapterTitle: "People’s Parties", track: "Love Reign O’er Me", ao3Url: "https://archiveofourown.org/works/30652973/chapters/87154381", layer: "epigraph" },
    { sourceId: "E082", chapter: 82, chapterTitle: "Everything, or Not At All", track: "The Punk and the Godfather", ao3Url: "https://archiveofourown.org/works/30652973/chapters/97807146", layer: "epigraph" },
  ],
  quote: {
    lines: ["“What sort of blue?”", "“A very specific kind.”"],
    sourceLabel: "From the poster",
    note: "Dialogue from The Cadence of Part-Time Poets, chapter 92, “Blue”.",
  },
  sideBPhotographs: {
    train: {
      src: "/images/atmosphere/quadrophenia/chapter-01-train-window.jpg",
      width: 1024,
      height: 682,
      alt: "Atmospheric image: brown fields and a pale sky seen through a train window",
    },
    rain: {
      src: "/images/atmosphere/quadrophenia/chapter-53-rain-street.jpg",
      width: 1024,
      height: 682,
      alt: "Atmospheric image: people walking away on a wet street, most under umbrellas",
    },
    rehearsal: {
      src: "/images/atmosphere/quadrophenia/chapter-82-rehearsal-room-print.jpg",
      width: 1012,
      height: 762,
      alt: "Atmospheric image: musicians with guitars and a drum kit standing in a rehearsal room",
    },
    beach: {
      src: "/images/atmosphere/quadrophenia/closing-brighton-beach.jpg",
      width: 1024,
      height: 689,
      alt: "A pebble beach in front of a pier under a pale sky",
    },
  },
};
