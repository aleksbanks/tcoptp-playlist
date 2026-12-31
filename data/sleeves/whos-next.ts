import type { SleeveContent } from "@/data/types";

export const whosNextSleeve: SleeveContent = {
  theme: "whos-next",
  tagline: "Turn it up.",
  label: "Track Records",
  catalogueNumber: "2408 102",
  audioFormat: "Stereo",
  releasedOn: "August 1971",
  vinylRecords: [
    {
      title: "The album",
      sides: [
        {
          number: 1,
          tracks: [
            { title: "Baba O’Riley" },
            { title: "Bargain" },
            { title: "Love Ain’t for Keeping" },
            { title: "My Wife" },
            { title: "The Song Is Over" },
          ],
        },
        {
          number: 2,
          tracks: [
            { title: "Getting in Tune" },
            { title: "Going Mobile" },
            { title: "Behind Blue Eyes" },
            { title: "Won’t Get Fooled Again" },
          ],
        },
      ],
    },
  ],
  history: {
    paragraphs: [
      "Born from Pete Townshend’s unfinished Lifehouse project, Who’s Next became one of the defining British rock albums of the early seventies.",
      "Its combination of synthesizer patterns, powerful drums and guitar-driven arrangements created a sound that was both experimental and unmistakably human.",
      "Track issued it in Britain in August 1971. Eight of the nine songs came from Lifehouse; “My Wife” is by John Entwistle.",
    ],
    source: {
      label: "Wikipedia, Who’s Next",
      url: "https://en.wikipedia.org/wiki/Who%27s_Next",
    },
  },
  credits: [
    { role: "Guitar, voice", name: "Pete Townshend" },
    { role: "Voice", name: "Roger Daltrey" },
    { role: "Bass, voice", name: "John Entwistle" },
    { role: "Drums", name: "Keith Moon" },
    { role: "Producer", name: "The Who" },
    { role: "Associate producer", name: "Glyn Johns" },
    { role: "Violin on Baba O’Riley", name: "Dave Arbus" },
    { role: "Cover photograph", name: "Ethan Russell" },
    { role: "Album design", name: "John Kosh" },
  ],
  photographs: {
    opening: {
      src: "/images/atmosphere/whos-next/record-shop-counter-the-who.webp",
      width: 816,
      height: 540,
      alt: "A record shop interior with a man standing at a curved counter",
      caption: "At the record-shop counter.",
    },
  },
  listeningLinks: [
    {
      label: "Spotify",
      url: "https://open.spotify.com/album/5MqyhhHbT13zsloD3uHhlQ",
    },
    {
      label: "Apple Music",
      url: "https://music.apple.com/us/album/whos-next-deluxe-edition/1440850317",
    },
    { label: "The Who", url: "https://www.thewho.com/music/whos-next/" },
  ],
  sleeveFact:
    "Baba O’Riley takes its title from Meher Baba and composer Terry Riley.",
  storyHeading: "The noise of growing up.",
  storyIntro:
    "There are feelings that are difficult to put into words but remarkably easy to recognise in a guitar riff or a drum fill. Who’s Next belongs to the louder side of growing up: frustration, freedom, restless energy and the vulnerability hidden underneath it all.",
  storyReferences: [
    {
      sourceId: "S014",
      chapter: 12,
      chapterTitle: "Halloween, 1975",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/76776791",
      layer: "in_scene",
      sceneNote: "The record is put on twice during a game of cards in the dorm.",
    },
    {
      sourceId: "E039",
      chapter: 39,
      chapterTitle: "November (Part 2)",
      track: "Getting in Tune",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/82939651",
      layer: "epigraph",
      sceneNote: "An epigraph. The album is not named in the credit, and the record is not playing in the chapter.",
    },
    {
      sourceId: "E084",
      chapter: 84,
      chapterTitle: "Christmas, 1977",
      track: "Behind Blue Eyes",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/98577402",
      layer: "epigraph",
      creditedYear: 1977,
      sceneNote: "The chapter’s epigraph credits “Behind Blue Eyes” as a 1977 song.",
    },
    {
      sourceId: "S051",
      chapter: 96,
      chapterTitle: "The Great Last Day",
      track: "Won’t Get Fooled Again",
      ao3Url: "https://archiveofourown.org/works/30652973/chapters/105153735",
      layer: "in_scene",
      sceneNote: "Plays during the farewell school celebration.",
    },
  ],
};
