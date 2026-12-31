import type { SleeveContent } from "@/data/types";

export const diamondDogsSleeve: SleeveContent = {
  theme: "diamond-dogs",
  tagline: "Welcome to Hunger City.",
  label: "RCA Victor",
  catalogueNumber: "APL1-0576",
  audioFormat: "Stereo",
  releasedOn: "24 May 1974",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Future Legend" },
            { title: "Diamond Dogs" },
            { title: "Sweet Thing" },
            { title: "Candidate" },
            { title: "Sweet Thing (Reprise)" },
            { title: "Rebel Rebel" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Rock ’n’ Roll with Me" },
            { title: "We Are the Dead" },
            { title: "1984" },
            { title: "Big Brother" },
            { title: "Chant of the Ever Circling Skeletal Family" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Diamond Dogs is a theatrical, restless record set against an imagined dystopian landscape. Originally influenced by George Orwell’s Nineteen Eighty-Four, the album brings together glam rock, rebellion and a growing fascination with soul music.",
      "It is strange, excessive and deliberately uncomfortable — Bowie at the point of leaving one identity behind and searching for another.",
      "RCA issued it in Britain on 24 May 1974. A few biographies give 24 April or 31 May instead. After the Spiders from Mars split, Bowie played most of the guitar himself. He came up with the Rebel Rebel riff; Alan Parker added the three descending notes at the end of each loop and was credited only on “1984”.",
    ],
    source: { label: "Wikipedia, Diamond Dogs", url: "https://en.wikipedia.org/wiki/Diamond_Dogs" },
  },
  credits: [
    { role: "Voice, guitar, saxophone, producer", name: "David Bowie" },
    { role: "Piano", name: "Mike Garson" },
    { role: "Bass", name: "Herbie Flowers" },
    { role: "Drums", name: "Tony Newman" },
    { role: "Guitar on 1984", name: "Alan Parker" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/diamond-dogs/wet-street-tavistock-crescent.webp",
      width: 1024,
      height: 666,
      alt: "A wet British street with vans, shops and people walking after rain",
      caption: "A wet street after rain.",
    },
  },
  listeningLinks: [
    { label: "Spotify", url: "https://open.spotify.com/album/72mfhbEsMtXR6s7v9UhKe3" },
    { label: "Apple Music", url: "https://music.apple.com/us/album/diamond-dogs-2016-remaster/1195107058" },
    { label: "David Bowie archive", url: "https://www.davidbowie.com/diamond-dogs" },
  ],
  sleeveFact: "Bowie played most of the guitar himself. The Rebel Rebel riff is his; Alan Parker added the descending notes at the end of each loop.",
  storyHeading: "Beautiful things that refuse to behave.",
  storyIntro: "Diamond Dogs brings a different kind of energy to the collection: loud, theatrical and unwilling to conform. It offers a musical language for rebellion and the freedom to invent yourself.",
  storyReferences: [
    {
      sourceId: "S012",
      chapter: 10,
      chapterTitle: "An Unwilling Accomplice",
      track: "Sweet Thing; Rebel Rebel",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/76501157",
      layer: "in_scene",
      sceneNote: "The record is playing in the dorm. Soon after “Rebel Rebel”, the idea for a prank takes shape.",
    },
    {
      sourceId: "S020",
      chapter: 31,
      chapterTitle: "Back to School",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/81259315",
      layer: "in_scene",
      sceneNote: "After a separation, the same familiar record is put on again.",
    },
    {
      sourceId: "E038",
      chapter: 38,
      chapterTitle: "November (Part 1)",
      track: "Sweet Thing",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/82734160",
      layer: "epigraph",
      sceneNote: "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
  ],
};
