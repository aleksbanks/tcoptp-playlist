import type { SleeveContent } from "@/data/types";

export const hunkyDorySleeve: SleeveContent = {
  theme: "hunky-dory",
  tagline: "Before Ziggy Stardust, there was Hunky Dory.",
  label: "RCA Victor",
  catalogueNumber: "SF 8244",
  audioFormat: "Stereo",
  releasedOn: "17 December 1971",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Changes" },
            { title: "Oh! You Pretty Things" },
            { title: "Eight Line Poem" },
            { title: "Life on Mars?", note: "Inspired by Frankie" },
            { title: "Kooks", note: "For small Z." },
            { title: "Quicksand" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Fill Your Heart" },
            { title: "Andy Warhol" },
            { title: "Song for Bob Dylan" },
            { title: "Queen Bitch", note: "Some VU, White Light returned with thanks" },
            { title: "The Bewlay Brothers" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Released in 1971, Hunky Dory captures Bowie in a period of artistic discovery. Moving between piano-led ballads, folk, pop and theatrical rock, the record explores identity, imagination and the strange experience of growing into someone new.",
      "It is an album full of literary references, artistic heroes and questions without easy answers.",
      "RCA issued it in Britain on 17 December 1971. The cover photograph is by Brian Ward, later recoloured by Terry Pastor of Main Artery. The pose looks toward the glamour of early Hollywood cinema.",
    ],
    source: { label: "Wikipedia, Hunky Dory", url: "https://en.wikipedia.org/wiki/Hunky_Dory" },
  },
  credits: [
    { role: "Voice, guitar, saxophone, piano", name: "David Bowie" },
    { role: "Guitar, arrangements", name: "Mick Ronson" },
    { role: "Bass", name: "Trevor Bolder" },
    { role: "Drums", name: "Mick Woodmansey" },
    { role: "Piano", name: "Rick Wakeman" },
    { role: "Producer", name: "Ken Scott (assisted by the actor)" },
    { role: "Studio", name: "Trident, London" },
    { role: "Cover photograph", name: "Brian Ward" },
    { role: "Colouring", name: "Terry Pastor" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/hunky-dory/two-girls-paper-cups.webp",
      width: 1024,
      height: 817,
      alt: "Two women outdoors holding paper cups, one smiling toward the camera",
      caption: "Paper cups on an ordinary afternoon.",
    },
    middle: {
      src: "/images/atmosphere/hunky-dory/two-friends-washing-line.webp",
      width: 700,
      height: 481,
      alt: "Two people standing against a brick wall under a washing line",
    },
  },
  listeningLinks: [
    { label: "Spotify", url: "https://open.spotify.com/album/6fQElzBNTiEMGdIeY0hy5l" },
    { label: "Apple Music", url: "https://music.apple.com/us/album/hunky-dory-2015-remaster/1039798000" },
    { label: "David Bowie archive", url: "https://www.davidbowie.com/hunky-dory" },
  ],
  sleeveFact: "The cover photograph was taken by Brian Ward and later coloured by Terry Pastor. The pose looks toward the glamour of early Hollywood cinema.",
  storyHeading: "On becoming someone.",
  storyIntro: "There is something deeply intimate about Hunky Dory. Its questions about identity, change and belonging feel particularly at home in a story about growing up and discovering who you might become.",
  storyReferences: [
    {
      sourceId: "E062",
      chapter: 62,
      chapterTitle: "Loyalty",
      track: "Changes",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/89202874",
      layer: "epigraph",
      sceneNote: "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
    {
      sourceId: "S037",
      chapter: 82,
      chapterTitle: "Everything, or Not At All",
      track: "Changes",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/97807146",
      layer: "in_scene",
      sceneNote: "After an argument they listen to the record on the floor. The music helps start a conversation.",
    },
  ],
};
